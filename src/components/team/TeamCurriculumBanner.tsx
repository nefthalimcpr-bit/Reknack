import React, { useState } from 'react';
import { 
  GraduationCap, 
  ChevronRight, 
  ChevronDown, 
  CheckCircle2, 
  Target, 
  Sparkles, 
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { TEAM_MANAGEMENT_CURRICULUM } from '../../data/teamCurriculumData';

interface TeamCurriculumBannerProps {
  currentTurn: number;
}

export const TeamCurriculumBanner: React.FC<TeamCurriculumBannerProps> = ({ currentTurn }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const activeMonthIndex = Math.min(8, Math.max(1, currentTurn));
  const currentStep = TEAM_MANAGEMENT_CURRICULUM.find(s => s.month === activeMonthIndex) || TEAM_MANAGEMENT_CURRICULUM[0];
  const [inspectedMonth, setInspectedMonth] = useState(activeMonthIndex);

  const displayedStep = TEAM_MANAGEMENT_CURRICULUM.find(s => s.month === inspectedMonth) || currentStep;

  return (
    <div className="rounded-2xl border-2 border-[#429E69]/30 bg-gradient-to-br from-[#E0F4ED]/40 via-[var(--surface)] to-[var(--surface)] p-4 shadow-[0_8px_0_var(--border)] space-y-3">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[#183A27]">
            <GraduationCap size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                8-Month Management Curriculum
              </span>
              <span className="text-xs font-mono font-bold text-[var(--ink-muted)]">
                Month {currentTurn} of 8
              </span>
            </div>
            <h4 className="text-sm font-black text-[var(--ink)] flex items-center gap-1.5 mt-0.5">
              <span>Month {displayedStep.month}: {displayedStep.title}</span>
            </h4>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs font-bold text-[#183A27] hover:text-[var(--accent)] flex items-center gap-1 self-start sm:self-auto bg-[#E0F4ED] hover:bg-[#E0F4ED]/80 px-3 py-1.5 rounded-xl border border-[#429E69]/30 transition-colors"
        >
          <span>{isExpanded ? 'Collapse Curriculum Map' : 'View Full 8-Month Roadmap'}</span>
          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>

      {/* Stepper Dots (1 - 8) */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 pt-1">
        {TEAM_MANAGEMENT_CURRICULUM.map(step => {
          const isPassed = step.month < currentTurn;
          const isCurrent = step.month === currentTurn;
          const isSelected = step.month === inspectedMonth;

          return (
            <button
              key={step.month}
              onClick={() => setInspectedMonth(step.month)}
              className={`p-2 rounded-xl text-left border-2 transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-[#429E69] bg-[#E0F4ED] ring-2 ring-[#429E69]/30'
                  : isCurrent
                  ? 'border-[#429E69] bg-[#E0F4ED]/50'
                  : isPassed
                  ? 'border-[#429E69]/40 bg-[#E0F4ED]/20'
                  : 'border-[var(--border)] bg-[var(--canvas)] opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-black text-[var(--ink)]">
                  M{step.month}
                </span>
                {isPassed ? (
                  <CheckCircle2 size={12} className="text-[#183A27]" />
                ) : isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-[#429E69] animate-pulse" />
                ) : null}
              </div>
              <span className="text-xs font-bold text-[var(--ink-muted)] truncate block mt-1">
                {step.theme}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active / Inspected Step Deep-Dive */}
      <div className="p-3.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase font-black text-[#183A27] tracking-wider flex items-center gap-1">
              <Target size={12} className="text-[var(--accent)]" /> Primary Learning Focus
            </span>
            <p className="text-xs text-[var(--ink)] font-medium leading-relaxed">
              {displayedStep.primaryFocus}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono uppercase font-black text-[#183A27] tracking-wider flex items-center gap-1">
              <Lightbulb size={12} className="text-[var(--accent)]" /> Pedagogical Takeaway
            </span>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              {displayedStep.pedagogicalObjective}
            </p>
          </div>

          <div className="space-y-1 bg-[#E0F4ED] p-2.5 rounded-lg border border-[#429E69]/30">
            <span className="text-xs font-mono uppercase font-black text-[#183A27] tracking-wider flex items-center gap-1">
              <Sparkles size={12} className="text-[var(--accent)]" /> Recommended Action
            </span>
            <p className="text-xs text-[var(--ink)] font-bold leading-relaxed">
              {displayedStep.recommendedAction}
            </p>
            <div className="pt-1 flex items-center gap-1 text-xs font-mono text-[#183A27] font-semibold">
              <span>Target KPI:</span>
              <span className="underline">{displayedStep.kpiToWatch}</span>
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="pt-3 border-t border-[var(--border)] space-y-2 animate-in fade-in duration-200">
            <span className="text-xs font-mono font-bold uppercase text-[var(--ink-muted)]">
              Full 8-Month Skill Progression Path
            </span>
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {TEAM_MANAGEMENT_CURRICULUM.map(step => (
                <div 
                  key={step.month}
                  onClick={() => setInspectedMonth(step.month)}
                  className={`p-2 rounded-lg border flex items-center justify-between text-xs cursor-pointer transition-colors ${
                    step.month === inspectedMonth 
                      ? 'bg-[#E0F4ED] border-[#429E69] text-[#183A27] font-bold' 
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-muted)] hover:bg-[#E0F4ED]/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xs w-8">M{step.month}</span>
                    <span className="font-bold">{step.title}</span>
                  </div>
                  <span className="text-xs font-mono text-[var(--ink-muted)]">{step.theme}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
