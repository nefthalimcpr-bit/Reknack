import React from 'react';
import { 
  Activity, 
  BatteryCharging, 
  ChevronRight, 
  MapPin, 
  Sliders, 
  Lock 
} from 'lucide-react';
import { TeamMemberDossier } from '../../types/teamManagementTypes';

interface PermanentHiresTableProps {
  members: TeamMemberDossier[];
  isSimplifiedMode?: boolean;
  onOpenDossier: (memberId: string) => void;
}

export const PermanentHiresTable: React.FC<PermanentHiresTableProps> = ({
  members,
  isSimplifiedMode = false,
  onOpenDossier
}) => {
  return (
    <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] shadow-[0_4px_0_var(--border)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--canvas)] text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
              <th className="py-3 px-4 font-bold">Team Member</th>
              <th className="py-3 px-4 font-bold hidden sm:table-cell">Department</th>
              <th className="py-3 px-4 font-bold">Capacity</th>
              <th className="py-3 px-4 font-bold">Stress</th>
              <th className="py-3 px-4 font-bold hidden md:table-cell">Modality</th>
              <th className="py-3 px-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {members.map((member) => {
              const isAvailableInSimplified = 
                member.id === 'emp_elena' || 
                member.id === 'emp_sofia' || 
                member.department === 'MARKETING' || 
                member.department === 'COMMUNITY';
              const isLocked = isSimplifiedMode && !isAvailableInSimplified;

              const capacityPercent = Math.min(100, Math.round((member.assignedHours / member.maxCapacityHours) * 100));
              const stressColor = member.stressLevel >= 75
                ? 'text-[#183A27] bg-[#E0F4ED] border-[#429E69]/40 font-black'
                : member.stressLevel >= 50
                ? 'text-[#183A27] bg-[#E0F4ED] border-[#429E69]/30 font-bold'
                : 'text-[#429E69] bg-[#E0F4ED] border-[#429E69]/20 font-bold';

              return (
                <tr
                  key={member.id}
                  onClick={() => !isLocked && onOpenDossier(member.id)}
                  className={`transition-colors group ${
                    isLocked 
                      ? 'opacity-40 bg-[var(--surface-muted)] cursor-not-allowed'
                      : 'hover:bg-[var(--canvas)]/60 cursor-pointer'
                  }`}
                >
                  {/* Name & Role */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] text-[#183A27] font-mono font-black text-xs flex items-center justify-center shrink-0 border border-[#429E69]/30">
                        {member.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                            {member.name}
                          </span>
                          {isLocked && (
                            <span className="text-xs font-mono text-[var(--ink-muted)] bg-[var(--surface-muted)] px-1 rounded flex items-center gap-0.5">
                              <Lock size={10} /> Locked
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[var(--ink-muted)] block truncate">
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    <span className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink-muted)]">
                      {member.department}
                    </span>
                  </td>

                  {/* Capacity */}
                  <td className="py-3.5 px-4">
                    <div className="w-24 space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[var(--ink-muted)] flex items-center gap-1">
                          <BatteryCharging size={12} className="text-[var(--accent)]" />
                        </span>
                        <span className="font-bold text-[var(--ink)]">
                          {member.assignedHours}/{member.maxCapacityHours}h
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-[var(--canvas)] rounded-full overflow-hidden border border-[var(--border)]">
                        <div
                          className="h-full bg-[var(--accent)] rounded-full transition-all"
                          style={{ width: `${capacityPercent}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Stress */}
                  <td className="py-3.5 px-4">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded border inline-flex items-center gap-1 ${stressColor}`}>
                      <Activity size={12} />
                      <span>{member.stressLevel}%</span>
                    </span>
                  </td>

                  {/* Modality */}
                  <td className="py-3.5 px-4 hidden md:table-cell">
                    <span className="text-xs font-mono text-[var(--ink-muted)] flex items-center gap-1">
                      <MapPin size={12} className="text-[var(--accent)]" />
                      <span className="capitalize">{member.modality.toLowerCase().replace('_', '-')}</span>
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isLocked) onOpenDossier(member.id);
                      }}
                      className="px-2.5 py-1 text-xs font-bold text-[var(--accent)] group-hover:text-[#183A27] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[#E0F4ED] transition-colors inline-flex items-center gap-1 disabled:opacity-40"
                    >
                      <span>Expand</span>
                      <ChevronRight size={13} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
