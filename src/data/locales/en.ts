import type { TranslationCatalog } from '../../types/i18n';

/** English (Default) UI dictionary. */
export const enLocale: TranslationCatalog = {
  appTitle: 'AeroShield AI',
  subBrand: 'VayuMitra OS',
  tagline: 'Turn Winter Smog Anxiety into Daily Clean-Air Strategy',
  tabs: {
    home: 'Home',
    routine: 'Routine',
    jugaad: 'Hacks',
    research: 'Science'
  },
  status: {
    autoDetected: 'Your Area & Time',
    liveFeed: 'Live Air Data',
    offlineVerified: 'Saved Data Ready',
    solarActive: '☀️ Safe to Open Windows Now (1–3 PM)'
  },
  actions: {
    askAi: 'Ask AI',
    generatePlan: 'Get AI Plan',
    analyzing: 'Creating Plan...',
    autoDetect: 'Auto-Detect',
    switchCity: 'Change City...',
    viewMore: 'See Step-by-Step Guide',
    watchVideo: 'Watch Demo Video',
    devTools: 'Judges DevTools',
    settings: 'Settings',
    saveAndClose: 'Save & Close Settings',
    launchDevTools: 'Launch DevTools',
    closePreview: 'Close Preview',
    copyPrompt: 'Copy Prompt',
    copied: 'Copied!'
  },
  dial: {
    title: "Today's Air Quality (AQI)",
    cigarettesToday: 'Breathing this air equals',
    cigarettesUnit: 'cigarettes today',
    categories: {
      Good: 'Good • Safe',
      Moderate: 'Moderate',
      Unhealthy: 'Unhealthy',
      'Very Unhealthy': 'Very Unhealthy',
      VeryUnhealthy: 'Very Unhealthy',
      Hazardous: 'Hazardous • Stay In'
    }
  },
  hero: {
    rightNow: 'Right Now • What to Do',
    prescribedAction: 'Best Next Step:',
    emergencyTitle: 'High Smog Warning — Stay Indoors',
    emergencyBody:
      'Heavy pollution is trapped near the ground today. Keep windows shut, run your DIY box-fan filter, and only open windows briefly between 1:00 PM and 3:00 PM when sunlight lifts the smog.'
  },
  familyProfiles: {
    title: 'Who Is at Home?',
    subtitle: 'Pick family members for custom tips',
    toddler: 'Young Kids (0-5y)',
    elderly: 'Seniors (60+)',
    asthma: 'Asthma / Breathing',
    commuter: 'Outdoor Commuter',
    pet: 'Pets at Home',
    pregnant: 'Expecting Mom',
    athlete: 'Runner / Workout',
    student: 'Student Studying',
    renter: 'Apartment / Renter'
  },
  sensors: {
    title: 'Live Air Pollution Breakdown (Open-Meteo)',
    pm25: 'Fine Dust (PM2.5)',
    pm10: 'Coarse Dust (PM10)',
    no2: 'Traffic Fumes (NO2)',
    o3: 'Ground Ozone (O3)',
    safePrefix: 'Safe Limit:'
  },
  routine: {
    title: 'Simple 24-Hour Clean-Air Routine',
    subtitle: 'Follow nature’s sunlight cycle to know exactly when to keep windows closed or open.',
    activeNow: 'Active Right Now',
    step1Title: 'Morning Heavy Smog (Keep Windows Shut)',
    step1Desc: 'Cold morning air holds car exhaust and dust close to the ground where we breathe.',
    step1Action:
      'Keep doors closed and run your DIY air filter fan on high. Skip early morning outdoor walks.',
    step2Title: '☀️ Best Time to Open Windows (1:00 PM – 3:00 PM)',
    step2Desc:
      'Afternoon sun warms the ground and lifts dirty air up high, letting cleaner air flow.',
    step2Action:
      'Open two opposite windows for 15 minutes to bring fresh air in and clear stale indoor air.',
    step3Title: 'Evening Rush & Cooling Air (Keep Masked)',
    step3Desc:
      'As the sun sets, evening traffic smoke gets trapped low again near roads and homes.',
    step3Action: 'Wear a tight N95 mask outdoors and shut house windows before 5:00 PM.',
    step4Title: 'Nighttime Clean-Room Sleep Setup',
    step4Desc: 'While you sleep for 8 hours, cold outdoor dust slowly leaks through window gaps.',
    step4Action:
      'Lightly wet the bottom edge of cotton curtains to trap incoming dust, and leave bedroom filter fan on low.'
  },
  jugaad: {
    headerBadge: 'Low-Cost DIY Lab • Made for Homes',
    zeroCost: 'Budget Clean Air',
    title: 'Simple DIY Clean-Air Hacks for Any Home',
    description:
      'Clean air shouldn’t cost ₹25,000. Try these proven, budget-friendly household steps tailored to today’s weather and your family.',
    boxFanTitle: '₹1,250 DIY Box-Fan Air Purifier',
    boxFanSubtitle:
      'A regular 20-inch box fan + MERV 13 filter gives the power of a ₹24,000 purifier.',
    costEfficientBadge: 'Cheaper',
    targetRoomSize: 'Your Room Size',
    fanSpeed: 'Fan Speed',
    deliveredCadr: 'Clean Air Output',
    ach: 'Room Air Refreshes / Hr',
    cleanTime: 'Time to Clean 90%',
    costPerCfm: 'Cost per CFM',
    commercialCompare: 'vs ₹96 store units',
    tailoredSectionTitle: 'Smart Steps Picked for Your Home Today',
    viewGuideBtn: 'Open Step-by-Step Build Guide'
  },
  research: {
    badge: 'Backed by Peer-Reviewed Science',
    academicCitations: 'Medical & Physics Studies',
    title: 'How Clean-Air Steps Protect Your Lungs',
    description:
      'Every number in AeroShield AI comes from real health studies by Berkeley Earth, The Lancet, Harvard, and IIT Kanpur—explained simply.',
    calculatorTitle: 'Daily Lung Protection Calculator',
    calculatorSubtitle:
      'See how much toxic dust and equivalent cigarette smoke these steps stop today.',
    totalAvoided: 'Harmful Dust Blocked Today',
    cigarettesPrevented: 'Cigarette Smoke Avoided',
    readJournalBtn: 'Read Original Study'
  },
  disclaimer: {
    title: 'Helpful Health Note',
    text: 'Air quality readings come from European Copernicus / Open-Meteo satellites. These steps help reduce daily smoke exposure at home and do not replace medical inhalers or doctor care.'
  }
};
