import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Zap,
  ExternalLink
} from 'lucide-react';
import {
  ROLE_SPECIALIZATIONS,
  RoleSpecializationId
} from '../data/learningPathsData';

interface MarketingConceptBannerProps {
  role: RoleSpecializationId;
  tab: 'Offers' | 'Campaign' | 'Tactics' | 'Target Market' | 'Business' | 'Analytics';
  onOpenCurriculum: () => void;
}

export const MarketingConceptBanner: React.FC<MarketingConceptBannerProps> = ({
  role,
  tab,
  onOpenCurriculum
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const roleConfig = ROLE_SPECIALIZATIONS[role];

  const getTabConcept = () => {
    switch (tab) {
      case 'Offers':
        return {
          title: 'Pricing Elasticity & Margin Protection',
          formula: 'Gross Margin % = ((Rev - Direct Costs) / Rev) * 100',
          summary: 'Price adjustments trigger avatar conversion elasticity. Maintain gross margins ≥ 65% to fund reinvestment.',
          lesson: 'High-ticket offers ($250+) require Card 6 Risk-Reversal Guarantees or customer hesitation will collapse conversion rates. Avoid recurring promotional sales; repeated discounts permanently decay customer willingness-to-pay.'
        };

      case 'Campaign':
        return {
          title: 'Strategy-Tactic Alignment & Orphan Tactic Elimination',
          formula: 'Blended CAC = Total Ad + Tactic Spend / Customers Acquired',
          summary: 'Eliminate unaligned tactics to prevent 0% strategic impact. Match channels with avatar density.',
          lesson: 'Every funded dollar in Tactics must directly support an active campaign channel. Spending on unaligned channels burns capital without generating pipeline lift.'
        };

      case 'Tactics':
        return {
          title: 'Sprint vs. Compound Assets & Diminishing Marginal Returns',
          formula: 'Marginal Return = Incremental Leads / Incremental Spend',
          summary: 'Balance short-term direct-response ad sprints with evergreen compounding assets (SEO, content, referral loops).',
          lesson: 'Pumping over $1,200/mo into any single tactic hits diminishing returns. Distribute budget across complementary channels rather than overloading a single saturated stream.'
        };

      case 'Target Market':
        return {
          title: 'Persona Pain Point Resonance & Demographic Channel Density',
          formula: 'Cohesion Multiplier = Avatar Channel Affinity * Copy Resonance',
          summary: 'Align copywriting frameworks (PAS, BAB, StoryBrand) directly with target avatar pain points.',
          lesson: 'Generations exhibit opposing channel preferences (e.g. Gen-Z resists cold email but engages with short video; B2B leaders ignore social ads but engage with whitepapers and referral introductions).'
        };

      case 'Analytics':
      case 'Business':
      default:
        return {
          title: 'Full-Funnel Unit Economics & Causal Variance Diagnostics',
          formula: 'LTV:CAC = (Customer Lifetime Value) / (Blended CAC)',
          summary: 'Diagnose "Why It Moved" by isolating volume, pricing power, customer retention, and ad fatigue.',
          lesson: 'Healthy scaling requires an LTV:CAC ratio above 3.5x with payback period under 45 days. If CAC rises, investigate middle-of-funnel nurture before slashing ad budgets.'
        };
    }
  };

  const concept = getTabConcept();

  return (
    <div className="p-3.5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_3px_0_var(--border)] transition-all">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5 font-bold">
            <BookOpen size={14} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold text-[var(--accent)]">
                {roleConfig.shortTitle} Focus:
              </span>
              <h4 className="text-xs font-black font-poppins text-[var(--ink)]">
                {concept.title}
              </h4>
            </div>
            <p className="text-[11px] text-[var(--ink-muted)] mt-0.5 leading-snug">
              {concept.summary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-2.5 py-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-muted)] text-[var(--ink)] text-[11px] font-bold transition-all flex items-center gap-1 shadow-2xs"
          >
            <span>{isExpanded ? 'Hide' : 'Learn Principle'}</span>
            {isExpanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
          </button>

          <button
            type="button"
            onClick={onOpenCurriculum}
            className="px-2.5 py-1 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[11px] font-bold transition-all shadow-xs flex items-center gap-1"
          >
            <span>Curriculum</span>
            <ExternalLink size={10} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="pt-2.5 mt-2.5 border-t border-[var(--border)] text-xs space-y-2 animate-in fade-in duration-150">
          {concept.formula && (
            <div className="p-2 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 font-mono text-xs text-[#183A27] font-bold">
              Formula: {concept.formula}
            </div>
          )}
          <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1">
              <Zap size={11} /> Strategic Application:
            </span>
            <p className="text-[var(--ink)] text-xs leading-relaxed">
              {concept.lesson}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
