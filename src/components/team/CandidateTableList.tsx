import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ChevronRight, 
  ExternalLink, 
  Star, 
  UserPlus, 
  X, 
  Briefcase, 
  DollarSign, 
  Clock, 
  Sparkles,
  Award
} from 'lucide-react';
import { PotentialCandidate } from '../../types/teamManagementTypes';

interface CandidateTableListProps {
  candidates: PotentialCandidate[];
  onAdvanceStage: (candidateId: string) => void;
}

export const CandidateTableList: React.FC<CandidateTableListProps> = ({
  candidates,
  onAdvanceStage
}) => {
  const [inspectedCandidate, setInspectedCandidate] = useState<PotentialCandidate | null>(null);

  const stageLabels = {
    SCOUTED: 'Scouted',
    SCREENED: 'Screened',
    INTERVIEW: 'Interviewing',
    OFFER: 'Offer Extended',
    HIRED: 'Hired & Active'
  };

  const actionButtons = {
    SCOUTED: 'Screen Candidate',
    SCREENED: 'Schedule Interview',
    INTERVIEW: 'Extend Offer',
    OFFER: 'Confirm Hire',
    HIRED: 'Active Staff ✓'
  };

  return (
    <div className="space-y-3">
      {/* Table Container */}
      <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] shadow-[0_4px_0_var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--canvas)] text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                <th className="py-3 px-4 font-bold">Candidate & Role</th>
                <th className="py-3 px-4 font-bold hidden sm:table-cell">Specialty Focus</th>
                <th className="py-3 px-4 font-bold">Compensation & Capacity</th>
                <th className="py-3 px-4 font-bold">Status</th>
                <th className="py-3 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {candidates.map((cand) => {
                const isHired = cand.stage === 'HIRED';

                return (
                  <tr
                    key={cand.id}
                    onClick={() => setInspectedCandidate(cand)}
                    className="hover:bg-[var(--canvas)]/60 cursor-pointer transition-colors group"
                  >
                    {/* 1. Candidate & Role */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#E0F4ED] text-[#183A27] font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-[#429E69]/30">
                          {cand.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                              {cand.name}
                            </span>
                            <span className="text-xs font-mono text-[#183A27] bg-[#E0F4ED] px-1.5 py-0.5 rounded border border-[#429E69]/30 font-bold">
                              {cand.fitScore}%
                            </span>
                          </div>
                          <span className="text-xs text-[var(--ink-muted)] block">
                            {cand.role}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 2. Specialty Focus */}
                    <td className="py-3.5 px-4 hidden sm:table-cell">
                      <span className="text-xs text-[var(--ink-muted)] line-clamp-1 max-w-xs">
                        {cand.specialtyFocus}
                      </span>
                    </td>

                    {/* 3. Compensation & Capacity */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-[var(--ink)] block">
                        ${cand.salary.toLocaleString()}/mo
                      </span>
                      <span className="text-xs font-mono text-[#183A27] font-semibold block">
                        +{cand.capacityHours}h/mo
                      </span>
                    </td>

                    {/* 4. Status Stage Badge */}
                    <td className="py-3.5 px-4">
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                        isHired
                          ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/40'
                          : cand.stage === 'OFFER' || cand.stage === 'INTERVIEW'
                          ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                          : 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--border)]'
                      }`}>
                        {stageLabels[cand.stage]}
                      </span>
                    </td>

                    {/* 5. Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectedCandidate(cand);
                          }}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[#E0F4ED] text-[var(--ink)] transition-colors"
                        >
                          Details
                        </button>

                        <button
                          type="button"
                          disabled={isHired}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdvanceStage(cand.id);
                          }}
                          className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                            isHired
                              ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30 opacity-90 cursor-default'
                              : 'bg-[var(--accent)] text-white border-[#2D6A4F] hover:bg-[#2D6A4F] shadow-xs'
                          }`}
                        >
                          {actionButtons[cand.stage]}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Deep-Dive Modal / Drawer */}
      {inspectedCandidate && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setInspectedCandidate(null)}
        >
          <div 
            className="relative w-full max-w-lg bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E0F4ED] text-[#183A27] border-2 border-[#429E69]/30 font-mono font-black text-base flex items-center justify-center shadow-sm">
                  {inspectedCandidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-[var(--ink)]">
                      {inspectedCandidate.name}
                    </h3>
                    <span className="text-xs font-mono font-bold uppercase text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30 flex items-center gap-0.5">
                      <Star size={12} className="text-[var(--accent)]" /> {inspectedCandidate.fitScore}% Match
                    </span>
                  </div>
                  <span className="text-xs text-[var(--ink-muted)] font-medium">
                    {inspectedCandidate.role}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setInspectedCandidate(null)}
                className="w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Candidate Executive Bio */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)]">
                Executive Profile & Background
              </span>
              <p className="text-xs text-[var(--ink)] leading-relaxed">
                {inspectedCandidate.bio}
              </p>
            </div>

            {/* Specialty Focus & Compensation Grid */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] text-xs font-mono">
              <div>
                <span className="text-xs text-[var(--ink-muted)] block">Compensation:</span>
                <span className="font-bold text-sm text-[var(--ink)]">
                  ${inspectedCandidate.salary.toLocaleString()}/mo
                </span>
              </div>
              <div>
                <span className="text-xs text-[var(--ink-muted)] block">Capacity Injection:</span>
                <span className="font-bold text-sm text-[#183A27]">
                  +{inspectedCandidate.capacityHours} Hours / Mo
                </span>
              </div>
            </div>

            {/* Skill Ratings */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)]">
                Core Skill Ratings
              </span>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(inspectedCandidate.stats).map(([stat, val]) => (
                  <div key={stat} className="p-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] text-center">
                    <span className="text-xs font-mono uppercase text-[var(--ink-muted)] block">{stat}</span>
                    <span className="text-sm font-black font-mono text-[var(--ink)]">+{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
              <div className="text-xs font-mono text-[var(--ink-muted)]">
                Stage: <strong className="text-[var(--ink)]">{stageLabels[inspectedCandidate.stage]}</strong>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setInspectedCandidate(null)}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAdvanceStage(inspectedCandidate.id);
                    // update inspected candidate stage locally for immediate reflection
                    const nextStageMap: Record<string, PotentialCandidate['stage']> = {
                      SCOUTED: 'SCREENED',
                      SCREENED: 'INTERVIEW',
                      INTERVIEW: 'OFFER',
                      OFFER: 'HIRED',
                      HIRED: 'SCOUTED'
                    };
                    setInspectedCandidate({
                      ...inspectedCandidate,
                      stage: nextStageMap[inspectedCandidate.stage] || 'SCOUTED'
                    });
                  }}
                  className={`px-4 py-2 text-xs font-bold uppercase rounded-xl border transition-all ${
                    inspectedCandidate.stage === 'HIRED'
                      ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                      : 'bg-[var(--accent)] text-white border-[#2D6A4F] hover:bg-[#2D6A4F] shadow-xs'
                  }`}
                >
                  {actionButtons[inspectedCandidate.stage]}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
