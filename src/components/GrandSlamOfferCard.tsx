import React, { useState } from 'react';
import { CatalogItem, StackableBonus, PricingModel, PricingStrategy } from '../types';
import { TARGET_AVATARS, GUARANTEE_OPTIONS } from '../data/frameworkData';
import { calculateHormoziOfferScore } from '../utils/hormoziOfferCalculator';
import { 
  Sparkles, 
  Shield, 
  Gift, 
  Clock, 
  Flame, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight, 
  HelpCircle,
  CreditCard,
  DollarSign,
  Calendar,
  Search,
  Tag,
  Plus,
  X,
  Target,
  Send,
  Zap,
  Check
} from 'lucide-react';

export const PAYMENT_MODELS_DATA: {
  id: PricingModel;
  label: string;
  category: string;
  tagline: string;
  description: string;
  bestFor: string;
}[] = [
  {
    id: 'unit_service',
    label: 'Unit / Per-Service Pricing',
    category: 'Transactional',
    tagline: 'Fixed fee per individual unit sold or service performed',
    description: 'Charging a fixed fee per individual unit sold or service performed, ideal for straightforward, transactional business models.',
    bestFor: 'Physical or digital units, one-off project audits, specific deliverables'
  },
  {
    id: 'hourly_rate',
    label: 'Hourly Rate (Time-Based)',
    category: 'Time-Based',
    tagline: 'Directly linking time worked to revenue generated',
    description: 'Billing clients based on the precise amount of time spent on a task or project, directly linking time worked to revenue generated.',
    bestFor: 'Consulting, troubleshooting, custom engineering, bespoke design'
  },
  {
    id: 'project_fixed',
    label: 'Project-Based (Fixed Fee)',
    category: 'Deliverable',
    tagline: 'Flat rate for agreed deliverables with cost predictability',
    description: 'Charging a flat rate for an entire project based on agreed deliverables, providing cost predictability for the client regardless of hours worked.',
    bestFor: 'Funnel buildouts, website redesigns, launch sprint campaigns'
  },
  {
    id: 'recurring_sub',
    label: 'Recurring Subscription',
    category: 'Compounding',
    tagline: 'Regular recurring fee for continuous access',
    description: 'Charging customers a regular, recurring fee (e.g., monthly or annually) for continuous access to a product or service.',
    bestFor: 'SaaS platforms, content archives, ongoing marketing management'
  },
  {
    id: 'bundle_package',
    label: 'Bundled Packaging (Bundle)',
    category: 'Package',
    tagline: 'Multiple products combined at a discounted price',
    description: 'Combining multiple products or services together and offering the package at a lower price than buying each item individually.',
    bestFor: 'High perceived-value launch offers, software + coaching bundles'
  },
  {
    id: 'membership',
    label: 'Membership Pricing',
    category: 'Community',
    tagline: 'Exclusive perks, access, and member-only pricing',
    description: 'Providing exclusive access, perks, or discounted rates to members in exchange for an upfront or recurring fee.',
    bestFor: 'Private communities, VIP advisory circles, gated training vaults'
  },
  {
    id: 'retainer',
    label: 'Retainer Fee',
    category: 'Guaranteed Capacity',
    tagline: 'Fixed recurring fee reserving dedicated availability',
    description: 'Securing ongoing access to professional services or advice for a fixed recurring fee, reserving dedicated availability.',
    bestFor: 'Fractional CMO, ongoing paid media management, retained counsel'
  },
  {
    id: 'usage_based',
    label: 'Pay-As-You-Go (Usage-Based)',
    category: 'Metered',
    tagline: 'Charged only for volume, resources, or compute consumed',
    description: 'Charging customers only for the specific volume, consumption, or resources they actually consume.',
    bestFor: 'API credits, compute hours, automated SMS/email sending volume'
  },
  {
    id: 'performance_based',
    label: 'Pay-per-Result (Performance-Based)',
    category: 'Risk-Free',
    tagline: 'Tying payment directly to agreed outcome milestones',
    description: 'Tying payment directly to achieving specific, measurable goals or performance outcomes for the client.',
    bestFor: 'Lead generation bounties, closed deal commissions, profit sharing'
  },
  {
    id: 'two_part_tariff',
    label: 'Two-Part Tariff',
    category: 'Hybrid',
    tagline: 'Lump-sum fixed access charge + variable consumption rate',
    description: 'Combining a lump-sum fixed access charge with a variable rate based on usage or additional consumption.',
    bestFor: 'Base SaaS seat + lead credit overages, platform fee + transaction %'
  },
  {
    id: 'freemium',
    label: 'Freemium Model',
    category: 'Product-Led',
    tagline: 'Free basic features with paid premium tiers',
    description: 'Offering basic features to users for free, while charging a premium for advanced functionality or added capacity.',
    bestFor: 'Viral product-led expansion, rapid top-of-funnel customer onboarding'
  },
  {
    id: 'tiered_pricing',
    label: 'Tiered Pricing',
    category: 'Multi-Option',
    tagline: 'Multiple packages at incremental price levels',
    description: 'Providing different service or feature packages at incremental price levels to cater to diverse customer budgets and needs.',
    bestFor: 'Starter / Professional / Enterprise packages across buyer personas'
  }
];

export const CAMPAIGN_AD_OBJECTIVES: {
  id: CatalogItem['campaignAdObjective'];
  label: string;
  tagline: string;
  description: string;
}[] = [
  {
    id: 'AWARENESS',
    label: 'Brand Awareness',
    tagline: 'Maximize impressions & market reach',
    description: 'Broad top-of-funnel exposure to introduce your core brand and build familiarity.'
  },
  {
    id: 'CLICKS',
    label: 'Traffic & Clicks',
    tagline: 'Drive visitors directly to landing page',
    description: 'High-intent click-throughs to your primary landing page or educational article.'
  },
  {
    id: 'DOWNLOADS',
    label: 'Resource Downloads',
    tagline: 'Lead magnet capture & opt-ins',
    description: 'Generate email subscribers through high-value guides, templates, and calculators.'
  },
  {
    id: 'WHATSAPP_MESSAGE',
    label: 'WhatsApp / DM Consultation',
    tagline: 'Direct 1-on-1 discovery conversations',
    description: 'Conversational ad flow sending prospects straight into a chat demo or consultation.'
  },
  {
    id: 'SUBSCRIPTION',
    label: 'Recurring Subscription',
    tagline: 'Free trial starts & MRR conversions',
    description: 'Conversion optimization tailored for self-serve software signups and subscription billing.'
  },
  {
    id: 'SELL',
    label: 'Direct Sales & Checkout',
    tagline: 'Bottom-of-funnel checkout purchases',
    description: 'Direct response targeting users ready to buy the offer immediately.'
  },
  {
    id: 'REMARKETING',
    label: 'Remarketing & Retargeting',
    tagline: 'Re-engage warm visitors & cart drops',
    description: 'Retarget warm leads who visited your page but did not finish converting.'
  }
];

export const SUGGESTED_PAIN_KEYWORDS = [
  'b2b lead generation software',
  'lower customer acquisition cost',
  'cold email deliverability',
  'inbound funnel playbook',
  'automated pipeline followups',
  'remote team productivity',
  'high conversion landing page',
  'customer churn reduction',
  'organic seo authority',
  'predictable pipeline revenue'
];

interface GrandSlamOfferCardProps {
  item: CatalogItem;
  onUpdateItem: (updated: CatalogItem) => void;
  availableKeywords?: string[];
}

export const GrandSlamOfferCard: React.FC<GrandSlamOfferCardProps> = ({ 
  item, 
  onUpdateItem,
  availableKeywords = SUGGESTED_PAIN_KEYWORDS
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [newBonusName, setNewBonusName] = useState('');
  const [newBonusVal, setNewBonusVal] = useState(197);
  const [customKeywordInput, setCustomKeywordInput] = useState('');

  // Default bonuses
  const defaultBonuses: StackableBonus[] = [
    { id: 'b1', name: 'Fast-Action Sprint Blueprints', perceivedValue: 297, active: true, desc: 'Pre-built workflows to launch instantly' },
    { id: 'b2', name: '1-on-1 Onboarding Strategy Audit', perceivedValue: 497, active: false, desc: 'Private 30-min setup call with lead specialist' },
    { id: 'b3', name: 'Plug-and-Play Swipe Files & Assets', perceivedValue: 197, active: false, desc: 'Ready-to-use templates and copy swipes' }
  ];

  const bonuses = item.bonuses && item.bonuses.length > 0 ? item.bonuses : defaultBonuses;
  const currentKeywords = item.counterKeywords || [
    'b2b lead generation software',
    'lower customer acquisition cost'
  ];
  const activePricingModel = item.pricingModel || (item.price > 500 ? 'project_fixed' : 'recurring_sub');
  const activeAdObjective = item.campaignAdObjective || 'CLICKS';
  const activeFlight = item.campaignFlight || '4_week_month';

  const itemWithBonuses: CatalogItem = {
    ...item,
    bonuses,
    pricingModel: activePricingModel,
    campaignAdObjective: activeAdObjective,
    campaignFlight: activeFlight,
    counterKeywords: currentKeywords,
    guaranteeType: item.guaranteeType || 'guar_30day',
    tangibleOutcome: item.tangibleOutcome ?? (item.id === '1' ? 'Deliver client design revisions in 48 hours instead of 14 days' : 'Fully migrated team workspace in 72 hours')
  };

  const hormozi = calculateHormoziOfferScore(itemWithBonuses);

  const handleUpdate = (patch: Partial<CatalogItem>) => {
    onUpdateItem({
      ...itemWithBonuses,
      ...patch
    });
  };

  const handleToggleBonus = (bonusId: string) => {
    const updatedBonuses = bonuses.map(b => b.id === bonusId ? { ...b, active: !b.active } : b);
    handleUpdate({ bonuses: updatedBonuses });
  };

  const handleAddBonus = () => {
    if (!newBonusName.trim()) return;
    const newB: StackableBonus = {
      id: `b_custom_${Date.now()}`,
      name: newBonusName.trim(),
      perceivedValue: newBonusVal,
      active: true,
      desc: 'Custom high-perceived-value stackable asset'
    };
    handleUpdate({ bonuses: [...bonuses, newB] });
    setNewBonusName('');
    setNewBonusVal(197);
  };

  const handleAddKeyword = (kw: string) => {
    const trimmed = kw.trim();
    if (!trimmed || currentKeywords.includes(trimmed)) return;
    handleUpdate({ counterKeywords: [...currentKeywords, trimmed] });
    setCustomKeywordInput('');
  };

  const handleRemoveKeyword = (kw: string) => {
    handleUpdate({ counterKeywords: currentKeywords.filter(k => k !== kw) });
  };

  const selectedModelData = PAYMENT_MODELS_DATA.find(m => m.id === activePricingModel) || PAYMENT_MODELS_DATA[0];

  return (
    <div className="mt-4 pt-4 border-t-2 border-[var(--border)] bg-[var(--surface-muted)]/50 rounded-xl p-3 sm:p-4 transition-all space-y-4">
      {/* 1. TOP HEADER: PRICE & PAYMENT MODEL FORMAT SELECTOR */}
      <div className="bg-[var(--surface)] p-3.5 rounded-xl border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              <CreditCard size={16} />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
                Offer Payment Format & Price
              </span>
              <span className="text-xs font-black text-[var(--ink)]">
                {selectedModelData.label} (${item.price.toLocaleString()})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={activePricingModel}
              onChange={e => handleUpdate({ pricingModel: e.target.value as PricingModel })}
              className="bg-[var(--canvas)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)] py-1.5 px-3 focus:outline-none focus:border-[#429E69]"
            >
              {PAYMENT_MODELS_DATA.map(model => (
                <option key={model.id} value={model.id}>
                  {model.label} ({model.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Payment Format Description Bar */}
        <div className="p-2.5 rounded-lg bg-[#E0F4ED] border border-[#429E69]/30 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-bold text-[#183A27] block text-xs">
              {selectedModelData.tagline}
            </span>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              {selectedModelData.description}
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[#183A27] shrink-0 self-start sm:self-auto">
            Best for: {selectedModelData.bestFor}
          </span>
        </div>
      </div>

      {/* Mini Summary Bar for Hormozi Score + Expand Trigger */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[#183A27]">
            <Sparkles size={14} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                Offer Optimization
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-mono font-bold ${
                hormozi.score >= 8.5 ? 'bg-[var(--accent-soft)] text-[var(--ink)] border border-[var(--border)]' :
                hormozi.score >= 6.5 ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' :
                'bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]'
              }`}>
                Offer Score: {hormozi.score} / 10
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              {hormozi.grade} • Guarantees, value bonuses, and campaign flight settings
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs font-bold text-[var(--accent)] hover:text-[#183A27] flex items-center gap-1 transition-colors px-2.5 py-1 rounded-lg hover:bg-[var(--surface)]"
        >
          <span>{isExpanded ? 'Collapse Offer Details' : 'Configure Campaign & Value Levers'}</span>
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* EXPANDED OFFER CONFIGURATION */}
      {isExpanded && (
        <div className="space-y-4 pt-3 border-t border-[var(--border)] animate-in fade-in duration-200">
          {/* 2. CAMPAIGN SETTINGS: PROMO BUDGET, RUNTIME & AD OBJECTIVE */}
          <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)] space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
              <div className="flex items-center gap-1.5 text-xs font-black text-[var(--ink)]">
                <Target size={14} className="text-[var(--accent)]" />
                <span>Campaign Ad Objectives & Flight Runtime</span>
              </div>
              <span className="text-xs font-mono text-[var(--ink-muted)]">
                Monthly Tactic Synergy
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Campaign Ad Objective */}
              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Primary Ad Objective
                </label>
                <select
                  value={activeAdObjective}
                  onChange={e => handleUpdate({ campaignAdObjective: e.target.value as any })}
                  className="w-full bg-[var(--canvas)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
                >
                  {CAMPAIGN_AD_OBJECTIVES.map(obj => (
                    <option key={obj.id} value={obj.id}>
                      {obj.label}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-[var(--ink-muted)] block mt-1">
                  {CAMPAIGN_AD_OBJECTIVES.find(o => o.id === activeAdObjective)?.tagline}
                </span>
              </div>

              {/* Time to Run Campaign in Month */}
              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Time to Run in Month
                </label>
                <select
                  value={activeFlight}
                  onChange={e => handleUpdate({ campaignFlight: e.target.value as any })}
                  className="w-full bg-[var(--canvas)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
                >
                  <option value="1_week_blitz">1-Week Sprint Blitz (High Urgency)</option>
                  <option value="2_week_wave">2-Week Promotional Wave</option>
                  <option value="4_week_month">4-Week Full Month Flight</option>
                </select>
                <span className="text-xs text-[var(--ink-muted)] block mt-1">
                  Paces ad spend and optimizes audience frequency.
                </span>
              </div>

              {/* Promo Budget */}
              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Promo Budget / Mo ($)
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono font-bold text-[var(--ink-muted)]">$</span>
                  <input
                    type="number"
                    value={item.promoBudget || 0}
                    onChange={e => handleUpdate({ promoBudget: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[var(--canvas)] border-2 border-[var(--border)] rounded-xl text-xs font-bold font-mono text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
                    placeholder="500"
                  />
                </div>
                <span className="text-xs text-[var(--ink-muted)] block mt-1">
                  Paid media capital allocated to this offer flight.
                </span>
              </div>
            </div>
          </div>

          {/* 3. PROBLEM-SOLVING KEYWORDS (Keywords people search to solve problems) */}
          <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-[var(--border)]">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-black text-[var(--ink)]">
                  <Search size={14} className="text-emerald-600" />
                  <span>Problem-Solving Pain Keywords (Search Intent)</span>
                </div>
                <p className="text-[10px] text-[var(--ink-muted)] mt-0.5">
                  Keywords prospects are searching to solve their pains. Matched keywords elevate offer conversion and relevance.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 self-start sm:self-auto">
                {currentKeywords.length} Keywords Mapped
              </span>
            </div>

            {/* Active Tag Chips */}
            <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
              {currentKeywords.map(kw => (
                <span
                  key={kw}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] border border-[var(--border)] shadow-2xs group"
                >
                  <Tag size={10} className="text-emerald-600" />
                  <span>{kw}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveKeyword(kw)}
                    className="text-[var(--ink-muted)] hover:text-[#183A27] transition-colors ml-0.5"
                    title="Remove keyword"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>

            {/* Keyword Input & Pre-populated suggestions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex-1 flex items-center gap-2 bg-[var(--canvas)] border-2 border-[var(--border)] rounded-xl px-2 py-1">
                <input
                  type="text"
                  placeholder="Add problem-solving keyword (e.g. reduce churn, cold email deliverability)..."
                  value={customKeywordInput}
                  onChange={e => setCustomKeywordInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddKeyword(customKeywordInput);
                    }
                  }}
                  className="w-full bg-transparent text-xs text-[var(--ink)] focus:outline-none p-1"
                />
                <button
                  type="button"
                  onClick={() => handleAddKeyword(customKeywordInput)}
                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shrink-0 transition-all"
                >
                  + Add
                </button>
              </div>
            </div>

            {/* Suggested Buyer Persona Pains from Segmentation */}
            <div className="pt-2 border-t border-[var(--border)]">
              <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1.5">
                Suggested Search Pains from Buyer Persona Segmentation:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {availableKeywords
                  .filter(k => !currentKeywords.includes(k))
                  .slice(0, 6)
                  .map(sugg => (
                    <button
                      key={sugg}
                      type="button"
                      onClick={() => handleAddKeyword(sugg)}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-[var(--canvas)] hover:bg-emerald-500/10 text-[var(--ink-muted)] hover:text-emerald-700 border border-[var(--border)] hover:border-emerald-500/30 transition-all flex items-center gap-1"
                    >
                      <Plus size={10} />
                      <span>{sugg}</span>
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* 4. TARGET AVATAR & TANGIBLE DREAM OUTCOME */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Assigned Target Generation / ICP
              </label>
              <select
                value={itemWithBonuses.targetAvatarId || 'millennials'}
                onChange={e => handleUpdate({ targetAvatarId: e.target.value })}
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
              >
                {TARGET_AVATARS.map(avatar => (
                  <option key={avatar.id} value={avatar.id}>
                    {avatar.name} ({avatar.generation})
                  </option>
                ))}
              </select>
              <span className="text-xs text-[var(--ink-muted)] block mt-1">
                Ties this product to specific messaging and channels in the Lead Engine Plan.
              </span>
            </div>

            <div>
              <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Tangible Dream Transformation Outcome
              </label>
              <input
                type="text"
                value={itemWithBonuses.tangibleOutcome || ''}
                onChange={e => handleUpdate({ tangibleOutcome: e.target.value })}
                placeholder="e.g. Cut review cycles from 14 days to 48 hours..."
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
              />
              <span className="text-xs text-[var(--ink-muted)] block mt-1">
                Concrete promised results automatically elevate the Dream Outcome score.
              </span>
            </div>
          </div>

          {/* 5. RISK-REVERSAL GUARANTEES */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider flex items-center gap-1.5">
              <Shield size={12} className="text-[var(--accent)]" />
              <span>Risk-Reversal Guarantee (Calculates Perceived Likelihood)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div 
                onClick={() => handleUpdate({ guaranteeType: 'none' })}
                className={`p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                  (itemWithBonuses.guaranteeType || 'none') === 'none'
                    ? 'border-[#429E69]/40 bg-[#E0F4ED]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink-muted)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--ink)]">No Guarantee</span>
                  <span className="text-xs font-mono text-[#2D6A4F]">Likelihood: Low (4/10)</span>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-1">Prospect carries all risk. Lower conversion rate.</p>
              </div>

              {GUARANTEE_OPTIONS.map(g => {
                const isSelected = itemWithBonuses.guaranteeType === g.id;
                return (
                  <div
                    key={g.id}
                    onClick={() => handleUpdate({ guaranteeType: g.id as any })}
                    className={`p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#429E69] bg-[#E0F4ED]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink-muted)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--ink)]">{g.name}</span>
                      <span className="text-xs font-mono text-[#183A27]">+{g.conversionImpact}% Conv</span>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">{g.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6. STACKABLE VALUE BONUSES */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider flex items-center gap-1.5">
                <Gift size={12} className="text-[var(--accent)]" />
                <span>Stackable Value Bonuses (Breaks Down Effort & Time Delay)</span>
              </label>
              <span className="text-xs font-mono font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded-md border border-[#429E69]/30">
                Active Bonus Value: ${hormozi.totalBonusValue.toLocaleString()}
              </span>
            </div>

            <div className="space-y-1.5">
              {bonuses.map(bonus => (
                <div
                  key={bonus.id}
                  onClick={() => handleToggleBonus(bonus.id)}
                  className={`flex items-center justify-between p-2 rounded-xl border-2 cursor-pointer transition-all ${
                    bonus.active
                      ? 'bg-[#E0F4ED] border-[#429E69]/40 text-[var(--ink)]'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={bonus.active}
                      onChange={() => {}} // handled by parent div
                      className="rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold block">{bonus.name}</span>
                      <span className="text-xs text-[var(--ink-muted)]">{bonus.desc}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#183A27] shrink-0">
                    ${bonus.perceivedValue} Val
                  </span>
                </div>
              ))}
            </div>

            {/* Quick add custom bonus */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                placeholder="Add custom bonus (e.g. Masterclass, Swipe files)..."
                value={newBonusName}
                onChange={e => setNewBonusName(e.target.value)}
                className="flex-1 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs p-1.5 focus:outline-none focus:border-[#429E69]"
              />
              <div className="flex items-center gap-1">
                <span className="text-xs font-mono text-[var(--ink-muted)]">$</span>
                <input
                  type="number"
                  value={newBonusVal}
                  onChange={e => setNewBonusVal(parseInt(e.target.value) || 0)}
                  className="w-16 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs p-1.5 text-right font-mono"
                />
              </div>
              <button
                type="button"
                onClick={handleAddBonus}
                className="px-3 py-1.5 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded-xl text-xs font-bold shrink-0 shadow-xs"
              >
                + Add
              </button>
            </div>
          </div>

          {/* 7. HORMOZI VALUE EQUATION DIAGNOSTICS */}
          <div className="p-3 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 border-b border-[var(--border)] gap-2">
              <div>
                <h5 className="text-xs font-extrabold text-[var(--ink)] font-poppins flex items-center gap-1.5">
                  <span>Hormozi Value Equation Diagnostics</span>
                  <span className="text-xs text-[var(--ink-muted)] font-normal font-sans">(Calculated Automatically)</span>
                </h5>
                <p className="text-xs text-[var(--ink-muted)]">
                  Value = (Dream Outcome × Likelihood) ÷ (Time Delay × Effort)
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black font-mono text-[var(--accent)]">
                  {hormozi.score} / 10
                </span>
                <span className="text-xs text-[var(--ink-muted)] block">Grand Slam Rating</span>
              </div>
            </div>

            {/* 4 Pillars Gauge */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-xs font-bold uppercase text-[var(--ink-muted)] block">Dream Outcome</span>
                <span className="text-base font-black font-mono text-[var(--accent)]">{hormozi.dreamOutcome}/10</span>
                <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Higher is better</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-xs font-bold uppercase text-[var(--ink-muted)] block">Perceived Likelihood</span>
                <span className="text-base font-black font-mono text-[#183A27]">{hormozi.perceivedLikelihood}/10</span>
                <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Risk-reversal backed</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-xs font-bold uppercase text-[var(--ink-muted)] block">Time Delay</span>
                <span className="text-base font-black font-mono text-[#2D6A4F]">{hormozi.timeDelay}/10</span>
                <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Lower is better</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-xs font-bold uppercase text-[var(--ink-muted)] block">Effort & Sacrifice</span>
                <span className="text-base font-black font-mono text-[#183A27]">{hormozi.effortSacrifice}/10</span>
                <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Lower is better</span>
              </div>
            </div>

            {/* Diagnostic advice */}
            {hormozi.feedback.length > 0 && (
              <div className="mt-3 p-2 bg-[#E0F4ED] border border-[#429E69]/30 rounded-xl space-y-1">
                <span className="text-xs font-bold text-[#183A27] flex items-center gap-1">
                  <AlertTriangle size={11} className="text-[var(--accent)]" />
                  <span>Strategic Optimization Levers:</span>
                </span>
                {hormozi.feedback.map((f, i) => (
                  <p key={i} className="text-xs text-[#183A27] pl-3.5 relative before:content-['•'] before:absolute before:left-1">
                    {f}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
