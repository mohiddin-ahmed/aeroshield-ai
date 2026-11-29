import { useState } from 'react';
import { MapPin, Menu, Moon, RefreshCw, Sun, X } from 'lucide-react';
import type { LocationData, SupportedLanguageCode, TimeContext } from '../types/airQuality';
import { translations } from '../utils/i18n';
import { AeroShieldLogo } from './AeroShieldLogo';
import { DesktopActionButtons } from './DesktopActionButtons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNavDrawer } from './MobileNavDrawer';

export interface NavbarProps {
  locationData: LocationData;
  timeContext: TimeContext;
  onGoHome: () => void;
  onRefreshLocation: () => void;
  isRefreshingLocation: boolean;
  isLiveFeed?: boolean;
  onOpenVideoModal: () => void;
  onOpenInspector: () => void;
  onOpenMultiAi: () => void;
  onOpenSettings: () => void;
  onOpenTour: () => void;
  currentLang?: SupportedLanguageCode;
  onSelectLang: (code: SupportedLanguageCode) => void;
  promptCount?: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

interface BrandHomeLinkProps {
  appTitle: string;
  subBrand: string;
  isLiveFeed: boolean;
  feedTitle: string;
  isDarkMode: boolean;
  onGoHome: () => void;
}

function BrandHomeLink({
  appTitle,
  subBrand,
  isLiveFeed,
  feedTitle,
  isDarkMode,
  onGoHome
}: BrandHomeLinkProps) {
  return (
    <div className="flex items-center space-x-2">
      <button
        type="button"
        onClick={onGoHome}
        aria-label="Return to AeroShield AI Home"
        title="Go to Home"
        className="flex items-center space-x-2.5 sm:space-x-3 text-left rounded-2xl p-1 -ml-1 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
      >
        <div className="shrink-0">
          <AeroShieldLogo variant="vortex-leaf" size={38} isDarkMode={isDarkMode} />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center leading-none">
            <span className="font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap">
              {appTitle}
            </span>
          </div>
          <div className="flex items-center space-x-1.5 mt-1">
            <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-[#34D399] bg-[#10B981]/15 dark:bg-[#10B981]/25 px-1.5 py-0.5 rounded-md inline-block leading-none">
              {subBrand}
            </span>
          </div>
        </div>
      </button>
      <span
        className="text-[9px] font-mono opacity-70 hidden sm:inline self-end pb-1"
        title={feedTitle}
      >
        • {isLiveFeed ? 'Live CAMS' : 'Cached'}
      </span>
    </div>
  );
}

/**
 * Sticky responsive application header containing clickable Home logo branding,
 * live location/clock badge, language switcher, theme switch, and action triggers.
 */
export function Navbar(props: NavbarProps) {
  const {
    locationData,
    timeContext,
    onGoHome,
    onRefreshLocation,
    isRefreshingLocation,
    onOpenVideoModal,
    onOpenInspector,
    onOpenMultiAi,
    onOpenSettings,
    onOpenTour,
    onSelectLang,
    isDarkMode,
    onToggleDarkMode
  } = props;

  const isLiveFeed = Boolean(props.isLiveFeed);
  const currentLang = props.currentLang || 'en';
  const promptCount = props.promptCount || 0;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[currentLang] || translations.en;

  const headerThemeClass = isDarkMode
    ? 'bg-[#121212]/85 border-white/10 text-white'
    : 'bg-[#FFFFFF]/85 border-black/5 text-[#282828]';
  const themeBtnClass = isDarkMode
    ? 'bg-white/10 hover:bg-white/15 text-amber-300'
    : 'bg-black/5 hover:bg-black/10 text-[#282828]';
  const themeLabel = isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-xl transition-colors duration-300 border-b ${headerThemeClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <BrandHomeLink
          appTitle={t.appTitle}
          subBrand={t.subBrand}
          isLiveFeed={isLiveFeed}
          feedTitle={isLiveFeed ? t.status.liveFeed : t.status.offlineVerified}
          isDarkMode={isDarkMode}
          onGoHome={onGoHome}
        />

        <div className="hidden lg:flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10">
          <MapPin className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
          <span>
            {locationData.city}, {locationData.country}
          </span>
          <span className="opacity-40" aria-hidden="true">
            •
          </span>
          <span className="font-mono text-[11px] text-[#10B981]">{timeContext.timeString}</span>
          <button
            type="button"
            onClick={onRefreshLocation}
            disabled={isRefreshingLocation}
            title="Auto-detect current GPS location"
            aria-label="Refresh auto-detected GPS location"
            className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors ml-1 cursor-pointer"
          >
            <RefreshCw
              className={`w-3 h-3 ${isRefreshingLocation ? 'animate-spin text-[#10B981]' : 'opacity-60'}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <nav aria-label="Primary actions" className="flex items-center space-x-2 sm:space-x-2.5">
          <LanguageSwitcher currentLang={currentLang} onSelectLang={onSelectLang} />

          <button
            type="button"
            onClick={onToggleDarkMode}
            className={`p-2 rounded-full text-xs font-semibold flex items-center transition-all cursor-pointer ${themeBtnClass}`}
            title={themeLabel}
            aria-label={themeLabel}
            aria-pressed={isDarkMode}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            )}
          </button>

          <DesktopActionButtons
            watchVideoLabel={t.actions.watchVideo}
            devToolsLabel={t.actions.devTools}
            promptCount={promptCount}
            onOpenSettings={onOpenSettings}
            onOpenTour={onOpenTour}
            onOpenVideoModal={onOpenVideoModal}
            onOpenInspector={onOpenInspector}
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden p-2.5 rounded-2xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-inherit transition-all duration-300 active:scale-90 cursor-pointer"
            title="Toggle Menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-emerald-500" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileMenuOpen && (
        <MobileNavDrawer
          locationData={locationData}
          timeContext={timeContext}
          isRefreshingLocation={isRefreshingLocation}
          promptCount={promptCount}
          t={t}
          onCloseDrawer={() => setMobileMenuOpen(false)}
          onRefreshLocation={onRefreshLocation}
          onOpenTour={onOpenTour}
          onOpenVideoModal={onOpenVideoModal}
          onOpenMultiAi={onOpenMultiAi}
          onOpenSettings={onOpenSettings}
          onOpenInspector={onOpenInspector}
        />
      )}
    </header>
  );
}
