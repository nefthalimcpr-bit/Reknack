import React from 'react';
import { 
  Briefcase, 
  Check, 
  Clock, 
  Sparkles, 
  DollarSign, 
  UserCheck 
} from 'lucide-react';
import { Employee } from '../../types/zeroBasedTypes';

interface FreelancerGlanceCardProps {
  member: Employee;
  isHired: boolean;
  avatarUrl: string;
  onToggleHire: (id: string) => void;
}

export const FreelancerGlanceCard: React.FC<FreelancerGlanceCardProps> = ({
  member,
  isHired,
  avatarUrl,
  onToggleHire
}) => {
  return (
    <div
      className={`p-4 rounded-2xl border-2 transition-all space-y-3 ${
        isHired
          ? 'bg-[#E0F4ED]/60 border-[#429E69] shadow-[0_8px_0_rgba(66,158,105,0.15)]'
          : 'bg-[var(--surface)] border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-[#429E69]/40'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <img
            src={avatarUrl}
            alt={member.name}
            className="w-11 h-11 rounded-xl object-cover border-2 border-[var(--border)] shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-black text-[var(--ink)]">
                {member.name}
              </h4>
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                isHired 
                  ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30' 
                  : 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--border)]'
              }`}>
                {isHired ? 'Contract Active' : 'On-Demand'}
              </span>
            </div>
            <span className="text-xs text-[var(--ink-muted)] font-medium block mt-0.5">
              {member.role}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleHire(member.id)}
          className={`px-3.5 py-1.5 text-xs font-bold uppercase rounded-xl border-2 transition-all shrink-0 flex items-center gap-1.5 self-start sm:self-auto ${
            isHired
              ? 'bg-[var(--accent)] text-white border-[#2D6A4F] shadow-xs hover:bg-[#2D6A4F]'
              : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[#E0F4ED]'
          }`}
        >
          {isHired ? (
            <>
              <Check size={13} />
              <span>Active (End Deal)</span>
            </>
          ) : (
            <>
              <DollarSign size={13} />
              <span>Hire for 1 Mo (${member.monthlyContractCost})</span>
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
        {member.desc}
      </p>

      {/* Stats and Capacity badges */}
      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 flex items-center gap-1">
            <Clock size={11} /> +{member.availableHours}h Focus Sprint
          </span>
          {member.stats && Object.entries(member.stats).map(([stat, val]) => (
            <span
              key={stat}
              className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30"
            >
              +{val} {stat}
            </span>
          ))}
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--canvas)] text-[var(--ink-muted)] border border-[var(--border)]">
            Skill: {member.primarySkill}
          </span>
        </div>

        <span className="text-xs font-mono text-[var(--ink-muted)] font-bold">
          ${member.monthlyContractCost}/month fixed
        </span>
      </div>
    </div>
  );
};
