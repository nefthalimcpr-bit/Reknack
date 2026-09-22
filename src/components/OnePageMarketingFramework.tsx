import React, { useState, useMemo } from 'react';
import {
  Target,
  Users,
  MessageSquare,
  Radio,
  Magnet,
  Mail,
  Flame,
  Sparkles,
  Package,
  ShieldCheck,
  DollarSign,
  RotateCcw,
  Share2,
  Sliders,
  Calculator,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Zap,
  Award,
  TrendingUp,
  HelpCircle,
  ExternalLink,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TARGET_AVATARS,
  LEAD_MAGNET_OPTIONS,
  REPEAT_TRIGGERS,
  GUARANTEE_OPTIONS,
  ZERO_COST_STRATEGIES,
  TargetAvatar,
  GuaranteeOption
} from '../data/frameworkData';
import { ACTIONS, TOOLS, TEAM_MEMBERS } from '../data';
import { GameState, CatalogItem } from '../types';

interface OnePageMarketingFrameworkProps {
  gameState: GameState;
  stats: { strategy: number; technical: number; creativity: number; persuasion: number };
  effectiveStats: { strategy: number; technical: number; creativity: number; persuasion: number };
  catalog: CatalogItem[];
  selectedActions: string[];
  setSelectedActions: React.Dispatch<React.SetStateAction<string[]>>;
  selectedTools: string[];
  setSelectedTools: React.Dispatch<React.SetStateAction<string[]>>;
  businessPrompt: string;
  onNavigateTab?: (tabName: string) => void;
}

export const OnePageMarketingFramework: React.FC<OnePageMarketingFrameworkProps> = ({
  gameState,
  stats,
  effectiveStats,
  catalog,
  selectedActions,
  setSelectedActions,
  selectedTools,
  setSelectedTools,
  businessPrompt,
  onNavigateTab
}) => {
  // --- PHASE 1: BEFORE (Attracting Prospects) ---
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>('millennials');
  const [valuePositioning, setValuePositioning] = useState<'Discount/Urgency' | 'Quality/Status' | 'Convenience/Utility'>('Convenience/Utility');
  const [customHook, setCustomHook] = useState<string>('');
  const [hookTemplateIndex, setHookTemplateIndex] = useState<number>(0);

  // --- PHASE 2: DURING (Capturing & Converting Leads) ---
  const [activeLeadMagnets, setActiveLeadMagnets] = useState<string[]>([
    'lm_downloadable',
    'lm_newsletter'
  ]);
  const [nurtureCadence, setNurtureCadence] = useState<'light' | 'balanced' | 'intensive'>('balanced');
  const [nurtureChannels, setNurtureChannels] = useState<{ email: boolean; community: boolean; organicContent: boolean }>({
    email: true,
    community: false,
    organicContent: true
  });

  // Hormozi $100M Offer State
  const activeCoreProduct = catalog.find((c) => c.isActive && c.type === 'core') || catalog[0];
  const [offerTitle, setOfferTitle] = useState<string>('The Ultimate 30-Day Growth Accelerator');
  const [offerDesc, setOfferDesc] = useState<string>(
    activeCoreProduct ? activeCoreProduct.description : 'Turnkey marketing execution system with automated attribution.'
  );
  const [offerBenefits, setOfferBenefits] = useState<string[]>([
    'Deploy fully automated lead-capture funnel in under 48 hours',
    '10x higher organic conversion rate with zero ad spend reliance',
    'Dedicated weekly strategy sprints with senior growth operators'
  ]);
  const [newBenefitInput, setNewBenefitInput] = useState<string>('');
  const [activeBonuses, setActiveBonuses] = useState<string[]>([
    'bonus_templates',
    'bonus_mastermind'
  ]);
  const [selectedGuaranteeId, setSelectedGuaranteeId] = useState<string>('guar_30day');
  const [paymentModel, setPaymentModel] = useState<'subscription' | 'one_time' | 'split'>('subscription');
  const [offerPrice, setOfferPrice] = useState<number>(activeCoreProduct ? activeCoreProduct.price : 99);

  // Hormozi Equation Sliders (1-10)
  const [dreamOutcomeScore, setDreamOutcomeScore] = useState<number>(9);
  const [perceivedLikelihoodScore, setPerceivedLikelihoodScore] = useState<number>(8);
  const [timeDelayScore, setTimeDelayScore] = useState<number>(3); // lower is better
  const [effortScore, setEffortScore] = useState<number>(3); // lower is better

  // --- PHASE 3: AFTER (Delivering & Multiplying Value) ---
  const [activeTriggers, setActiveTriggers] = useState<string[]>([
    'ret_post_purchase_drips',
    'adv_two_sided_referrals'
  ]);

  // --- CALCULATOR MODAL / DRAWER STATE ---
  const [calculatorOpen, setCalculatorOpen] = useState<boolean>(false);
  const [calcSelectedStrategyId, setCalcSelectedStrategyId] = useState<string>('calc_short_form');
  const [calcSelectedTeamId, setCalcSelectedTeamId] = useState<string>('');
  const [calcSelectedToolId, setCalcSelectedToolId] = useState<string>('');

  // Selected Avatar details
  const activeAvatar: TargetAvatar =
    TARGET_AVATARS.find((a) => a.id === selectedAvatarId) || TARGET_AVATARS[0];

  // Auto-Generated Hooks Library
  const generatedHooks = useMemo(() => {
    const prodName = activeCoreProduct?.name || 'Growth Suite';
    return [
      `How ${activeAvatar.name} can achieve ${activeAvatar.coreDesire} without ${activeAvatar.primaryPainPoint} using ${prodName}.`,
      `The definitive ${valuePositioning} solution for ${activeAvatar.generation} shoppers who demand ${activeAvatar.coreDesire}.`,
      `Stop suffering through ${activeAvatar.primaryPainPoint}. Discover the 1-click ${prodName} built exclusively for ${activeAvatar.generation}.`,
      `Why ${activeAvatar.name} are switching to ${prodName}: Zero fluff, instant ${valuePositioning.toLowerCase()} advantages.`
    ];
  }, [activeAvatar, activeCoreProduct, valuePositioning]);

  const currentHook = customHook || generatedHooks[hookTemplateIndex % generatedHooks.length];

  // --- LIVE CHANNELS AUTO-POPULATION LOGIC ---
  const channelsList = useMemo(() => {
    const hasShortFormAction = selectedActions.includes('act_short_form') || selectedActions.includes('act_studio_video');
    const hasEmailAction = selectedActions.includes('act_email_broadcast') || selectedActions.includes('act_auto_email') || selectedActions.includes('act_lifecycle');
    const hasOrganicSocialAction = selectedActions.includes('act_organic_social');
    const hasOutreachAction = selectedActions.includes('act_dm_outreach') || selectedActions.includes('act_b2b_webinar');
    const hasPaidAdsAction = selectedActions.includes('act_paid_search') || selectedActions.includes('act_paid_social_retarget') || selectedActions.includes('act_omnichannel');
    const hasSeoAction = selectedActions.includes('act_seo_blog');

    const hasVideoTeam = gameState.hiredTeam.includes('tm_vid_creator');
    const hasCopywriter = gameState.hiredTeam.includes('tm_copywriter');
    const hasGrowthEng = gameState.hiredTeam.includes('tm_growth_eng');
    const hasStrategist = gameState.hiredTeam.includes('tm_strategist');

    const hasAiCreative = selectedTools.includes('ai_creative') || gameState.unlockedTools.includes('ai_creative');
    const hasCrm = selectedTools.includes('marketing_crm') || gameState.unlockedTools.includes('marketing_crm');
    const hasSeoTool = selectedTools.includes('seo_suite') || gameState.unlockedTools.includes('seo_suite');
    const hasAdOptimizer = selectedTools.includes('ad_optimizer') || gameState.unlockedTools.includes('ad_optimizer');

    const determineStatus = (isActive: boolean, hasTool: boolean, hasTeam: boolean, statVal: number) => {
      if (!isActive) return { code: 'inactive', label: 'Dormant', color: 'gray' };
      if (hasTool && hasTeam) return { code: 'high', label: '🟢 High Output (Staff + Tool Active)', color: 'emerald' };
      if (hasTool || hasTeam || statVal >= 4) return { code: 'moderate', label: '🟡 Moderate (Partial Stack)', color: 'amber' };
      return { code: 'unoptimized', label: '🔴 Unoptimized ($0 Tool, Solo)', color: 'rose' };
    };

    return [
      {
        id: 'chan_short_form',
        name: 'Short-Form Video Hooks (TikTok / Reels)',
        costType: '$0 Base Organic',
        actionKey: 'act_short_form',
        isActive: hasShortFormAction,
        status: determineStatus(hasShortFormAction, hasAiCreative, hasVideoTeam, effectiveStats.creativity),
        toolUsed: hasAiCreative ? 'AI Creative Suite' : 'Free Native App',
        staffAssigned: hasVideoTeam ? 'Freelance Video Creator' : 'Founder (Solo)',
        effectivenessScore: hasShortFormAction ? (hasAiCreative && hasVideoTeam ? 94 : hasAiCreative || hasVideoTeam ? 65 : 38) : 0
      },
      {
        id: 'chan_email',
        name: 'Email Broadcast & Automated Drips',
        costType: '$0 Base + Automation',
        actionKey: 'act_email_broadcast',
        isActive: hasEmailAction,
        status: determineStatus(hasEmailAction, hasCrm, hasCopywriter, effectiveStats.persuasion),
        toolUsed: hasCrm ? 'Advanced Automation CRM' : 'Substack / Free Mailer',
        staffAssigned: hasCopywriter ? 'Conversion Copywriter' : 'Founder (Solo)',
        effectivenessScore: hasEmailAction ? (hasCrm && hasCopywriter ? 96 : hasCrm || hasCopywriter ? 70 : 42) : 0
      },
      {
        id: 'chan_social',
        name: 'Organic Social & Community Discussions',
        costType: '$0 Base Organic',
        actionKey: 'act_organic_social',
        isActive: hasOrganicSocialAction,
        status: determineStatus(hasOrganicSocialAction, hasAiCreative, hasCopywriter, effectiveStats.creativity),
        toolUsed: hasAiCreative ? 'AI Creative Suite' : 'Meta Business Suite',
        staffAssigned: hasCopywriter ? 'Conversion Copywriter' : 'Founder (Solo)',
        effectivenessScore: hasOrganicSocialAction ? (hasAiCreative && hasCopywriter ? 90 : 58) : 0
      },
      {
        id: 'chan_dm',
        name: '1-on-1 Direct Messaging & Cold Inbound',
        costType: '$0 Base High-Touch',
        actionKey: 'act_dm_outreach',
        isActive: hasOutreachAction,
        status: determineStatus(hasOutreachAction, hasCrm, hasStrategist, effectiveStats.persuasion),
        toolUsed: hasCrm ? 'Advanced CRM Tracking' : 'Manual Spreadsheets',
        staffAssigned: hasStrategist ? 'Marketing Strategist' : 'Founder (Solo)',
        effectivenessScore: hasOutreachAction ? (hasCrm && hasStrategist ? 92 : 62) : 0
      },
      {
        id: 'chan_paid_ads',
        name: 'Paid Performance & Retargeting Ads',
        costType: 'Paid Ad Spend',
        actionKey: 'act_paid_search',
        isActive: hasPaidAdsAction,
        status: determineStatus(hasPaidAdsAction, hasAdOptimizer, hasGrowthEng, effectiveStats.technical),
        toolUsed: hasAdOptimizer ? 'Programmatic Ad AI' : 'Manual Google/Meta Ads',
        staffAssigned: hasGrowthEng ? 'Technical Growth Engineer' : 'Founder (Solo)',
        effectivenessScore: hasPaidAdsAction ? (hasAdOptimizer && hasGrowthEng ? 98 : 68) : 0
      },
      {
        id: 'chan_seo',
        name: 'SEO Evergreen Content & Knowledge Base',
        costType: '$0 Content Base',
        actionKey: 'act_seo_blog',
        isActive: hasSeoAction,
        status: determineStatus(hasSeoAction, hasSeoTool, hasGrowthEng, effectiveStats.technical),
        toolUsed: hasSeoTool ? 'Enterprise SEO Tool' : 'Basic Webflow/WordPress',
        staffAssigned: hasGrowthEng ? 'Technical Growth Engineer' : 'Founder (Solo)',
        effectivenessScore: hasSeoAction ? (hasSeoTool && hasGrowthEng ? 95 : 60) : 0
      }
    ];
  }, [selectedActions, selectedTools, gameState.unlockedTools, gameState.hiredTeam, effectiveStats]);

  const activeChannelsCount = channelsList.filter((c) => c.isActive).length;

  // --- $0 EFFECTIVENESS SCALING CALCULATOR LOGIC ---
  const activeCalcStrategy =
    ZERO_COST_STRATEGIES.find((s) => s.id === calcSelectedStrategyId) || ZERO_COST_STRATEGIES[0];

  const calcStatValue = effectiveStats[activeCalcStrategy.primaryStat] || 1;
  const calcStatBonus = calcStatValue * 0.05; // 5% per stat level (e.g. 4 stat points = +20%)

  const selectedTeamMember = TEAM_MEMBERS.find((m) => m.id === calcSelectedTeamId);
  const calcAssigneeModifier = selectedTeamMember ? 0.35 : 0; // +35% boost when collaborator assigned

  const isCalcToolActive = calcSelectedToolId ? (selectedTools.includes(calcSelectedToolId) || gameState.unlockedTools.includes(calcSelectedToolId)) : false;
  const calcToolMultiplier = isCalcToolActive ? 1.0 : 0; // tool multiplier bonus factor (e.g. +100% -> 2.0x total)

  // Formula: Base Value * (1 + Stat Bonus) * (1 + Assignee Modifier) * (1 + Tool Multiplier)
  const calcBaseVal = activeCalcStrategy.baseValue;
  const calcTotalMultiplier = (1 + calcStatBonus) * (1 + calcAssigneeModifier) * (1 + (isCalcToolActive ? 1.0 : 0));
  const calcFinalOutput = calcBaseVal * calcTotalMultiplier;

  // --- HORMOZI VALUE EQUATION SCORE ---
  const hormoziValueScore = useMemo(() => {
    // Numerator: Dream Outcome (1-10) * Perceived Likelihood (1-10)
    // Denominator: Time Delay (1-10) * Effort & Sacrifice (1-10)
    const numerator = dreamOutcomeScore * perceivedLikelihoodScore;
    const denominator = Math.max(1, timeDelayScore * effortScore);
    const rawRatio = numerator / denominator;
    // Scale normalized to 1.0 - 10.0 scale for friendly game display
    const normalized = Math.min(10, Math.max(1, Number((rawRatio * 1.8).toFixed(1))));
    return normalized;
  }, [dreamOutcomeScore, perceivedLikelihoodScore, timeDelayScore, effortScore]);

  // Guarantee details
  const activeGuarantee: GuaranteeOption =
    GUARANTEE_OPTIONS.find((g) => g.id === selectedGuaranteeId) || GUARANTEE_OPTIONS[0];

  // --- RETENTION & REFERRAL IMPACT CALCULATIONS ---
  const repeatMetrics = useMemo(() => {
    let totalLtvBoost = 0;
    let totalCacReduction = 0;
    activeTriggers.forEach((trigId) => {
      const match = REPEAT_TRIGGERS.find((t) => t.id === trigId);
      if (match) {
        totalLtvBoost += match.ltvBoostPct;
        totalCacReduction += match.cacReductionPct;
      }
    });

    const retentionTriggersActive = activeTriggers.filter((t) => t.startsWith('ret_')).length;
    const advocacyTriggersActive = activeTriggers.filter((t) => t.startsWith('adv_')).length;

    return {
      totalLtvBoost: Math.min(65, totalLtvBoost),
      totalCacReduction: Math.min(50, totalCacReduction),
      retentionCount: retentionTriggersActive,
      advocacyCount: advocacyTriggersActive,
      organicReferralShare: Math.min(35, Math.round(totalCacReduction * 0.75))
    };
  }, [activeTriggers]);

  // --- STRATEGY COMPLETENESS SCORE (0 - 100%) ---
  const completeness = useMemo(() => {
    let beforeScore = 0;
    let duringScore = 0;
    let afterScore = 0;

    const auditChecks: Array<{ phase: string; title: string; passed: boolean; tip: string }> = [];

    // Phase 1: BEFORE (33 points)
    // 1. Target Avatar defined & attributes examined (11 pts)
    const targetCheck = selectedAvatarId !== '';
    beforeScore += targetCheck ? 11 : 0;
    auditChecks.push({
      phase: 'BEFORE',
      title: 'Target Market Avatar Selected',
      passed: targetCheck,
      tip: 'Select target generation demographics, price sensitivity, and churn rate.'
    });

    // 2. Core Hook & Value Positioning configured (11 pts)
    const hookCheck = currentHook.length > 20;
    beforeScore += hookCheck ? 11 : 0;
    auditChecks.push({
      phase: 'BEFORE',
      title: 'Core Hook & Value Positioning Defined',
      passed: hookCheck,
      tip: 'Set your strategic hook combining pain point and positioning pillar.'
    });

    // 3. At least 2 channels active (11 pts)
    const channelsCheck = activeChannelsCount >= 2;
    beforeScore += activeChannelsCount >= 2 ? 11 : activeChannelsCount === 1 ? 6 : 0;
    auditChecks.push({
      phase: 'BEFORE',
      title: 'Active Inbound/Outbound Channels (min 2)',
      passed: channelsCheck,
      tip: 'Enable at least 2 channels in the Actions tab (e.g. Video Hooks, Email, SEO).'
    });

    // Phase 2: DURING (34 points)
    // 4. Lead Capture System active (11 pts)
    const leadCaptureCheck = activeLeadMagnets.length >= 1;
    duringScore += activeLeadMagnets.length >= 2 ? 11 : activeLeadMagnets.length === 1 ? 6 : 0;
    auditChecks.push({
      phase: 'DURING',
      title: 'Lead Capture Magnets Configured',
      passed: leadCaptureCheck,
      tip: 'Enable lead magnets (e.g., Downloadable Cheat Sheet, Diagnostic Quiz, Newsletter).'
    });

    // 5. Lead Nurturing System configured (11 pts)
    const nurtureCheck = nurtureChannels.email || nurtureChannels.community || nurtureChannels.organicContent;
    duringScore += nurtureCheck ? 11 : 0;
    auditChecks.push({
      phase: 'DURING',
      title: 'Active Lead Nurturing Engine',
      passed: nurtureCheck,
      tip: 'Activate automated email sequences, community, or organic nurture streams.'
    });

    // 6. $100M Offer with Guarantee & Benefits (12 pts)
    const offerCheck = offerBenefits.length >= 2 && selectedGuaranteeId !== '';
    duringScore += offerCheck ? 12 : 6;
    auditChecks.push({
      phase: 'DURING',
      title: '$100M Grand Slam Offer & Risk Reversal',
      passed: offerCheck,
      tip: 'Stack at least 2 benefits and select a risk-reversal guarantee structure.'
    });

    // Phase 3: AFTER (33 points)
    // 7. Repeat Purchase Triggers active (17 pts)
    const repeatCheck = repeatMetrics.retentionCount >= 1;
    afterScore += repeatMetrics.retentionCount >= 2 ? 17 : repeatMetrics.retentionCount === 1 ? 9 : 0;
    auditChecks.push({
      phase: 'AFTER',
      title: 'Repeat Purchase & LTV Triggers',
      passed: repeatCheck,
      tip: 'Enable automated post-purchase milestones, replenishment, or VIP loyalty perks.'
    });

    // 8. Referral & Advocacy mechanisms active (16 pts)
    const referralCheck = repeatMetrics.advocacyCount >= 1;
    afterScore += repeatMetrics.advocacyCount >= 2 ? 16 : repeatMetrics.advocacyCount === 1 ? 8 : 0;
    auditChecks.push({
      phase: 'AFTER',
      title: 'Organic Referral & Advocacy Loop',
      passed: referralCheck,
      tip: 'Activate two-sided referral incentives, review automation, or UGC creator rewards.'
    });

    const total = beforeScore + duringScore + afterScore;

    return {
      total,
      beforeScore,
      duringScore,
      afterScore,
      auditChecks,
      missingChecks: auditChecks.filter((c) => !c.passed)
    };
  }, [selectedAvatarId, currentHook, activeChannelsCount, activeLeadMagnets, nurtureChannels, offerBenefits, selectedGuaranteeId, repeatMetrics]);

  // Toggle lead magnet
  const handleToggleLeadMagnet = (id: string) => {
    setActiveLeadMagnets((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle repeat trigger
  const handleToggleRepeatTrigger = (id: string) => {
    setActiveTriggers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Add custom benefit to offer
  const handleAddBenefit = () => {
    if (newBenefitInput.trim()) {
      setOfferBenefits((prev) => [...prev, newBenefitInput.trim()]);
      setNewBenefitInput('');
    }
  };

  const handleRemoveBenefit = (idx: number) => {
    setOfferBenefits((prev) => prev.filter((_, i) => i !== idx));
  };

  // Quick Action activator (bridges directly into selectedActions)
  const handleToggleActionFromFramework = (actionId: string) => {
    setSelectedActions((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300 pb-16 font-sans">
      {/* ========================================================================= */}
      {/* TOP STRATEGIC COCKPIT: COMPLETENESS SCORE & $0 SCALING ENGINE DRAWER BUTTON */}
      {/* ========================================================================= */}
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_10px_0_var(--border)] rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_top_right,var(--accent-soft)_0%,transparent_70%)] pointer-events-none opacity-60"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 bg-[var(--accent)] text-white text-[11px] font-mono uppercase font-bold rounded-lg tracking-wider shadow-sm flex items-center gap-1.5">
                <Layers size={13} />
                One-Page Marketing Plan
              </span>
              <span className="text-xs font-mono text-[var(--ink-muted)] flex items-center gap-1">
                Allan Dib × Alex Hormozi Engine
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight font-poppins">
              One-Page Marketing Framework
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              Synthesize your tactical moves ($0 strategies, CRM automation, team hires) into a live, self-balancing strategic flywheel across <strong className="text-[var(--ink)]">Before</strong>, <strong className="text-[var(--ink)]">During</strong>, and <strong className="text-[var(--ink)]">After</strong> phases.
            </p>
          </div>

          {/* Completeness Meter & Calculator Button */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4">
            {/* Strategy Completeness Score Widget */}
            <div className="bg-[var(--bg)] border-2 border-[var(--border)] rounded-2xl p-4 min-w-[200px] flex items-center gap-4 shadow-sm">
              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-black/10"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={
                      completeness.total >= 80
                        ? 'text-emerald-500'
                        : completeness.total >= 50
                        ? 'text-amber-500'
                        : 'text-rose-500'
                    }
                    strokeDasharray={`${completeness.total}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                  <span className="text-sm font-extrabold text-[var(--ink)] leading-none">
                    {completeness.total}%
                  </span>
                </div>
              </div>

              <div>
                <div className="text-[10px] uppercase font-mono font-bold text-[var(--ink-muted)] tracking-wider">
                  Framework Completeness
                </div>
                <div className="text-xs font-bold text-[var(--ink)] mt-0.5">
                  {completeness.total >= 90
                    ? 'Grand Slam Funnel'
                    : completeness.total >= 70
                    ? 'Balanced Growth'
                    : completeness.total >= 40
                    ? 'Funnel Leaks Detected'
                    : 'Unconfigured Funnel'}
                </div>
                <div className="flex items-center gap-2 mt-1 text-[9px] font-mono text-[var(--ink-muted)]">
                  <span>B:{completeness.beforeScore}/33</span>
                  <span>D:{completeness.duringScore}/34</span>
                  <span>A:{completeness.afterScore}/33</span>
                </div>
              </div>
            </div>

            {/* $0 Action Effectiveness Scaling Inspector Button */}
            <button
              onClick={() => setCalculatorOpen(!calculatorOpen)}
              className="px-4 py-3.5 bg-[var(--ink)] hover:bg-[#235038] text-white rounded-2xl font-poppins font-bold text-xs flex items-center gap-2 shadow-md transition-all active:scale-[0.98] border border-white/10 shrink-0"
            >
              <Calculator size={16} className="text-[var(--accent-vivid)]" />
              <span>$0 Action Scaling Engine</span>
              <span className="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-mono">
                {calculatorOpen ? 'Hide' : 'Open'}
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Critical Strategic Gaps Notification */}
        {completeness.missingChecks.length > 0 && (
          <div className="mt-6 pt-5 border-t border-[var(--border)]">
            <div className="flex items-start gap-3 bg-amber-500/10 border-2 border-amber-500/30 rounded-2xl p-4 text-amber-900">
              <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-900 font-mono">
                  {completeness.missingChecks.length} Strategy Bottlenecks Identified Before Next Simulation
                </div>
                <div className="text-xs text-amber-800 leading-relaxed">
                  {completeness.missingChecks.map((gap, i) => (
                    <span key={i} className="inline-block mr-3">
                      • <strong>{gap.title}:</strong> {gap.tip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* EXPANDABLE: $0 ACTION EFFECTIVENESS SCALING CALCULATOR & INSPECTOR */}
        {/* ===================================================================== */}
        <AnimatePresence>
          {calculatorOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 pt-6 border-t-2 border-[var(--border)]"
            >
              <div className="bg-[var(--bg)] border-2 border-[var(--border)] rounded-2xl p-5 sm:p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink)] uppercase font-poppins tracking-wider flex items-center gap-2">
                      <Zap size={16} className="text-[var(--accent)]" />
                      $0 Action Effectiveness Scaling Engine
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                      Formula: <code className="bg-white px-2 py-0.5 rounded border border-[var(--border)] font-mono text-[11px] text-[var(--ink)]">
                        Output = Base Value × (1 + Stat Bonus) × (1 + Assignee Modifier) × (1 + Tool Multiplier)
                      </code>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 bg-white rounded-lg border border-[var(--border)] text-[var(--ink-muted)]">
                    Active Stat Bonus: +0.5% per stat point
                  </span>
                </div>

                {/* Strategy Selector Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {ZERO_COST_STRATEGIES.map((strat) => {
                    const isSelected = strat.id === calcSelectedStrategyId;
                    return (
                      <button
                        key={strat.id}
                        onClick={() => setCalcSelectedStrategyId(strat.id)}
                        className={`p-3 rounded-xl text-left border-2 transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[var(--surface)] border-[var(--accent)] shadow-sm'
                            : 'bg-white/60 hover:bg-white border-transparent'
                        }`}
                      >
                        <div className="text-[10px] font-mono uppercase text-[var(--ink-muted)]">
                          {strat.primaryStat}
                        </div>
                        <div className="text-xs font-bold text-[var(--ink)] mt-1 line-clamp-2">
                          {strat.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Calculator Live Breakdown Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border-2 border-[var(--border)]">
                  {/* Factor 1: Base Value */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                      1. Base Value
                    </span>
                    <div className="text-lg font-mono font-extrabold text-[var(--ink)]">
                      {calcBaseVal.toLocaleString()} <span className="text-xs font-normal">{activeCalcStrategy.unit}</span>
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)]">
                      {activeCalcStrategy.baseMetricType}
                    </div>
                  </div>

                  {/* Factor 2: Stat Level Multiplier */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                        2. Stat Bonus
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[var(--accent)]">
                        Level {calcStatValue}
                      </span>
                    </div>
                    <div className="text-lg font-mono font-extrabold text-[var(--accent)]">
                      +{(calcStatBonus * 100).toFixed(1)}%
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)] capitalize">
                      {activeCalcStrategy.primaryStat} stat scaling
                    </div>
                  </div>

                  {/* Factor 3: Assignee Modifier */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                        3. Collaborator
                      </span>
                      <span className="text-[10px] font-mono font-bold text-blue-600">
                        {calcAssigneeModifier > 0 ? '+35% Quality' : '+0% Solo'}
                      </span>
                    </div>
                    <select
                      value={calcSelectedTeamId}
                      onChange={(e) => setCalcSelectedTeamId(e.target.value)}
                      className="w-full text-xs font-medium p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                    >
                      <option value="">Founder Solo (+0%)</option>
                      {TEAM_MEMBERS.map((tm) => (
                        <option key={tm.id} value={tm.id}>
                          {tm.name} (+35%)
                        </option>
                      ))}
                    </select>
                    <div className="text-[10px] text-[var(--ink-muted)]">
                      {calcAssigneeModifier > 0 ? 'Reduces player stress build-up by 5pts' : 'Execution by founder only'}
                    </div>
                  </div>

                  {/* Factor 4: Tool Multiplier */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                        4. Premium Tool
                      </span>
                      <span className="text-[10px] font-mono font-bold text-emerald-600">
                        {isCalcToolActive ? '2.0x Multiplier' : '1.0x Base Free'}
                      </span>
                    </div>
                    <select
                      value={calcSelectedToolId}
                      onChange={(e) => setCalcSelectedToolId(e.target.value)}
                      className="w-full text-xs font-medium p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                    >
                      <option value="">Free Tier Tool (1.0x)</option>
                      {TOOLS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} (2.0x Multiplier)
                        </option>
                      ))}
                    </select>
                    <div className="text-[10px] text-[var(--ink-muted)]">
                      {isCalcToolActive ? 'Full automation pipeline active' : 'Manual free tier workflows'}
                    </div>
                  </div>
                </div>

                {/* Final Calculated Result Banner */}
                <div className="bg-gradient-to-r from-[var(--ink)] to-[#1b432d] text-white p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                      Calculated Monthly Output
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold font-mono text-white mt-0.5">
                      {activeCalcStrategy.unit === '%' ? `${calcFinalOutput.toFixed(1)}%` : Math.round(calcFinalOutput).toLocaleString()}{' '}
                      <span className="text-xs font-normal text-emerald-200">{activeCalcStrategy.unit}</span>
                    </div>
                    <div className="text-[11px] text-emerald-100/80 mt-1">
                      {calcTotalMultiplier.toFixed(2)}x combined leverage over unoptimized baseline ({calcBaseVal} {activeCalcStrategy.unit})
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const relatedAction = ACTIONS.find((a) => a.cost === 0 && a.desc.toLowerCase().includes(activeCalcStrategy.name.toLowerCase().split(' ')[0]));
                        if (relatedAction) {
                          handleToggleActionFromFramework(relatedAction.id);
                        }
                      }}
                      className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-[var(--ink)] font-bold text-xs rounded-xl transition-all shadow-sm"
                    >
                      Activate in Strategy
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ========================================================================= */}
      {/* 3-PHASE INTERACTIVE FRAMEWORK GRID */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ======================================================================= */}
        {/* PHASE 1: BEFORE (Attracting Prospects) */}
        {/* ======================================================================= */}
        <div className="space-y-6">
          {/* Phase Header */}
          <div className="flex items-center justify-between pb-3 border-b-2 border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold text-xs flex items-center justify-center">
                1
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                  BEFORE
                </h3>
                <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                  Attracting Prospects
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700">
              {completeness.beforeScore}/33 Pts
            </span>
          </div>

          {/* BLOCK 1: TARGET MARKET */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target size={16} className="text-[var(--accent)]" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 1: Target Market
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-[var(--accent)]">
                {activeAvatar.generation}
              </span>
            </div>

            {/* Dynamic Generation Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[var(--ink-muted)]">
                Select Active Target Avatar
              </label>
              <select
                value={selectedAvatarId}
                onChange={(e) => setSelectedAvatarId(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
              >
                {TARGET_AVATARS.map((avatar) => (
                  <option key={avatar.id} value={avatar.id}>
                    {avatar.name} ({avatar.ageRange})
                  </option>
                ))}
              </select>
            </div>

            {/* Essential Attributes Card */}
            <div className="bg-[var(--bg)] rounded-xl p-3.5 border border-[var(--border)] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-muted)] font-medium">Price Sensitivity:</span>
                <span className="font-mono font-bold text-[var(--ink)]">
                  {activeAvatar.priceSensitivity}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-muted)] font-medium">Churn Probability:</span>
                <span className="font-mono font-bold text-rose-600">
                  {activeAvatar.churnProbability}% / mo
                </span>
              </div>
              <div className="space-y-1 pt-1 border-t border-[var(--border)]">
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  Preferred Content Formats:
                </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {activeAvatar.contentPreferences.map((pref, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-white border border-[var(--border)] text-[10px] text-[var(--ink)] font-medium"
                    >
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BLOCK 2: MESSAGE TO TARGET MARKET */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-[var(--accent)]" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 2: Message to Target
                </h4>
              </div>
              <button
                onClick={() => {
                  setHookTemplateIndex((prev) => prev + 1);
                  setCustomHook('');
                }}
                className="text-[10px] font-mono font-bold text-[var(--accent)] hover:underline flex items-center gap-1"
                title="Cycle through copywriting templates"
              >
                <Sparkles size={12} /> Regenerate Hook
              </button>
            </div>

            {/* Core Hook Box */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[var(--ink-muted)]">
                Core Value Hook (Pain Point + Solution)
              </label>
              <textarea
                rows={3}
                value={currentHook}
                onChange={(e) => setCustomHook(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] resize-none leading-relaxed"
                placeholder="Hook crafting..."
              />
            </div>

            {/* Value Positioning Selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-[var(--ink-muted)]">
                Value Positioning Pillar
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Discount/Urgency', 'Quality/Status', 'Convenience/Utility'] as const).map((pos) => {
                  const isSelected = valuePositioning === pos;
                  return (
                    <button
                      key={pos}
                      onClick={() => setValuePositioning(pos)}
                      className={`py-2 px-1.5 text-center rounded-xl text-[10px] font-bold border-2 transition-all ${
                        isSelected
                          ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm'
                          : 'bg-white hover:bg-[var(--bg)] border-[var(--border)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {pos.split('/')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BLOCK 3: ACTIVE CHANNELS */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio size={16} className="text-[var(--accent)]" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 3: Active Channels
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-[var(--ink-muted)]">
                {activeChannelsCount} Active
              </span>
            </div>

            <p className="text-[11px] text-[var(--ink-muted)]">
              Auto-synced from Reknack’s Actions, Tools, and Team tabs.
            </p>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {channelsList.map((channel) => (
                <div
                  key={channel.id}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    channel.isActive
                      ? 'bg-[var(--bg)] border-[var(--border)]'
                      : 'bg-white/40 border-dashed border-[var(--border)] opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-[var(--ink)]">
                        {channel.name}
                      </div>
                      <div className="text-[10px] font-mono text-[var(--ink-muted)] mt-0.5">
                        {channel.costType}
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleActionFromFramework(channel.actionKey)}
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                        channel.isActive
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {channel.isActive ? 'Active' : '+ Enable'}
                    </button>
                  </div>

                  {channel.isActive && (
                    <div className="mt-2 pt-2 border-t border-[var(--border)] space-y-1 text-[10px]">
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--ink-muted)]">Status:</span>
                        <span className="font-semibold">{channel.status.label}</span>
                      </div>
                      <div className="flex items-center justify-between text-[var(--ink-muted)]">
                        <span>Tool: {channel.toolUsed}</span>
                        <span>Assignee: {channel.staffAssigned}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {activeChannelsCount === 0 && (
              <div className="text-center p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                No active traffic channels enabled! Select actions in the Actions tab.
              </div>
            )}
          </div>
        </div>

        {/* ======================================================================= */}
        {/* PHASE 2: DURING (Capturing & Converting Leads) */}
        {/* ======================================================================= */}
        <div className="space-y-6">
          {/* Phase Header */}
          <div className="flex items-center justify-between pb-3 border-b-2 border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-mono font-bold text-xs flex items-center justify-center">
                2
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                  DURING
                </h3>
                <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                  Capture & Convert
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-blue-500/10 text-blue-700">
              {completeness.duringScore}/34 Pts
            </span>
          </div>

          {/* BLOCK 4: LEAD CAPTURE SYSTEM */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Magnet size={16} className="text-blue-600" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 4: Lead Capture System
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-blue-600">
                {activeLeadMagnets.length} Active Magnets
              </span>
            </div>

            <p className="text-[11px] text-[var(--ink-muted)]">
              Interactive checklist of $0 base cost magnets. Efficiency scales with CRM automation.
            </p>

            {/* Checkbox List of Magnets */}
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {LEAD_MAGNET_OPTIONS.map((magnet) => {
                const isChecked = activeLeadMagnets.includes(magnet.id);
                return (
                  <label
                    key={magnet.id}
                    onClick={() => handleToggleLeadMagnet(magnet.id)}
                    className={`flex items-start gap-3 p-2.5 rounded-xl border-2 transition-all cursor-pointer select-none ${
                      isChecked
                        ? 'bg-blue-50/50 border-blue-500/40'
                        : 'bg-white hover:bg-[var(--bg)] border-[var(--border)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-blue-600 focus:ring-0 cursor-pointer"
                    />
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--ink)]">
                          {magnet.title}
                        </span>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                          {magnet.tag}
                        </span>
                      </div>
                      <p className="text-[10px] text-[var(--ink-muted)] leading-normal">
                        {magnet.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Alert if 0 Lead Magnets */}
            {activeLeadMagnets.length === 0 && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>
                  <strong>Leads are dropping off!</strong> No Lead Capture mechanism configured.
                </span>
              </div>
            )}
          </div>

          {/* BLOCK 5: LEAD NURTURING SYSTEM */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame size={16} className="text-amber-500" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 5: Lead Nurturing System
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-amber-600">
                Warmth Funnel
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-[var(--ink-muted)]">
                Active Trust-Building Streams
              </label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] cursor-pointer">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <Mail size={14} className="text-blue-500" />
                    <span>Automated Email Sequences & Drips</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={nurtureChannels.email}
                    onChange={(e) => setNurtureChannels((prev) => ({ ...prev, email: e.target.checked }))}
                    className="rounded text-[var(--accent)]"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] cursor-pointer">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <Users size={14} className="text-purple-500" />
                    <span>Community Engagement & AMAs</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={nurtureChannels.community}
                    onChange={(e) => setNurtureChannels((prev) => ({ ...prev, community: e.target.checked }))}
                    className="rounded text-[var(--accent)]"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] cursor-pointer">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <Sparkles size={14} className="text-emerald-500" />
                    <span>Value-Based Organic Content Drops</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={nurtureChannels.organicContent}
                    onChange={(e) => setNurtureChannels((prev) => ({ ...prev, organicContent: e.target.checked }))}
                    className="rounded text-[var(--accent)]"
                  />
                </label>
              </div>
            </div>

            {/* Cadence Control */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--ink-muted)]">Nurture Cadence:</span>
                <span className="font-mono font-bold capitalize text-[var(--ink)]">
                  {nurtureCadence} (
                  {nurtureCadence === 'light' ? '1x/wk' : nurtureCadence === 'balanced' ? '3x/wk' : 'Daily Drip'})
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['light', 'balanced', 'intensive'] as const).map((cadence) => (
                  <button
                    key={cadence}
                    onClick={() => setNurtureCadence(cadence)}
                    className={`py-1.5 text-xs font-bold rounded-lg capitalize border ${
                      nurtureCadence === cadence
                        ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                        : 'bg-white text-[var(--ink-muted)] border-[var(--border)] hover:bg-[var(--bg)]'
                    }`}
                  >
                    {cadence}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* BLOCK 6: SALES CONVERSION ($100M OFFER ENGINE) */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package size={16} className="text-purple-600" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 6: $100M Offer Engine
                </h4>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-extrabold bg-purple-100 text-purple-800">
                Score {hormoziValueScore}/10
              </span>
            </div>

            {/* Offer Title & Description */}
            <div className="space-y-2">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  Unique Offer Title
                </label>
                <input
                  type="text"
                  value={offerTitle}
                  onChange={(e) => setOfferTitle(e.target.value)}
                  className="w-full text-xs font-bold p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                  placeholder="The Ultimate Growth Bundle"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  Core Product Description
                </label>
                <input
                  type="text"
                  value={offerDesc}
                  onChange={(e) => setOfferDesc(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                  placeholder="Product description..."
                />
              </div>
            </div>

            {/* Key Benefits Stack */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                Key Benefits Stack ({offerBenefits.length})
              </label>
              <div className="space-y-1.5">
                {offerBenefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-xs"
                  >
                    <span className="text-[var(--ink)] font-medium">✓ {benefit}</span>
                    <button
                      onClick={() => handleRemoveBenefit(idx)}
                      className="text-gray-400 hover:text-rose-500"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-1.5 mt-2">
                <input
                  type="text"
                  value={newBenefitInput}
                  onChange={(e) => setNewBenefitInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddBenefit()}
                  placeholder="Add tangible client outcome..."
                  className="flex-1 text-xs p-2 rounded-lg border border-[var(--border)] bg-white text-[var(--ink)]"
                />
                <button
                  onClick={handleAddBenefit}
                  className="px-3 py-2 bg-[var(--accent)] hover:bg-[#368556] text-white rounded-lg text-xs font-bold"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Guarantee Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)] flex items-center justify-between">
                <span>Risk Reversal Guarantee</span>
                <span className="text-emerald-600 font-bold">+{activeGuarantee.conversionImpact}% Conv</span>
              </label>
              <select
                value={selectedGuaranteeId}
                onChange={(e) => setSelectedGuaranteeId(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
              >
                {GUARANTEE_OPTIONS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price & Payment Term */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  Price ($)
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-2.5 top-2 text-xs font-mono text-[var(--ink-muted)]">$</span>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(Number(e.target.value))}
                    className="w-full text-xs font-mono font-bold pl-6 p-2 rounded-lg border border-[var(--border)] bg-[var(--bg)]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  Payment Term
                </label>
                <select
                  value={paymentModel}
                  onChange={(e) => setPaymentModel(e.target.value as any)}
                  className="w-full text-xs font-medium p-2 mt-1 rounded-lg border border-[var(--border)] bg-[var(--bg)]"
                >
                  <option value="subscription">Monthly Subscription</option>
                  <option value="one_time">One-Time Payment</option>
                  <option value="split">Split (3 Payments)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================================= */}
        {/* PHASE 3: AFTER (Delivering & Multiplying Value) */}
        {/* ======================================================================= */}
        <div className="space-y-6">
          {/* Phase Header */}
          <div className="flex items-center justify-between pb-3 border-b-2 border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-mono font-bold text-xs flex items-center justify-center">
                3
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                  AFTER
                </h3>
                <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                  Retain & Multiply
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-700">
              {completeness.afterScore}/33 Pts
            </span>
          </div>

          {/* BLOCK 7: REPEAT BUSINESS & REFERRAL ENGINE */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RotateCcw size={16} className="text-[var(--accent)]" />
                <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider">
                  Block 7: Repeat & Referral
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-600">
                $0 CAC Growth
              </span>
            </div>

            <p className="text-[11px] text-[var(--ink-muted)]">
              Focuses on $0 actions that increase Customer Lifetime Value (LTV) and lower Customer Acquisition Cost (CAC) through word-of-mouth.
            </p>

            {/* Live Metrics Header Box */}
            <div className="grid grid-cols-2 gap-3 bg-[var(--bg)] p-3.5 rounded-xl border border-[var(--border)]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  LTV Expansion
                </span>
                <div className="text-lg font-mono font-extrabold text-emerald-600">
                  +{repeatMetrics.totalLtvBoost}%
                </div>
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)]">
                  CAC Reduction
                </span>
                <div className="text-lg font-mono font-extrabold text-blue-600">
                  -{repeatMetrics.totalCacReduction}%
                </div>
              </div>
            </div>

            {/* Repeat Purchase Triggers */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-[var(--ink-muted)] flex items-center justify-between">
                <span>Repeat Purchase Triggers ($0 Retention)</span>
                <span className="text-[10px] font-mono text-[var(--accent)] font-bold">
                  {repeatMetrics.retentionCount}/3 Active
                </span>
              </label>

              <div className="space-y-2">
                {REPEAT_TRIGGERS.filter((t) => t.category === 'Retention').map((trigger) => {
                  const isChecked = activeTriggers.includes(trigger.id);
                  return (
                    <label
                      key={trigger.id}
                      onClick={() => handleToggleRepeatTrigger(trigger.id)}
                      className={`flex items-start gap-3 p-2.5 rounded-xl border-2 transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50/50 border-emerald-500/40'
                          : 'bg-white hover:bg-[var(--bg)] border-[var(--border)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-emerald-600 focus:ring-0 cursor-pointer"
                      />
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--ink)]">
                            {trigger.name}
                          </span>
                          <span className="text-[9px] font-mono font-bold text-emerald-700">
                            +{trigger.ltvBoostPct}% LTV
                          </span>
                        </div>
                        <p className="text-[10px] text-[var(--ink-muted)]">
                          {trigger.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Referral & Advocacy Strategy */}
            <div className="space-y-2 pt-2 border-t border-[var(--border)]">
              <label className="text-[11px] font-bold text-[var(--ink-muted)] flex items-center justify-between">
                <span>Referral & Advocacy ($0 Acquisition)</span>
                <span className="text-[10px] font-mono text-purple-600 font-bold">
                  {repeatMetrics.advocacyCount}/3 Active
                </span>
              </label>

              <div className="space-y-2">
                {REPEAT_TRIGGERS.filter((t) => t.category === 'Advocacy').map((trigger) => {
                  const isChecked = activeTriggers.includes(trigger.id);
                  return (
                    <label
                      key={trigger.id}
                      onClick={() => handleToggleRepeatTrigger(trigger.id)}
                      className={`flex items-start gap-3 p-2.5 rounded-xl border-2 transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-purple-50/50 border-purple-500/40'
                          : 'bg-white hover:bg-[var(--bg)] border-[var(--border)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-purple-600 focus:ring-0 cursor-pointer"
                      />
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--ink)]">
                            {trigger.name}
                          </span>
                          <span className="text-[9px] font-mono font-bold text-purple-700">
                            -{trigger.cacReductionPct}% CAC
                          </span>
                        </div>
                        <p className="text-[10px] text-[var(--ink-muted)]">
                          {trigger.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STRATEGIC SUMMARY / ACTION LINKS */}
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-[var(--ink)] uppercase font-poppins tracking-wider flex items-center gap-2">
              <Award size={15} className="text-amber-500" />
              Strategic Flywheel Status
            </h4>
            <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Your 1-Page Framework now informs all sandbox simulations: $0 actions scale with your {stats.strategy} Strategy & {stats.creativity} Creativity stats, your active CRM tool delivers automated nurture, and post-purchase loops expand client LTV by +{repeatMetrics.totalLtvBoost}%.
            </div>

            <div className="pt-2 flex flex-col gap-2">
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('Analytics & Sandbox')}
                  className="w-full py-2.5 px-3 rounded-xl bg-[var(--ink)] hover:bg-[#204933] text-white font-poppins font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <span>Test Strategy in Analytics & Sandbox</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
