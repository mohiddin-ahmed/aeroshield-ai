import { Check, Copy, Cpu, Sparkles } from 'lucide-react';
import type { PromptLogEntry } from '../types/airQuality';

export interface PromptLogDetailProps {
  selectedLog: PromptLogEntry | null;
  copiedId: string | null;
  onCopy: (log: PromptLogEntry) => void;
}

/**
 * Detailed breakdown view displaying model configuration, system persona instruction,
 * sanitized user payload, and raw JSON output inside Judges Live Prompt Inspector.
 */
export function PromptLogDetail({ selectedLog, copiedId, onCopy }: PromptLogDetailProps) {
  if (!selectedLog) {
    return (
      <div className="w-3/5 overflow-y-auto p-5 bg-slate-950/60 text-xs">
        <div className="text-center py-20 text-slate-400">
          Select a prompt run to inspect its breakdown.
        </div>
      </div>
    );
  }

  return (
    <div className="w-3/5 overflow-y-auto p-5 bg-slate-950/60 space-y-5 text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-sm text-white">{selectedLog.taskName}</h3>
          <span className="text-slate-300 font-mono text-[11px]">{selectedLog.timestamp}</span>
        </div>
        <button
          type="button"
          onClick={() => onCopy(selectedLog)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition cursor-pointer"
        >
          {copiedId === selectedLog.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Copied JSON</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-[11px]">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <span className="text-slate-300 block mb-1">Model:</span>
          <span className="font-mono text-slate-100 font-medium">{selectedLog.model}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <span className="text-slate-300 block mb-1">Temperature:</span>
          <span className="font-mono text-slate-100 font-medium">{selectedLog.temperature}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <span className="text-slate-300 block mb-1">Tokens:</span>
          <span className="font-mono text-slate-100 font-medium">
            {selectedLog.tokenCount ?? 'N/A'}
          </span>
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-200 mb-1.5 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
          System Instruction / Persona:
        </span>
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-slate-200 whitespace-pre-wrap text-[11px]">
          {selectedLog.systemInstruction}
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-200 mb-1.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
          Input Prompt Payload:
        </span>
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-slate-200 whitespace-pre-wrap text-[11px]">
          {selectedLog.userPrompt}
        </div>
      </div>

      <div>
        <span className="font-semibold text-slate-200 block mb-1.5">Output Response:</span>
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-emerald-300 whitespace-pre-wrap text-[11px] max-h-60 overflow-y-auto">
          {typeof selectedLog.response === 'object'
            ? JSON.stringify(selectedLog.response, null, 2)
            : String(selectedLog.response)}
        </div>
      </div>
    </div>
  );
}
