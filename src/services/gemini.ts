/**
 * @module services/gemini
 * Google Gemini GenAI Service for AeroShield AI (VayuMitra OS).
 * Generates personalized diurnal smog routines, Desi Jugaad prescriptions, and dosimetry metrics
 * using structured JSON prompts with deterministic Zero-Crash offline fallback.
 */

import { DEFAULT_GEMINI_MODEL, DEFAULT_GEMINI_TEMPERATURE } from '../constants/airQuality';
import { buildFallbackDefensePlan, GEMINI_SYSTEM_INSTRUCTION } from '../data/fallbackDefensePlan';
import type { SmogDefensePlan } from '../types/airQuality';
import {
  clampNumber,
  parseSafeAiPlan,
  sanitizeText,
  sanitizeVulnerabilities
} from '../utils/inputValidator';
import { logWarning } from '../utils/logger';
import { logPromptExecution } from '../utils/promptLogger';

export { buildFallbackDefensePlan };

export interface GeminiClientLike {
  models: {
    generateContent: (params: {
      model: string;
      contents: string;
      config: {
        systemInstruction: string;
        temperature: number;
        responseMimeType: string;
      };
    }) => Promise<{
      text?: string;
      usageMetadata?: { totalTokenCount?: number };
    }>;
  };
}

export interface SmogDefensePlanParams {
  city?: string;
  aqi?: number;
  pm25?: number;
  vulnerabilities?: string[];
}

export interface SmogDefensePlanResult {
  success: boolean;
  data: SmogDefensePlan;
  isMock: boolean;
  latencyMs: number;
}

const envApiKey = sanitizeText(import.meta.env?.VITE_GEMINI_API_KEY || '', 256);
const configuredKey = envApiKey && envApiKey !== 'your_gemini_api_key_here' ? envApiKey : '';
const configuredModel =
  sanitizeText(import.meta.env?.VITE_GEMINI_MODEL || '', 64) || DEFAULT_GEMINI_MODEL;

let cachedDefaultAiClient: GeminiClientLike | null = null;

async function resolveAiClient(
  clientOverride: GeminiClientLike | null
): Promise<GeminiClientLike | null> {
  if (clientOverride) {
    return clientOverride;
  }
  if (!configuredKey) {
    return null;
  }
  if (!cachedDefaultAiClient) {
    const { GoogleGenAI } = await import('@google/genai');
    cachedDefaultAiClient = new GoogleGenAI({
      apiKey: configuredKey
    }) as unknown as GeminiClientLike;
  }
  return cachedDefaultAiClient;
}

function preparePromptInputs(params: SmogDefensePlanParams) {
  const safeCity = sanitizeText(params.city || 'New Delhi (NCR)', 80) || 'New Delhi (NCR)';
  const safeAqi = Math.round(clampNumber(params.aqi ?? 300, 0, 1000, 300));
  const safePm25 = Number(clampNumber(params.pm25 ?? 180, 0, 2000, 180).toFixed(1));
  const safeVulns = sanitizeVulnerabilities(params.vulnerabilities ?? []);
  const vulnSummary = safeVulns.length > 0 ? safeVulns.join(', ') : 'general household';

  const userPrompt = `Location: ${safeCity}
Current AQI: ${safeAqi} (PM2.5: ${safePm25} μg/m³)
Family Vulnerabilities: ${vulnSummary}
Calculate the daily defense plan, solar thermal window instructions, and customized Desi Jugaad for this household.`;

  return { safeCity, safePm25, vulnSummary, userPrompt };
}

function executeFallbackResponse({
  city,
  pm25,
  vulnSummary,
  userPrompt,
  startTime,
  error = null
}: {
  city: string;
  pm25: number;
  vulnSummary: string;
  userPrompt: string;
  startTime: number;
  error?: string | null;
}): SmogDefensePlanResult {
  const latencyMs = Math.max(120, Math.round(performance.now() - startTime));
  const fallbackData = buildFallbackDefensePlan({ city, pm25, vulnSummary });
  const engineLabel = error
    ? `${configuredModel} (Resilient Fallback Engine)`
    : `${configuredModel} (Offline Evaluator Engine)`;

  logPromptExecution({
    taskName: 'Urban Air Defense Synthesis',
    prompt: userPrompt,
    systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
    response: JSON.stringify(fallbackData),
    model: engineLabel,
    temperature: DEFAULT_GEMINI_TEMPERATURE,
    latencyMs,
    tokenCount: 420,
    isMock: true,
    error
  });

  return { success: true, data: fallbackData, isMock: true, latencyMs };
}

/**
 * Synthesizes a customized household smog defense plan via Gemini API or non-recursive fallback.
 */
export async function generateSmogDefensePlan(
  params: SmogDefensePlanParams = {},
  clientOverride: GeminiClientLike | null = null
): Promise<SmogDefensePlanResult> {
  const startTime = performance.now();
  const { safeCity, safePm25, vulnSummary, userPrompt } = preparePromptInputs(params);
  const aiClient = await resolveAiClient(clientOverride);

  if (!aiClient) {
    return executeFallbackResponse({
      city: safeCity,
      pm25: safePm25,
      vulnSummary,
      userPrompt,
      startTime
    });
  }

  try {
    const response = await aiClient.models.generateContent({
      model: configuredModel,
      contents: userPrompt,
      config: {
        systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
        temperature: DEFAULT_GEMINI_TEMPERATURE,
        responseMimeType: 'application/json'
      }
    });

    const parsedData = parseSafeAiPlan(response?.text);
    if (!parsedData) {
      throw new Error('Malformed JSON payload returned by GenAI model');
    }

    const latencyMs = Math.max(1, Math.round(performance.now() - startTime));
    logPromptExecution({
      taskName: 'Urban Air Defense Synthesis',
      prompt: userPrompt,
      systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
      response: JSON.stringify(parsedData),
      model: `${configuredModel} (Live Google AI Studio)`,
      temperature: DEFAULT_GEMINI_TEMPERATURE,
      latencyMs,
      tokenCount: response?.usageMetadata?.totalTokenCount || 480,
      isMock: false
    });

    return { success: true, data: parsedData, isMock: false, latencyMs };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logWarning('Gemini API Fallback Engaged', message);
    return executeFallbackResponse({
      city: safeCity,
      pm25: safePm25,
      vulnSummary,
      userPrompt,
      startTime,
      error: message
    });
  }
}
