import { lazy, Suspense } from 'react';
import type {
  AirQualityTelemetry,
  JugaadProtocol,
  SupportedLanguageCode,
  TimeContext
} from '../types/airQuality';

const DemoVideoModal = lazy(() =>
  import('./DemoVideoModal').then((m) => ({ default: m.DemoVideoModal }))
);
const SettingsModal = lazy(() =>
  import('./SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const JugaadDetailModal = lazy(() =>
  import('./JugaadDetailModal').then((m) => ({ default: m.JugaadDetailModal }))
);
const MultiAiModal = lazy(() =>
  import('./MultiAiModal').then((m) => ({ default: m.MultiAiModal }))
);
const PromptInspector = lazy(() =>
  import('./PromptInspector').then((m) => ({ default: m.PromptInspector }))
);
const OnboardingModal = lazy(() =>
  import('./OnboardingModal').then((m) => ({ default: m.OnboardingModal }))
);

export interface AppModalsProps {
  isOnboardingOpen: boolean;
  onCloseOnboarding: () => void;
  isVideoModalOpen: boolean;
  onCloseVideoModal: () => void;
  isSettingsOpen: boolean;
  onCloseSettings: () => void;
  selectedJugaadItem: JugaadProtocol | null;
  onCloseJugaadItem: () => void;
  isMultiAiOpen: boolean;
  onOpenMultiAi: () => void;
  onCloseMultiAi: () => void;
  isInspectorOpen: boolean;
  onOpenInspector: () => void;
  onCloseInspector: () => void;
  currentLang: SupportedLanguageCode;
  onSelectLang: (code: SupportedLanguageCode) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  vulnerabilities: string[];
  onToggleVulnerability: (id: string) => void;
  telemetry: AirQualityTelemetry;
  timeContext: TimeContext;
  customAiPrompt: string;
}

/**
 * Lazy-loaded modal & drawer orchestration shell keeping initial entry JavaScript minimal.
 */
export function AppModals({
  isOnboardingOpen,
  onCloseOnboarding,
  isVideoModalOpen,
  onCloseVideoModal,
  isSettingsOpen,
  onCloseSettings,
  selectedJugaadItem,
  onCloseJugaadItem,
  isMultiAiOpen,
  onOpenMultiAi,
  onCloseMultiAi,
  isInspectorOpen,
  onOpenInspector,
  onCloseInspector,
  currentLang,
  onSelectLang,
  isDarkMode,
  onToggleDarkMode,
  vulnerabilities,
  onToggleVulnerability,
  telemetry,
  timeContext,
  customAiPrompt
}: AppModalsProps) {
  return (
    <Suspense fallback={null}>
      {isOnboardingOpen && (
        <OnboardingModal isOpen={isOnboardingOpen} onClose={onCloseOnboarding} />
      )}

      {isVideoModalOpen && <DemoVideoModal isOpen={isVideoModalOpen} onClose={onCloseVideoModal} />}

      {isSettingsOpen && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={onCloseSettings}
          currentLang={currentLang}
          onSelectLang={onSelectLang}
          isDarkMode={isDarkMode}
          onToggleDarkMode={onToggleDarkMode}
          vulnerabilities={vulnerabilities}
          onToggleVulnerability={onToggleVulnerability}
          onOpenDevTools={onOpenInspector}
        />
      )}

      {selectedJugaadItem && (
        <JugaadDetailModal
          item={selectedJugaadItem}
          isOpen={Boolean(selectedJugaadItem)}
          onClose={onCloseJugaadItem}
          onOpenMultiAi={onOpenMultiAi}
        />
      )}

      {isMultiAiOpen && (
        <MultiAiModal
          isOpen={isMultiAiOpen}
          onClose={onCloseMultiAi}
          telemetry={telemetry}
          timeContext={timeContext}
          vulnerabilities={vulnerabilities}
          customAiPrompt={customAiPrompt}
        />
      )}

      {isInspectorOpen && <PromptInspector isOpen={isInspectorOpen} onClose={onCloseInspector} />}
    </Suspense>
  );
}
