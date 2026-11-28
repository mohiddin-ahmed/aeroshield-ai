import { useEffect, useState } from 'react';
import { Clock, Terminal, X } from 'lucide-react';
import { useModalAccessibility } from '../hooks/useModalAccessibility';
import type { PromptLogEntry } from '../types/airQuality';
import { promptLogger } from '../utils/promptLogger';
import { PromptLogDetail } from './PromptLogDetail';

export interface PromptInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Real-time Hackathon Judges DevTools Drawer inspecting Gemini 2.5 Flash system instructions,
 * sanitized user prompt payloads, structured JSON responses, latency, and token metrics.
 */
export function PromptInspector({ isOpen, onClose }: PromptInspectorProps) {
  const [logs, setLogs] = useState<PromptLogEntry[]>(() => promptLogger.getLogs());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedLog, setSelectedLog] = useState<PromptLogEntry | null>(
    () => promptLogger.getLogs()[0] || null
  );

  useModalAccessibility(isOpen, onClose);

  useEffect(() => {
    const latestLogs = promptLogger.getLogs();
    setLogs(latestLogs);
    if (latestLogs.length > 0) {
      setSelectedLog((current) => current || latestLogs[0]);
    }

    const unsubscribe = promptLogger.subscribe((updatedLogs) => {
      setLogs(updatedLogs);
      setSelectedLog((current) => current || updatedLogs[0] || null);
    });
    return unsubscribe;
  }, [isOpen]);

  const handleCopy = (log: PromptLogEntry) => {
    if (navigator?.clipboard?.writeText) {
      void navigator.clipboard.writeText(JSON.stringify(log, null, 2));
    }
    setCopiedId(log.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-inspector-title"
    >
      <div className="w-full max-w-3xl bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center space-x-3">
            <div
              className="p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-indigo-400"
              aria-hidden="true"
            >
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="prompt-inspector-title"
                className="text-lg font-bold text-white flex items-center gap-2"
              >
                Live Prompt Inspector
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Judges DevTools
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Audits real-time prompt engineering, system instructions, and token flows
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Live Prompt Inspector"
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-2/5 border-r border-slate-800 overflow-y-auto p-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300 px-2 py-1 font-medium">
              <span>PROMPT RUNS ({logs.length})</span>
              <button
                type="button"
                onClick={() => {
                  promptLogger.clear();
                  setSelectedLog(null);
                }}
                className="text-slate-300 hover:text-white transition text-[11px] cursor-pointer"
              >
                Clear
              </button>
            </div>

            {logs.length === 0 ? (
              <div className="text-center py-12 px-4 text-slate-400 text-xs">
                No prompt executions logged yet. Generate a smog defense plan from the home
                dashboard.
              </div>
            ) : (
              logs.map((log) => {
                const isSelected = selectedLog?.id === log.id;
                return (
                  <button
                    key={log.id}
                    type="button"
                    onClick={() => setSelectedLog(log)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-3 rounded-xl border transition text-xs space-y-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/10 border-indigo-500/50 text-white'
                        : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold truncate text-slate-200">{log.taskName}</span>
                      <span className="text-[10px] text-slate-300 flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {log.latencyMs}ms
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 line-clamp-1 truncate font-mono">
                      {log.userPrompt}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                          log.isMock
                            ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        }`}
                      >
                        {log.isMock ? 'Mock Fallback' : 'Live API'}
                      </span>
                      <span className="text-[10px] text-slate-300 font-mono">{log.model}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <PromptLogDetail selectedLog={selectedLog} copiedId={copiedId} onCopy={handleCopy} />
        </div>
      </div>
    </div>
  );
}
