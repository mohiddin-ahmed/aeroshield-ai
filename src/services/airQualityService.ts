/**
 * @module services/airQualityService
 * Live atmospheric telemetry client powered by Open-Meteo and European Copernicus CAMS.
 * Includes TTL in-memory caching, input validation, AbortController timeouts,
 * and deterministic offline fallback for zero-crash resilience.
 */

import {
  API_TIMEOUT_MS,
  AQI_THRESHOLDS,
  BERKELEY_EARTH_PM25_PER_CIGARETTE,
  CACHE_TTL_MS,
  type AqiThresholdBand
} from '../constants/airQuality';
import { mockCitiesAirQuality } from '../data/mockAirQualityData';
import type { AirQualityTelemetry, AqiCategoryName } from '../types/airQuality';
import { clampNumber, sanitizeCityKey, validateCoordinates } from '../utils/inputValidator';
import { logWarning } from '../utils/logger';

interface CachedTelemetry {
  timestamp: number;
  data: AirQualityTelemetry;
}

interface OpenMeteoCurrentPayload {
  us_aqi?: number;
  pm2_5?: number;
  pm10?: number;
  nitrogen_dioxide?: number;
  sulphur_dioxide?: number;
  ozone?: number;
}

interface OpenMeteoResponse {
  current?: OpenMeteoCurrentPayload;
}

const telemetryCache = new Map<string, CachedTelemetry>();

/**
 * Clears the in-memory telemetry cache (used for deterministic testing and forced refreshes).
 */
export function clearTelemetryCache(): void {
  telemetryCache.clear();
}

function resolveAqiBand(aqi: number): AqiThresholdBand {
  const safeAqi = clampNumber(aqi, 0, 1000, 0);
  return (
    AQI_THRESHOLDS.find((band) => safeAqi <= band.max) || AQI_THRESHOLDS[AQI_THRESHOLDS.length - 1]
  );
}

/**
 * Maps numeric US AQI to its standard health category, hex severity color, and risk label.
 */
export function getAqiCategory(aqi: number): {
  category: AqiCategoryName;
  color: string;
  risk: string;
} {
  const { category, color, risk } = resolveAqiBand(aqi);
  return { category, color, risk };
}

/**
 * Returns localized-ready dynamic protective advisory pills matched to AQI severity.
 */
export function getAqiAdvisories(aqi: number): string[] {
  return [...resolveAqiBand(aqi).advisoryPills];
}

/**
 * Computes Berkeley Earth inhaled particulate equivalence in daily smoked cigarettes.
 * Epidemiological baseline: 22 μg/m³ of PM2.5 inhaled over 24 hours ≈ 1 cigarette.
 */
export function calculateCigarettesFromPm25(pm25: number): number {
  if (!Number.isFinite(pm25) || pm25 <= 0) return 0;
  return Number((pm25 / BERKELEY_EARTH_PM25_PER_CIGARETTE).toFixed(1));
}

function resolveTargetCoordinates(
  safeCityKey: string,
  customCoords: { lat: number; lon: number } | null
): { lat: number; lon: number; presetFallback: AirQualityTelemetry } {
  const presetFallback = mockCitiesAirQuality[safeCityKey] || mockCitiesAirQuality.delhi;
  const check = customCoords
    ? validateCoordinates(customCoords.lat, customCoords.lon)
    : { valid: false };

  return {
    lat: check.valid && check.lat !== undefined ? check.lat : presetFallback.latitude,
    lon: check.valid && check.lon !== undefined ? check.lon : presetFallback.longitude,
    presetFallback
  };
}

function normalizeLiveTelemetry({
  safeCityKey,
  presetFallback,
  lat,
  lon,
  current
}: {
  safeCityKey: string;
  presetFallback: AirQualityTelemetry;
  lat: number;
  lon: number;
  current: OpenMeteoCurrentPayload;
}): AirQualityTelemetry {
  const usAqi = clampNumber(current.us_aqi, 0, 1000, presetFallback.aqi);
  const pm25 = clampNumber(current.pm2_5, 0, 2000, presetFallback.pm2_5);
  const pm10 = clampNumber(current.pm10, 0, 3000, presetFallback.pm10);
  const no2 = clampNumber(current.nitrogen_dioxide, 0, 1000, presetFallback.no2);
  const so2 = clampNumber(current.sulphur_dioxide, 0, 1000, presetFallback.so2);
  const o3 = clampNumber(current.ozone, 0, 1000, presetFallback.ozone);

  const { category, color, risk } = getAqiCategory(usAqi);
  const cigarettes = calculateCigarettesFromPm25(pm25);
  const dynamicPills =
    safeCityKey !== 'custom' && usAqi > 200
      ? presetFallback.advisoryPills
      : getAqiAdvisories(usAqi);

  return {
    city: safeCityKey === 'custom' ? 'Local Area' : presetFallback.city,
    country: safeCityKey === 'custom' ? 'Detected Region' : presetFallback.country,
    latitude: lat,
    longitude: lon,
    aqi: Math.round(usAqi),
    category,
    categoryColor: color,
    inversionRisk: risk,
    primaryPollutant: pm25 > pm10 ? 'PM2.5' : 'PM10',
    pm2_5: Number(pm25.toFixed(1)),
    pm10: Number(pm10.toFixed(1)),
    no2: Number(no2.toFixed(1)),
    so2: Number(so2.toFixed(1)),
    ozone: Number(o3.toFixed(1)),
    cigaretteEquivDaily: cigarettes,
    temperatureC: presetFallback.temperatureC,
    humidityPct: presetFallback.humidityPct,
    windSpeedKmh: presetFallback.windSpeedKmh,
    summary: `${category} ambient air quality (${Math.round(usAqi)} US AQI, PM2.5 ${pm25.toFixed(1)} μg/m³). Estimated inhalation: ${cigarettes} cigarettes/day.`,
    advisoryPills: dynamicPills,
    isLiveFeed: true,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}

/**
 * Fetches live atmospheric telemetry from Open-Meteo Copernicus CAMS grid with 15-min caching
 * and automatic timeout fallback so the UI never encounters an unhandled network failure.
 */
export async function fetchLiveAirQuality(
  cityKey = 'delhi',
  customCoords: { lat: number; lon: number } | null = null
): Promise<AirQualityTelemetry> {
  const safeCityKey = sanitizeCityKey(cityKey);
  const { lat, lon, presetFallback } = resolveTargetCoordinates(safeCityKey, customCoords);
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;

  const cached = telemetryCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const endpoint = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi&hourly=pm2_5,pm10,us_aqi&timezone=auto`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Open-Meteo HTTP error ${response.status}`);
    }

    const data = (await response.json()) as OpenMeteoResponse;
    const result = normalizeLiveTelemetry({
      safeCityKey,
      presetFallback,
      lat,
      lon,
      current: data?.current || {}
    });

    telemetryCache.set(cacheKey, { timestamp: Date.now(), data: result });
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logWarning('Open-Meteo Live API', `Fallback engaged: ${message}`);
    return {
      ...presetFallback,
      latitude: lat,
      longitude: lon,
      isLiveFeed: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
