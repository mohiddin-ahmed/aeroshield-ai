import { Users } from 'lucide-react';
import { familyVulnerabilityProfiles } from '../data/jugaadProtocols';

export interface SettingsProfileGridProps {
  vulnerabilities: string[];
  onToggleVulnerability: (id: string) => void;
}

/**
 * Accessible multi-select household risk profile selector displayed inside SettingsModal.
 */
export function SettingsProfileGrid({
  vulnerabilities,
  onToggleVulnerability
}: SettingsProfileGridProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-bold text-[#34D399] uppercase tracking-wider">
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4" aria-hidden="true" />
          <span>Household Profiles (Multi-Select)</span>
        </div>
        <span className="text-zinc-300 lowercase">{vulnerabilities.length} active</span>
      </div>

      <p className="text-[11px] text-zinc-300 leading-relaxed">
        Multi-select allows multigenerational Indian households (e.g. toddlers + elderly + daily
        commuter) to receive combined protective protocols.
      </p>

      <div
        role="group"
        aria-label="Household vulnerability scenario selector"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1"
      >
        {familyVulnerabilityProfiles.map((profile) => {
          const active = vulnerabilities.includes(profile.id);
          return (
            <button
              key={profile.id}
              type="button"
              aria-pressed={active}
              onClick={() => onToggleVulnerability(profile.id)}
              className={`p-2.5 rounded-2xl text-xs font-semibold text-left transition-all border cursor-pointer ${
                active
                  ? 'bg-white/15 text-white border-[#10B981]'
                  : 'bg-white/5 text-zinc-200 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{profile.label}</span>
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${active ? 'bg-[#34D399]' : 'bg-white/30'}`}
                />
              </div>
              <span className="text-[10px] text-zinc-300 block mt-0.5 line-clamp-1">
                {profile.keyRisk}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
