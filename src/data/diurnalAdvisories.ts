/**
 * @module data/diurnalAdvisories
 * Declarative diurnal phase advisories and right-now action cards mapped by atmospheric window.
 */

import type { RightNowActionBox } from '../types/airQuality';

export interface DiurnalAdvisoryPreset {
  bannerTheme: 'olive' | 'hazel' | 'crimson';
  advisory: string;
  actionBoxes: RightNowActionBox[];
}

/**
 * Resolves urgent guidance banner theme, copy, and 3 compact action cards for the active time window.
 */
export function resolveDiurnalPreset(
  timePhase: string | undefined,
  solarVentilationWindow: boolean | undefined,
  safeCity: string,
  pm25: number
): DiurnalAdvisoryPreset {
  if (solarVentilationWindow) {
    return {
      bannerTheme: 'olive',
      advisory: `☀️ Good news for ${safeCity}: Sunlight has lifted outdoor smog right now. Open two opposite windows for 15 minutes to swap stale indoor air with fresher breeze.`,
      actionBoxes: [
        {
          id: 'open-windows',
          badge: 'Do Now',
          title: 'Open Windows (15m)',
          detail: 'Cross-ventilate opposite sides now while sun lifts smog.'
        },
        {
          id: 'flush-kitchen',
          badge: 'Fresh Air',
          title: 'Clear Stale Indoor Air',
          detail: 'Turn on exhaust fans to push trapped cooking & CO2 air out.'
        },
        {
          id: 'reclose-3pm',
          badge: 'Set Timer',
          title: 'Close By 3:00 PM',
          detail: 'Shut frames before late afternoon cool air drops back down.'
        }
      ]
    };
  }

  if (timePhase === 'morning_peak') {
    return {
      bannerTheme: 'crimson',
      advisory: `Morning Smog Alert: Cold air is holding heavy dust (${pm25} μg/m³) right near the ground. Keep windows closed and run your DIY air filter on High.`,
      actionBoxes: [
        {
          id: 'seal-morning',
          badge: 'Priority',
          title: 'Keep Doors Closed',
          detail: 'Morning traffic fumes stay trapped low near the street.'
        },
        {
          id: 'fan-high',
          badge: 'Filtration',
          title: 'Run DIY Filter High',
          detail: 'Keep box-fan purifier circulating inside bedrooms & halls.'
        },
        {
          id: 'skip-walk',
          badge: 'Health Tip',
          title: 'Move Exercise Indoors',
          detail: 'Skip early outdoor jogs until afternoon sunlight.'
        }
      ]
    };
  }

  if (timePhase === 'evening_rush') {
    return {
      bannerTheme: 'crimson',
      advisory:
        'Evening Traffic Alert: Road fumes and cooling air are trapping pollution low. Wear a snug N95 mask outdoors and shut your windows now.',
      actionBoxes: [
        {
          id: 'wear-n95',
          badge: 'Commute',
          title: 'Wear Snug N95 Mask',
          detail: 'Filter diesel soot along busy evening roads.'
        },
        {
          id: 'shut-evening',
          badge: 'Home Seal',
          title: 'Shut Windows Early',
          detail: 'Block cool dusk smoke before 5:30 PM rush spikes.'
        },
        {
          id: 'wet-wipe',
          badge: 'Post-Trip',
          title: 'Wash Face & Salt Mop',
          detail: 'Use damp mopping instead of dry brooming settled road dust.'
        }
      ]
    };
  }

  if (timePhase === 'night_inversion') {
    return {
      bannerTheme: 'hazel',
      advisory:
        'Night Protection Mode: Cool night air keeps fine smog low until afternoon. Keep bedroom windows shut, run your purifier on Low, and damp-wipe curtain bottoms to catch dust.',
      actionBoxes: [
        {
          id: 'night-seal',
          badge: 'Bedroom',
          title: 'Keep Windows Shut',
          detail: 'Cold night air traps smog right outside your window.'
        },
        {
          id: 'whisper-mode',
          badge: 'Sleep Safe',
          title: 'Run Filter on Low',
          detail: 'Keep clean air gently flowing for 8 hours of sleep.'
        },
        {
          id: 'damp-curtain',
          badge: 'Zero Cost',
          title: 'Wet Cotton Curtains',
          detail: 'Dampen bottom hems slightly to trap gap dust.'
        }
      ]
    };
  }

  return {
    bannerTheme: 'hazel',
    advisory:
      'Sunny Warm-Up: Pollution is still settling. Keep filters running indoors and prepare to open windows briefly between 1:00 PM and 3:00 PM.',
    actionBoxes: [
      {
        id: 'wait-solar',
        badge: 'Stay Closed',
        title: 'Wait for 1–3 PM Window',
        detail: 'Keep windows closed until afternoon heat lifts smog.'
      },
      {
        id: 'keep-filter',
        badge: 'Indoors',
        title: 'Keep Purifier Medium',
        detail: 'Maintain steady indoor air cleaning through noon.'
      },
      {
        id: 'damp-mop',
        badge: 'Dust Hack',
        title: 'Wet-Mop Floors Only',
        detail: 'Avoid dry sweeping so settled soot stays off lungs.'
      }
    ]
  };
}
