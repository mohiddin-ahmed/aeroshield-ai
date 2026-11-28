/**
 * @module utils/i18n
 * AeroShield AI - Multilingual Localization Registry supporting
 * English, Hindi, Bengali, Telugu, Tamil, Kannada, and Marathi.
 */

import { enLocale } from '../data/locales/en';
import { hiLocale } from '../data/locales/hi';
import { indicLocales } from '../data/locales/indicLocales';
import type { SupportedLanguageCode } from '../types/airQuality';
import type { LanguageOption, TranslationCatalog } from '../types/i18n';

export type { LanguageOption, TranslationCatalog };

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' }
];

export const translations: Record<SupportedLanguageCode, TranslationCatalog> = {
  en: enLocale,
  hi: hiLocale,
  ...indicLocales
};
