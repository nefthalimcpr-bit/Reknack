import React from 'react';
import { 
  Activity, 
  BatteryCharging, 
  ChevronRight, 
  ExternalLink 
} from 'lucide-react';
import { TeamMemberDossier } from '../../types/teamManagementTypes';

interface TeamMemberGlanceCardProps {
  member: TeamMemberDossier;
  isLocked?: boolean;
  onOpenDossier: (memberId: string) => void;
}

export const TeamMemberGlanceCard: React.FC<TeamMemberGlanceCardProps> = ({
  member,
  isLocked = false,
  onOpenDossier
}) => {
  const capacityPercent = Math.min(100, Math.round((member.assignedHours / member.maxCapacityHours) * 100));

  const stressStatus = member.stressLevel >= 75 
    ? 'Danger' 
    : member.stressLevel >= 50 
    ? 'Guarded' 
    : 'Stable';

  const stressBarColor = member.stressLevel >= 75
    ? 'bg-[#183A27]'
    : member.stressLevel >= 50
    ? 'bg-[#429E69]'
    : 'bg-[#429E69]/70';

  const stressTextColor = member.stressLevel >= 75
    ? 'text-[#183A27] font-black'
    : member.stressLevel >= 50
    ? 'text-[#183A27] font-bold'
    : 'text-[#429E69] font-bold';

  return (
    <div
      onClick={() => !isLocked && onOpenDossier(member.id)}
      className={`group relative rounded-2xl border-2 transition-all p-4 flex flex-col justify-between space-y-3 ${
        isLocked
          ? 'opacity-40 bg-[var(--surface-muted)] border-dashed border-[var(--border)] cursor-not-allowed'
          : 'bg-[var(--surface)] border-[var(--border)] shadow-[0_4px_0_var(--border)] hover:border-[#429E69] hover:shadow-[0_6px_0_rgba(66,158,105,0.2)] cursor-pointer'
      }`}
    >
      {/* 1. Header: Avatar, Name, Role */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#E0F4ED] text-[#183A27] font-black font-mono flex items-center justify-center text-xs shadow-xs border border-[#429E69]/30 shrink-0">
          {member.avatarInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <h4 className="text-sm font-black text-[var(--ink)] truncate group-hover:text-[var(--accent)] transition-colors">
              {member.name}
            </h4>
            {isLocked && (
              <span className="text-xs font-mono font-bold text-[var(--ink-muted)] bg-[var(--surface-muted)] px-1.5 py-0.5 rounded">
                Locked
              </span>
            )}
          </div>
          <span className="text-xs text-[var(--ink-muted)] font-medium block truncate">
            {member.role}
          </span>
        </div>
      </div>

      {/* 2. Vitals: Capacity & Stress (Minimalist Clean Bars) */}
      <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[var(--border)]">
        {/* Capacity */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[var(--ink-muted)] flex items-center gap-1">
              <BatteryCharging size={12} className="text-[var(--accent)]" /> Capacity
            </span>
            <span className="font-bold text-[var(--ink)]">
              {member.assignedHours}/{member.maxCapacityHours}h
            </span>
          </div>
          <div className="w-full h-1.5 bg-[var(--canvas)] rounded-full overflow-hidden border border-[var(--border)]">
            <div
              className="h-full bg-[var(--accent)] rounded-full transition-all duration-300"
              style={{ width: `${capacityPercent}%` }}
            />
          </div>
        </div>

        {/* Stress */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[var(--ink-muted)] flex items-center gap-1">
              <Activity size={12} className="text-[var(--accent)]" /> Stress
            </span>
            <span className={stressTextColor}>
              {member.stressLevel}% ({stressStatus})
            </span>
          </div>
          <div className="w-full h-1.5 bg-[var(--canvas)] rounded-full overflow-hidden border border-[var(--border)]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${stressBarColor}`}
              style={{ width: `${member.stressLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Minimalist Expand Action Button */}
      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-end">
        <button
          type="button"
          disabled={isLocked}
          onClick={(e) => {
            e.stopPropagation();
            if (!isLocked) onOpenDossier(member.id);
          }}
          className="text-xs font-bold text-[var(--accent)] group-hover:text-[#183A27] flex items-center gap-1 transition-colors disabled:opacity-40"
        >
          <span>Expand Details</span>
          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
