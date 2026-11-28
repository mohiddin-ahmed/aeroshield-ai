import { PlayCircle, Settings, Sparkles, Terminal } from 'lucide-react';

export interface DesktopActionButtonsProps {
  watchVideoLabel: string;
  devToolsLabel: string;
  promptCount: number;
  onOpenSettings: () => void;
  onOpenTour: () => void;
  onOpenVideoModal: () => void;
  onOpenInspector: () => void;
}

/**
 * Desktop header action triggers (Settings, App Tour, Demo Video, Judges DevTools).
 */
export function DesktopActionButtons({
  watchVideoLabel,
  devToolsLabel,
  promptCount,
  onOpenSettings,
  onOpenTour,
  onOpenVideoModal,
  onOpenInspector
}: DesktopActionButtonsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onOpenSettings}
        className="p-2 rounded-full text-xs font-semibold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
        title="Open Settings & Profiles"
        aria-label="Open settings and family profiles"
      >
        <Settings className="w-4 h-4 opacity-80" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onOpenTour}
        className="hidden sm:flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 transition-all cursor-pointer"
        title="Take a 30-second Interactive Walkthrough"
        aria-label="Open interactive app tour"
      >
        <Sparkles className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
        <span className="hidden xl:inline">App Tour</span>
      </button>

      <button
        type="button"
        onClick={onOpenVideoModal}
        className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-white/10 dark:text-white text-[#282828] border border-black/10 dark:border-white/10 shadow-xs hover:shadow-sm transition-all cursor-pointer"
        aria-label={watchVideoLabel}
      >
        <PlayCircle className="w-4 h-4 text-[#9B2226] dark:text-rose-400" aria-hidden="true" />
        <span>{watchVideoLabel}</span>
      </button>

      <button
        type="button"
        onClick={onOpenInspector}
        className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#282828] dark:bg-white text-white dark:text-[#282828] hover:opacity-90 shadow-xs transition-all cursor-pointer"
        title="Open Judges Live Prompt Inspector"
        aria-label={`${devToolsLabel} (${promptCount} logged prompts)`}
      >
        <Terminal className="w-3.5 h-3.5 text-[#10B981] dark:text-emerald-700" aria-hidden="true" />
        <span className="hidden lg:inline">{devToolsLabel}</span>
        {promptCount > 0 && (
          <span className="w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center">
            {promptCount}
          </span>
        )}
      </button>
    </>
  );
}
