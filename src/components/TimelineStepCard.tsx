import type { LucideIcon } from 'lucide-react';
import { CheckCircle } from 'lucide-react';

export interface RoutineStepItem {
  id: string;
  time: string;
  title: string;
  description: string;
  action: string;
  icon: LucideIcon;
  active: boolean;
  iconStyleClass: string;
  isSolarWindow?: boolean;
}

export interface TimelineStepCardProps {
  step: RoutineStepItem;
  activeNowLabel: string;
  prescribedActionLabel: string;
}

/**
 * Individual diurnal time-window step card showing active status, physics rationale, and immediate action.
 */
export function TimelineStepCard({
  step,
  activeNowLabel,
  prescribedActionLabel
}: TimelineStepCardProps) {
  const Icon = step.icon;
  const cardClass = step.active
    ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-500 dark:border-emerald-400 ring-1 ring-emerald-500/35 shadow-md'
    : 'bg-zinc-50/70 dark:bg-zinc-800/45 border-zinc-200 dark:border-zinc-800 opacity-90';
  const resolvedIconClass = step.active
    ? 'bg-emerald-500/20 text-emerald-500'
    : step.iconStyleClass;

  return (
    <div className={`p-4 sm:p-5 rounded-2xl transition-all border ${cardClass}`}>
      <div className="flex items-start space-x-3.5">
        <div
          aria-hidden="true"
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs mt-0.5 ${resolvedIconClass}`}
        >
          <Icon className="w-5 h-5 stroke-[2.2]" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-bold font-mono px-2.5 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100">
              {step.time}
            </span>

            <div className="flex items-center gap-1.5">
              {step.active && (
                <span className="inline-flex items-center space-x-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-200 bg-emerald-200/80 dark:bg-emerald-900/90 px-2.5 py-0.5 rounded-full border border-emerald-500/60">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                    aria-hidden="true"
                  />
                  <span>{activeNowLabel}</span>
                </span>
              )}
              {step.isSolarWindow && !step.active && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 rounded-full border border-amber-400/50">
                  ☀️ Safe Window Tip
                </span>
              )}
            </div>
          </div>

          <h3 className="text-sm font-bold mt-1.5 text-zinc-950 dark:text-white">{step.title}</h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
            {step.description}
          </p>

          <div className="mt-2.5 p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-700/80 flex items-start space-x-2">
            <CheckCircle
              className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <strong className="text-zinc-950 dark:text-white">{prescribedActionLabel}</strong>{' '}
              {step.action}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
