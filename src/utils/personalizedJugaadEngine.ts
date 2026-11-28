/**
 * @module utils/personalizedJugaadEngine
 * Personalized Desi Jugaad & Situational Advisory Engine.
 * Evaluates 9 urban family vulnerability profiles against diurnal inversion phase and weather telemetry.
 */

import { BERKELEY_EARTH_PM25_PER_CIGARETTE } from '../constants/airQuality';
import { resolveDiurnalPreset } from '../data/diurnalAdvisories';
import {
  COMMUTER_JAGGERY_PROTOCOL,
  CORE_JUGAAD_PROTOCOLS,
  familyVulnerabilityProfiles,
  RESPIRATORY_STEAM_PROTOCOL
} from '../data/jugaadProtocols';
import type {
  AirQualityTelemetry,
  JugaadProtocol,
  PersonalizedIntelligence,
  TimeContext
} from '../types/airQuality';
import { sanitizeText, sanitizeVulnerabilities } from './inputValidator';

export { familyVulnerabilityProfiles };

export interface PersonalizedIntelligenceInput {
  timeContext?: Partial<TimeContext>;
  telemetry?: Partial<AirQualityTelemetry>;
  vulnerabilities?: string[];
}

function selectJugaadProtocols(safeVulns: string[]): JugaadProtocol[] {
  const protocols = [...CORE_JUGAAD_PROTOCOLS];
  const needsSteam = safeVulns.some((v) => v === 'asthma' || v === 'elderly' || v === 'commuter');
  const needsJaggery = safeVulns.some((v) => v === 'commuter' || v === 'athlete');
  if (needsSteam) protocols.push(RESPIRATORY_STEAM_PROTOCOL);
  if (needsJaggery) protocols.push(COMMUTER_JAGGERY_PROTOCOL);
  return protocols;
}

function buildCustomAiPrompt({
  safeCity,
  timeString,
  phaseLabel,
  temperatureC,
  humidityPct,
  windSpeedKmh,
  aqi,
  pm25,
  activeVulnNames
}: {
  safeCity: string;
  timeString: string;
  phaseLabel: string;
  temperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
  aqi: number;
  pm25: number;
  activeVulnNames: string;
}): string {
  const cigEquiv = (pm25 / BERKELEY_EARTH_PM25_PER_CIGARETTE).toFixed(1);
  return `Act as an elite atmospheric physicist and clinical pulmonologist.
Location: ${safeCity}
Current Time: ${timeString} (${phaseLabel})
Current Weather: ${temperatureC}°C, ${humidityPct}% humidity, wind ${windSpeedKmh} km/h
Air Quality Index: AQI ${aqi} (PM2.5: ${pm25} μg/m³ — toxic equivalent of smoking ${cigEquiv} cigarettes/day per Berkeley Earth)
Household Profile: ${activeVulnNames}

Given the current time of day (${timeString}) and exact meteorological conditions:
1. Provide an immediate 3-step action plan for this exact hour (including whether to seal or ventilate).
2. Recommend the best low-cost Desi Jugaad indoor air defense hacks specifically tailored to ${activeVulnNames}.
3. Explain the physics of boundary layer inversion occurring right now and how to protect our lungs.`;
}

/**
 * Generates live situational advisories, vulnerability-filtered Desi Jugaad protocols,
 * and a synchronized Multi-AI contextual prompt.
 */
export function generatePersonalizedIntelligence({
  timeContext = {},
  telemetry = {},
  vulnerabilities = []
}: PersonalizedIntelligenceInput): PersonalizedIntelligence {
  const timeString = timeContext.timeString || 'now';
  const phaseLabel = timeContext.phaseLabel || 'Current Phase';
  const safeCity = sanitizeText(telemetry.city || 'New Delhi', 80) || 'your area';
  const pm25 = telemetry.pm2_5 ?? 180;
  const aqi = telemetry.aqi ?? 300;
  const humidityPct = telemetry.humidityPct ?? 70;
  const safeVulns = sanitizeVulnerabilities(vulnerabilities);

  const preset = resolveDiurnalPreset(
    timeContext.timePhase,
    timeContext.solarVentilationWindow,
    safeCity,
    pm25
  );
  const humiditySuffix =
    humidityPct > 80 && aqi > 200
      ? ' (High Humidity Tip: Moist fog clings to pollution particles—skip cool mist humidifiers right now).'
      : '';

  const activeVulnNames = safeVulns.length > 0 ? safeVulns.join(', ') : 'standard urban household';

  return {
    currentUrgentAdvisory: `${preset.advisory}${humiditySuffix}`,
    actionBoxes: preset.actionBoxes,
    bannerTheme: preset.bannerTheme,
    customizedJugaadList: selectJugaadProtocols(safeVulns),
    customAiPrompt: buildCustomAiPrompt({
      safeCity,
      timeString,
      phaseLabel,
      temperatureC: telemetry.temperatureC ?? 18,
      humidityPct,
      windSpeedKmh: telemetry.windSpeedKmh ?? 6,
      aqi,
      pm25,
      activeVulnNames
    })
  };
}
