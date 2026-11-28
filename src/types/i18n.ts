/**
 * @module types/i18n
 * Strict TypeScript contract for multilingual UI dictionaries across 7 supported languages.
 */

import type { SupportedLanguageCode } from './airQuality';

export interface LanguageOption {
  code: SupportedLanguageCode;
  label: string;
  native: string;
}

export interface TranslationCatalog {
  appTitle: string;
  subBrand: string;
  tagline: string;
  tabs: { home: string; routine: string; jugaad: string; research: string };
  status: { autoDetected: string; liveFeed: string; offlineVerified: string; solarActive: string };
  actions: {
    askAi: string;
    generatePlan: string;
    analyzing: string;
    autoDetect: string;
    switchCity: string;
    viewMore: string;
    watchVideo: string;
    devTools: string;
    settings: string;
    saveAndClose: string;
    launchDevTools: string;
    closePreview: string;
    copyPrompt: string;
    copied: string;
  };
  dial: {
    title: string;
    cigarettesToday: string;
    cigarettesUnit: string;
    categories: {
      Good: string;
      Moderate: string;
      Unhealthy: string;
      'Very Unhealthy'?: string;
      VeryUnhealthy: string;
      Hazardous: string;
    };
  };
  hero: {
    rightNow: string;
    prescribedAction: string;
    emergencyTitle: string;
    emergencyBody: string;
  };
  familyProfiles: {
    title: string;
    subtitle: string;
    toddler: string;
    elderly: string;
    asthma: string;
    commuter: string;
    pet: string;
    pregnant: string;
    athlete: string;
    student: string;
    renter: string;
    [key: string]: string;
  };
  sensors: {
    title: string;
    pm25: string;
    pm10: string;
    no2: string;
    o3: string;
    safePrefix: string;
  };
  routine: {
    title: string;
    subtitle: string;
    activeNow: string;
    step1Title: string;
    step1Desc: string;
    step1Action: string;
    step2Title: string;
    step2Desc: string;
    step2Action: string;
    step3Title: string;
    step3Desc: string;
    step3Action: string;
    step4Title: string;
    step4Desc: string;
    step4Action: string;
  };
  jugaad: {
    headerBadge: string;
    zeroCost: string;
    title: string;
    description: string;
    boxFanTitle: string;
    boxFanSubtitle: string;
    costEfficientBadge: string;
    targetRoomSize: string;
    fanSpeed: string;
    deliveredCadr: string;
    ach: string;
    cleanTime: string;
    costPerCfm: string;
    commercialCompare: string;
    tailoredSectionTitle: string;
    viewGuideBtn: string;
  };
  research: {
    badge: string;
    academicCitations: string;
    title: string;
    description: string;
    calculatorTitle: string;
    calculatorSubtitle: string;
    totalAvoided: string;
    cigarettesPrevented: string;
    readJournalBtn: string;
  };
  disclaimer: {
    title: string;
    text: string;
  };
}
