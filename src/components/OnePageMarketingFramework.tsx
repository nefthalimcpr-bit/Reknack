import React, { useState, useMemo, useEffect } from 'react';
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
  ArrowLeft,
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
  HeartHandshake,
  Shield,
  AlertTriangle,
  FileText,
  Check,
  Video,
  Mic,
  BookOpen,
  FileSpreadsheet,
  Wrench,
  Gift,
  PhoneCall,
  Headphones,
  Monitor,
  FileCheck,
  Calendar,
  Percent,
  Briefcase,
  Workflow,
  Cpu,
  Gauge,
  Clock,
  UserCheck,
  RefreshCw
} from 'lucide-react';
import {
  TARGET_AVATARS,
  LEAD_MAGNET_OPTIONS,
  REPEAT_TRIGGERS,
  GUARANTEE_OPTIONS,
  ZERO_COST_STRATEGIES,
  SUBSEGMENT_PAIN_POINTS,
  VALUE_CONTENT_FORMATS,
  CONVERSION_TACTICS,
  CUSTOMER_EXPERIENCE_OPTIONS,
  REPEAT_TACTICS,
  REFERRAL_TACTICS,
  MARKETING_AUTOMATION_WORKFLOWS,
  TEAM_DELEGATION_ROLES,
  SCALE_GROWTH_LEVERS,
  TargetAvatar,
  GuaranteeOption,
  SubsegmentPainPoint,
  ValueContentFormat,
  ConversionTacticOption,
  CustomerExperienceOption,
  RepeatTacticOption,
  ReferralTacticOption,
  MarketingAutomationWorkflow,
  TeamDelegationRole,
  ScaleGrowthLever
} from '../data/frameworkData';
import { ACTIONS, TOOLS, TEAM_MEMBERS } from '../data';
import { GameState, CatalogItem } from '../types';
import { calculateHormoziOfferScore } from '../utils/hormoziOfferCalculator';

interface OnePageMarketingFrameworkProps {
  gameState: GameState;
  stats: { strategy: number; technical: number; creativity: number; persuasion: number };
  effectiveStats: { strategy: number; technical: number; creativity: number; persuasion: number };
  catalog: CatalogItem[];
  setCatalog?: React.Dispatch<React.SetStateAction<CatalogItem[]>>;
  selectedSegments?: string[];
  setSelectedSegments?: React.Dispatch<React.SetStateAction<string[]>>;
  targetOfferAssignments?: Record<string, string>;
  setTargetOfferAssignments?: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  selectedActions: string[];
  setSelectedActions: React.Dispatch<React.SetStateAction<string[]>>;
  selectedTools: string[];
  setSelectedTools: React.Dispatch<React.SetStateAction<string[]>>;
  businessPrompt: string;
  onNavigateTab?: (tabName: string) => void;
  campaignContext?: CampaignContextData;
  forceFullCanvas?: boolean;
  initialPhase?: 'before' | 'during' | 'after' | 'scale' | 'all';
  onPhase2Update?: (data: {
    activeLeadMagnets: string[];
    activePainPointIds: string[];
    activeValueFormats: string[];
    contentTopics: Record<string, string>;
    prioritySupportActive: boolean;
    activeConversionTactics: string[];
    activeGuaranteeId: string;
    nurtureResonanceScore: number;
    totalConversionBoostPct: number;
  }) => void;
  onPhase3Update?: (data: {
    activeExperienceTactics: string[];
    activeRepeatTactics: string[];
    activeReferralTactics: string[];
    activeTriggers: string[];
    totalLtvBoostPct: number;
    totalCacReductionPct: number;
    churnReductionPct: number;
    monthlyOverhead: number;
    marginErosionPct: number;
    hasFatigueWarning: boolean;
  }) => void;
  onPhase4Update?: (data: {
    activeWorkflows: string[];
    delegatedRoles: string[];
    activeGrowthLevers: string[];
    reclaimedHours: number;
    executionVelocityMultiplier: number;
    ltvCacRatio: number;
    paybackDays: number;
    monthlyOverhead: number;
    grossMarginBoostPct: number;
  }) => void;
}

export interface CampaignContextData {
  campaignId: string;
  campaignName: string;
  campaignObjective: string;
  targetSegmentId?: string;
  offerId?: string;
  budget?: number;
  onBackToTable?: () => void;
}

export interface MarketingChannel {
  id: string;
  name: string;
  category: 'Organic Social' | 'Search & SEO' | 'Direct & Email' | 'Community & B2B' | 'Paid Media';
  tag: string;
  costProfile: 'Free / Sweat Equity' | 'Low Recurring' | 'Paid Ad Spend';
  description: string;
  affinityTags: string[];
}

export const MARKETING_CHANNELS: MarketingChannel[] = [
  {
    id: 'tiktok_reels',
    name: 'TikTok & Short-Form Video',
    category: 'Organic Social',
    tag: 'Viral Reach',
    costProfile: 'Free / Sweat Equity',
    description: 'High-frequency 15-60s hooks demonstrating immediate problem resolution and fast visual before/after.',
    affinityTags: ['TikTok', 'Reels', 'UGC', 'Video', 'Meme', 'Fast Audio Trends']
  },
  {
    id: 'curated_newsletter',
    name: 'Curated Email Newsletter',
    category: 'Direct & Email',
    tag: 'High Retention',
    costProfile: 'Low Recurring',
    description: 'Weekly educational breakdowns, case study teardowns, and actionable checklists sent directly to inboxes.',
    affinityTags: ['Email', 'Newsletter', 'Newsletters', 'Straightforward Email Offers']
  },
  {
    id: 'seo_search',
    name: 'SEO & In-Depth Guides',
    category: 'Search & SEO',
    tag: 'Evergreen Intent',
    costProfile: 'Free / Sweat Equity',
    description: 'Targeted long-tail comparison guides capturing prospects actively searching for solutions and reviews.',
    affinityTags: ['Search', 'SEO', 'Blogs', 'Comparison', 'Reviews', 'Search Reviews']
  },
  {
    id: 'linkedin_b2b',
    name: 'LinkedIn Thought Leadership',
    category: 'Community & B2B',
    tag: 'Enterprise Trust',
    costProfile: 'Free / Sweat Equity',
    description: 'Executive problem teardowns, industry benchmarks, and workflow transformation case studies.',
    affinityTags: ['LinkedIn', 'B2B', 'Whitepapers', 'Executive', 'Thought Leadership']
  },
  {
    id: 'podcasts_audio',
    name: 'Podcasts & Guest Interviews',
    category: 'Organic Social',
    tag: 'Deep Authority',
    costProfile: 'Free / Sweat Equity',
    description: 'Long-form founder interviews and sponsored problem teardowns establishing deep domain trust.',
    affinityTags: ['Podcasts', 'Audio', 'Interviews', 'Short Educational Demos']
  },
  {
    id: 'community_discord',
    name: 'Community Hub (Discord / Slack)',
    category: 'Community & B2B',
    tag: 'High Loyalty',
    costProfile: 'Low Recurring',
    description: 'Peer-to-peer workspace where users share tips, ask questions, and exchange best practices.',
    affinityTags: ['Discord', 'Communities', 'Community', 'Slack']
  },
  {
    id: 'cold_inbound_dm',
    name: 'Targeted 1-on-1 DM Outreach',
    category: 'Community & B2B',
    tag: 'High Conversion',
    costProfile: 'Free / Sweat Equity',
    description: 'Direct personalized outreach to high-value ICP decision makers addressing active operational bottlenecks.',
    affinityTags: ['Cold', 'Outreach', 'DM', 'LinkedIn', 'Inbound']
  },
  {
    id: 'webinars_demos',
    name: 'Executive Live Demos & Webinars',
    category: 'Community & B2B',
    tag: 'Group Closing',
    costProfile: 'Low Recurring',
    description: 'Interactive workshops walking through enterprise workflows, security compliance, and team ROI.',
    affinityTags: ['Webinars', 'Demos', 'Case Studies', 'Security Audits']
  },
  {
    id: 'direct_mail_phone',
    name: 'Direct Phone & Concierge Support',
    category: 'Direct & Email',
    tag: 'Maximum Trust',
    costProfile: 'Low Recurring',
    description: 'High-touch 1-on-1 human phone line, printed collateral, and guided onboarding setup.',
    affinityTags: ['Phone', 'Human Support', 'Direct Email Summaries', 'Clear Desktop Portals', 'Official Endorsements']
  },
  {
    id: 'paid_social_ads',
    name: 'Paid Social Ads (Meta & TikTok)',
    category: 'Paid Media',
    tag: 'Fast Scaling',
    costProfile: 'Paid Ad Spend',
    description: 'Direct-response conversion campaigns with dynamic product retargeting and creative testing.',
    affinityTags: ['Social Shoppers', 'Urgency', 'Ads', 'TikTok / Reels UGC']
  },
  {
    id: 'google_search_ads',
    name: 'Google Intent Search Ads (PPC)',
    category: 'Paid Media',
    tag: 'Commercial Intent',
    costProfile: 'Paid Ad Spend',
    description: 'Bidding on high-commercial intent keywords from buyers searching for immediate alternatives.',
    affinityTags: ['Search', 'Reviews', 'Pragmatic', 'Search Reviews']
  },
  {
    id: 'referral_advocacy',
    name: 'Viral Peer Referral Loops',
    category: 'Organic Social',
    tag: 'Organic Multiplier',
    costProfile: 'Free / Sweat Equity',
    description: 'Built-in product triggers rewarding existing happy users for onboarding their peers and colleagues.',
    affinityTags: ['Peer Validation', 'Referral', 'Authentic', 'Validation', 'Honest Reviews']
  }
];

export interface AvatarConfig {
  assignedProductId: string;
  customHook: string;
  messageFramework: 'Problem-Agitation-Solution' | 'Before-After-Bridge' | 'Direct Outcome & Speed' | 'Authority & Risk-Reversal';
  corePromise: string;
  activeChannels: string[];
}

export const OnePageMarketingFramework: React.FC<OnePageMarketingFrameworkProps> = ({
  gameState,
  stats,
  effectiveStats,
  catalog,
  setCatalog,
  selectedSegments,
  setSelectedSegments,
  targetOfferAssignments,
  setTargetOfferAssignments,
  selectedActions,
  setSelectedActions,
  selectedTools,
  setSelectedTools,
  businessPrompt,
  onNavigateTab,
  campaignContext,
  forceFullCanvas = false,
  initialPhase,
  onPhase2Update,
  onPhase3Update,
  onPhase4Update
}) => {
  // --- ACTIVE PHASE VIEW TOGGLE ('before' | 'during' | 'after' | 'scale' | 'all') ---
  // Default to initialPhase if provided, otherwise 'all'
  const [activePhase, setActivePhase] = useState<'before' | 'during' | 'after' | 'scale' | 'all'>(
    initialPhase || 'all'
  );

  useEffect(() => {
    if (initialPhase) {
      setActivePhase(initialPhase);
    }
  }, [initialPhase]);

  // --- PHASE 1: MULTI-AVATAR TARGETING & INDEPENDENT MESSAGING ---
  // Allow targeting multiple generations/avatars independently.
  // Starts lean with active selectedSegments or single avatar to give the player room to experiment!
  const initialAvatarIds = useMemo(() => {
    return selectedSegments && selectedSegments.length > 0 ? [selectedSegments[0]] : ['millennials'];
  }, []);
  const [selectedAvatarIds, setSelectedAvatarIds] = useState<string[]>(initialAvatarIds);
  
  // Independent configuration per avatar.
  // Channels start empty/lean so player can build their custom channel mix from scratch!
  const [avatarConfigs, setAvatarConfigs] = useState<Record<string, AvatarConfig>>({
    gen_z: {
      assignedProductId: targetOfferAssignments?.['gen_z'] || catalog[0]?.id || '1',
      customHook: 'Stop wasting hours in bloated software. Create viral assets in 3 clicks.',
      messageFramework: 'Direct Outcome & Speed',
      corePromise: 'Generate viral content in under 60 seconds with zero design background.',
      activeChannels: []
    },
    millennials: {
      assignedProductId: targetOfferAssignments?.['millennials'] || catalog[0]?.id || '1',
      customHook: 'The collaborative workspace that cuts remote sprint cycle times in half.',
      messageFramework: 'Problem-Agitation-Solution',
      corePromise: 'Reclaim 10+ hours every week by consolidating team sprint workflows.',
      activeChannels: []
    },
    gen_x: {
      assignedProductId: targetOfferAssignments?.['gen_x'] || catalog[0]?.id || '1',
      customHook: 'Reliable, battle-tested workflows built for durability and proven ROI.',
      messageFramework: 'Authority & Risk-Reversal',
      corePromise: 'Zero-downtime reliability with guaranteed ROI and responsive human support.',
      activeChannels: []
    },
    boomers: {
      assignedProductId: targetOfferAssignments?.['boomers'] || catalog[2]?.id || catalog[0]?.id || '1',
      customHook: 'Simple, transparent collaboration with dedicated 1-on-1 human onboarding.',
      messageFramework: 'Authority & Risk-Reversal',
      corePromise: 'Clear setup with a real person walking you through step-by-step.',
      activeChannels: []
    },
    b2b: {
      assignedProductId: targetOfferAssignments?.['b2b'] || catalog[1]?.id || catalog[0]?.id || '2',
      customHook: 'SOC-2 compliant collaboration infrastructure slashing sprint turnaround by 40%.',
      messageFramework: 'Before-After-Bridge',
      corePromise: 'Enterprise security, SSO integration, and 99.9% uptime SLA guarantee.',
      activeChannels: []
    }
  });

  const [activeAvatarTab, setActiveAvatarTab] = useState<string>(
    selectedSegments && selectedSegments.length > 0 ? selectedSegments[0] : 'millennials'
  );
  const [channelCategoryFilter, setChannelCategoryFilter] = useState<string>('All');
  const [valuePositioning, setValuePositioning] = useState<'Discount/Urgency' | 'Quality/Status' | 'Convenience/Utility'>('Convenience/Utility');
  const [expandedChannelIds, setExpandedChannelIds] = useState<string[]>([]);
  const toggleExpandChannel = (id: string) => {
    setExpandedChannelIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const [expandedCardIds, setExpandedCardIds] = useState<string[]>([]);
  const toggleExpandCard = (id: string) => {
    setExpandedCardIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  // --- PHASE 2: DURING (Lead Capture, Nurturing & Closing Tactics) ---
  // Loaded from localStorage when available, otherwise starts lean for user configuration!
  const [activeLeadMagnets, setActiveLeadMagnets] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_magnets');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activePainPointIds, setActivePainPointIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_pain_points');
      return saved ? JSON.parse(saved) : ['pp_mil_1'];
    } catch {
      return ['pp_mil_1'];
    }
  });
  const [activeValueFormats, setActiveValueFormats] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_value_formats');
      return saved ? JSON.parse(saved) : ['short_video'];
    } catch {
      return ['short_video'];
    }
  });
  const [contentTopics, setContentTopics] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_topics');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [prioritySupportActive, setPrioritySupportActive] = useState<boolean>(() => {
    try {
      return localStorage.getItem('lead_engine_phase2_priority_support') === 'true';
    } catch {
      return false;
    }
  });
  const [activeConversionTactics, setActiveConversionTactics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_conversion_tactics');
      return saved ? JSON.parse(saved) : ['ct_free_trial'];
    } catch {
      return ['ct_free_trial'];
    }
  });
  const [activeGuaranteeId, setActiveGuaranteeId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase2_guarantee');
      return saved || 'guar_30day';
    } catch {
      return 'guar_30day';
    }
  });

  // --- PHASE 3: AFTER (Deliver & Profit: Customer Experience, Repeat Business & Referral Engine) ---
  const [activeExperienceTactics, setActiveExperienceTactics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase3_experience');
      return saved ? JSON.parse(saved) : ['cx_tribal_onboarding'];
    } catch {
      return ['cx_tribal_onboarding'];
    }
  });

  const [activeRepeatTactics, setActiveRepeatTactics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase3_repeat');
      return saved ? JSON.parse(saved) : ['rb_cross_sell'];
    } catch {
      return ['rb_cross_sell'];
    }
  });

  const [activeReferralTactics, setActiveReferralTactics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase3_referrals');
      return saved ? JSON.parse(saved) : ['ref_affiliate_marketing'];
    } catch {
      return ['ref_affiliate_marketing'];
    }
  });

  const [activeTriggers, setActiveTriggers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase3_triggers');
      return saved ? JSON.parse(saved) : ['ret_post_purchase_drips', 'adv_two_sided_referrals'];
    } catch {
      return ['ret_post_purchase_drips', 'adv_two_sided_referrals'];
    }
  });

  // --- PHASE 4: SCALE & AUTOMATION (The Machine, Delegated Leadership & Unit Economics Flywheel) ---
  const [activeWorkflows, setActiveWorkflows] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase4_workflows');
      return saved ? JSON.parse(saved) : ['wf_instant_routing', 'wf_dynamic_retargeting'];
    } catch {
      return ['wf_instant_routing', 'wf_dynamic_retargeting'];
    }
  });

  const [delegatedRoles, setDelegatedRoles] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase4_delegation');
      return saved ? JSON.parse(saved) : ['del_strategist'];
    } catch {
      return ['del_strategist'];
    }
  });

  const [activeGrowthLevers, setActiveGrowthLevers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_phase4_levers');
      return saved ? JSON.parse(saved) : ['lev_annual_prepaid', 'lev_usage_expansion'];
    } catch {
      return ['lev_annual_prepaid', 'lev_usage_expansion'];
    }
  });

  const [activeWorkflowCategoryFilter, setActiveWorkflowCategoryFilter] = useState<string>('All');
  const [touchedPainsHistory, setTouchedPainsHistory] = useState<string[]>([]);

  // Two-way synchronization with selectedSegments from parent (enforcing solo target focus)
  useEffect(() => {
    if (selectedSegments && selectedSegments.length > 0) {
      const single = [selectedSegments[0]];
      setSelectedAvatarIds(single);
      setActiveAvatarTab(selectedSegments[0]);
    }
  }, [selectedSegments]);

  // Synchronize target segment with Growth Analytics Engine
  useEffect(() => {
    try {
      localStorage.setItem('lead_engine_target_segment', activeAvatarTab);
    } catch {
      // ignore
    }
  }, [activeAvatarTab]);

  // --- CALCULATOR MODAL / DRAWER STATE ---
  const [calculatorOpen, setCalculatorOpen] = useState<boolean>(false);
  const [calcSelectedStrategyId, setCalcSelectedStrategyId] = useState<string>('calc_short_form');
  const [calcSelectedTeamId, setCalcSelectedTeamId] = useState<string>('');
  const [calcSelectedToolId, setCalcSelectedToolId] = useState<string>('');

  // ---------------------------------------------------------------------------
  // 20-POINT STRATEGIC FOCUS SCORE & OVEREXTENSION METRICS
  // Starts lean (~5/20) so the player can mix & match levers into the 14-20 sweet spot
  // ---------------------------------------------------------------------------
  const strategicPoints = useMemo(() => {
    // Phase 1 Points (Target: ~5-7 pts)
    // 1.5 pts per targeted avatar segment
    const avatarPoints = selectedAvatarIds.length * 1.5;
    // Messages customized per segment (0.5 pt if hook is written)
    const messagePoints = selectedAvatarIds.reduce((acc, id) => {
      const conf = avatarConfigs[id];
      return acc + (conf?.customHook && conf.customHook.trim().length > 10 ? 0.5 : 0.2);
    }, 0);
    // Active channels deployed across segments (0.5 pt per channel, capped at 3.5 pts)
    const totalChannels = selectedAvatarIds.reduce((acc, id) => {
      return acc + (avatarConfigs[id]?.activeChannels?.length || 0);
    }, 0);
    const channelPoints = Math.min(3.5, totalChannels * 0.5);
    const beforeScore = avatarPoints + messagePoints + channelPoints;

    // Phase 2 Points (Target: ~5-7 pts)
    const magnetPoints = activeLeadMagnets.length * 1.0;
    const painPointsScore = activePainPointIds.length * 0.75;
    const formatScore = activeValueFormats.length * 0.75;
    const topicsWrittenCount = Object.values(contentTopics).filter(t => typeof t === 'string' && t.trim().length > 3).length;
    const topicsScore = Math.min(1.5, topicsWrittenCount * 0.5);
    const prioritySupportScore = prioritySupportActive ? 1.0 : 0;
    const conversionScore = activeConversionTactics.length * 1.0;
    const duringScore = magnetPoints + Math.min(4.0, painPointsScore + formatScore + topicsScore) + prioritySupportScore + conversionScore;

    // Phase 3 Points (Target: ~4-6 pts across Cards 7, 8, 9)
    const experienceScore = activeExperienceTactics.length * 1.0;
    const repeatScore = (activeRepeatTactics.length * 1.0) + (activeTriggers.filter(t => t.startsWith('ret_')).length * 0.5);
    const referralScore = (activeReferralTactics.length * 1.0) + (activeTriggers.filter(t => t.startsWith('adv_')).length * 0.5);
    const afterScore = experienceScore + repeatScore + referralScore;

    // Phase 4 Points (Target: ~4-8 pts across Cards 10, 11, 12 — Workflows, Leadership & Flywheel)
    const scaleWorkflowsScore = activeWorkflows.length * 1.0;
    const scaleDelegationScore = delegatedRoles.length * 1.5;
    const scaleLeversScore = activeGrowthLevers.length * 1.0;
    const scaleScore = Math.round((scaleWorkflowsScore + scaleDelegationScore + scaleLeversScore) * 10) / 10;

    const rawTotal = beforeScore + duringScore + afterScore;
    const totalScore = Math.round(rawTotal * 10) / 10;

    // Overextension Drawback Mechanics (> 20 points means doing everything at once)
    const isOverextended = totalScore > 20.0;
    const overextensionDelta = Math.max(0, totalScore - 20.0);
    const efficiencyPenaltyPct = isOverextended ? Math.min(35, Math.round(overextensionDelta * 6)) : 0;
    const operationalDragDollars = isOverextended ? Math.round(overextensionDelta * 280) : 0;

    // Sweet spot: 14 to 20 points
    const isSweetSpot = totalScore >= 14.0 && totalScore <= 20.0;
    const isNascent = totalScore < 14.0;

    return {
      beforeScore: Math.round(beforeScore * 10) / 10,
      duringScore: Math.round(duringScore * 10) / 10,
      afterScore: Math.round(afterScore * 10) / 10,
      scaleScore,
      totalScore,
      isOverextended,
      isSweetSpot,
      isNascent,
      overextensionDelta,
      efficiencyPenaltyPct,
      operationalDragDollars
    };
  }, [
    selectedAvatarIds,
    avatarConfigs,
    activeLeadMagnets,
    activePainPointIds,
    activeValueFormats,
    contentTopics,
    prioritySupportActive,
    activeConversionTactics,
    activeExperienceTactics,
    activeRepeatTactics,
    activeReferralTactics,
    activeTriggers,
    activeWorkflows,
    delegatedRoles,
    activeGrowthLevers
  ]);

  // Phase 3 Metrics & Recurring Overhead
  const phase3Metrics = useMemo(() => {
    let monthlyCost = 0;
    let marginErosionPct = 0;
    let totalLtvBoostPct = 0;
    let churnReductionPct = 0;
    let totalCacReductionPct = 0;

    // 1. Active Experience Tactics (Card 7)
    activeExperienceTactics.forEach(tId => {
      const cx = CUSTOMER_EXPERIENCE_OPTIONS.find(c => c.id === tId);
      if (cx) {
        monthlyCost += cx.monthlyCost;
        churnReductionPct += cx.churnReductionPct;
        totalLtvBoostPct += cx.retentionBoostPct * 0.5;
      }
    });

    // 2. Active Repeat Tactics (Card 8)
    activeRepeatTactics.forEach(tId => {
      const tac = REPEAT_TACTICS.find(t => t.id === tId);
      if (tac) {
        totalLtvBoostPct += tac.ltvBoostPct;
        marginErosionPct += tac.marginImpactPct;
      }
    });

    // 3. Active Referral Tactics (Card 9)
    activeReferralTactics.forEach(tId => {
      const tac = REFERRAL_TACTICS.find(t => t.id === tId);
      if (tac) {
        monthlyCost += tac.monthlyCost;
        totalCacReductionPct += tac.cacReductionPct;
      }
    });

    // 4. Lifecycle Triggers
    activeTriggers.forEach(trigId => {
      const trig = REPEAT_TRIGGERS.find(t => t.id === trigId);
      if (trig) {
        totalLtvBoostPct += trig.ltvBoostPct;
        totalCacReductionPct += trig.cacReductionPct;
      }
    });

    // Specific trigger recurring costs
    if (activeTriggers.includes('ret_vip_discounts')) {
      monthlyCost += 120;
      marginErosionPct += 6.0;
    }
    if (activeTriggers.includes('ret_replenish_reminders')) {
      monthlyCost += 50;
    }
    if (activeTriggers.includes('adv_two_sided_referrals')) {
      monthlyCost += 200;
      marginErosionPct += 3.5;
    }
    if (activeTriggers.includes('adv_ugc_incentives')) {
      monthlyCost += 350;
      marginErosionPct += 4.0;
    }

    const totalAfterMechanisms = activeExperienceTactics.length + activeRepeatTactics.length + activeReferralTactics.length + activeTriggers.length;
    const hasFatigueWarning = totalAfterMechanisms >= 6;

    const cappedChurnReduction = Math.min(65, Math.round(churnReductionPct * 10) / 10);
    const cappedLtvBoost = Math.round(totalLtvBoostPct * 10) / 10;
    const cappedCacReduction = Math.min(55, Math.round(totalCacReductionPct * 10) / 10);
    const viralKFactor = Math.min(1.2, 0.05 + (activeReferralTactics.length * 0.08) + (activeTriggers.filter(t => t.startsWith('adv_')).length * 0.12));

    return {
      monthlyCost,
      marginErosionPct: Math.round(marginErosionPct * 10) / 10,
      totalLtvBoostPct: cappedLtvBoost,
      churnReductionPct: cappedChurnReduction,
      totalCacReductionPct: cappedCacReduction,
      viralKFactor: Number(viralKFactor.toFixed(2)),
      hasFatigueWarning,
      triggerCount: totalAfterMechanisms
    };
  }, [activeExperienceTactics, activeRepeatTactics, activeReferralTactics, activeTriggers]);

  // Backwards compatibility alias for phase3Overhead
  const phase3Overhead = phase3Metrics;

  // Phase 4 Metrics & Automation Scaling (The Marketing Machine & Flywheel)
  const phase4Metrics = useMemo(() => {
    let reclaimedHours = 0;
    let monthlyCost = 0;
    let velocityBoostPct = 0;
    let workflowChurnReductionPct = 0;
    let grossMarginBoostPct = 0;
    let paybackDaysReduction = 0;
    let ltvMultiplierBoost = 0;

    // 1. Workflows (Card 10)
    activeWorkflows.forEach(wfId => {
      const wf = MARKETING_AUTOMATION_WORKFLOWS.find(w => w.id === wfId);
      if (wf) {
        reclaimedHours += wf.reclaimedHoursMonthly;
        monthlyCost += wf.monthlyCost;
        velocityBoostPct += wf.executionVelocityBoostPct;
        workflowChurnReductionPct += wf.churnReductionPct;
      }
    });

    // 2. Team Delegation (Card 11)
    let delegationVelocityCompound = 1.0;
    delegatedRoles.forEach(roleId => {
      const role = TEAM_DELEGATION_ROLES.find(r => r.id === roleId);
      if (role) {
        reclaimedHours += role.reclaimedHours;
        monthlyCost += role.monthlySalary;
        delegationVelocityCompound *= role.executionVelocityMultiplier;
      }
    });

    // 3. Growth Engine Levers (Card 12)
    activeGrowthLevers.forEach(levId => {
      const lev = SCALE_GROWTH_LEVERS.find(l => l.id === levId);
      if (lev) {
        monthlyCost += lev.monthlyCost;
        grossMarginBoostPct += lev.grossMarginBoostPct;
        paybackDaysReduction += lev.paybackDaysReduction;
        ltvMultiplierBoost += lev.ltvMultiplierBoost;
      }
    });

    // Total Compound Velocity Multiplier
    const rawVelocityMultiplier = (1 + (velocityBoostPct / 100)) * delegationVelocityCompound;
    const executionVelocityMultiplier = Math.round(rawVelocityMultiplier * 100) / 100;

    // Dynamic LTV:CAC Ratio (Base ~3.0x + Phase 3 LTV expansion + Phase 4 levers)
    const baseRatio = 3.0;
    const phase3LtvBonus = (phase3Metrics.totalLtvBoostPct || 0) * 0.02;
    const leversLtvBonus = ltvMultiplierBoost * 2.5;
    const ltvCacRatio = Math.round((baseRatio + phase3LtvBonus + leversLtvBonus) * 10) / 10;

    // CAC Payback Period (Base ~75 days compressed down toward 18-35 days)
    const baselinePayback = 75;
    const paybackDays = Math.max(14, Math.round(baselinePayback - paybackDaysReduction - (activeWorkflows.length * 4)));

    return {
      reclaimedHours,
      monthlyCost,
      velocityBoostPct: Math.round(velocityBoostPct * 10) / 10,
      workflowChurnReductionPct: Math.round(workflowChurnReductionPct * 10) / 10,
      grossMarginBoostPct: Math.round(grossMarginBoostPct * 10) / 10,
      executionVelocityMultiplier,
      ltvCacRatio,
      paybackDays,
      isHealthyLtvCac: ltvCacRatio >= 3.5,
      isFullyAutonomous: activeWorkflows.length >= 3 && delegatedRoles.length >= 2
    };
  }, [activeWorkflows, delegatedRoles, activeGrowthLevers, phase3Metrics.totalLtvBoostPct]);

  // Dynamic Nurture Resonance Analysis (Evaluates Pain Point & Content Format Synergy)
  const nurtureResonance = useMemo(() => {
    const activePainObjs = SUBSEGMENT_PAIN_POINTS.filter(p => activePainPointIds.includes(p.id));
    const activeFormatObjs = VALUE_CONTENT_FORMATS.filter(f => activeValueFormats.includes(f.id));

    // Freshness Bonus: Are there untouched pain points being addressed?
    const untouchedAddressedCount = activePainObjs.filter(p => !touchedPainsHistory.includes(p.id)).length;
    const freshnessBonus = untouchedAddressedCount > 0 ? 15 : 0;

    // Check if priority support is active
    const supportBonus = prioritySupportActive ? 10 : 0;

    // Calculate base resonance based on formats selected and target avatars
    const baseFormatScore = activeFormatObjs.reduce((sum, f) => sum + (f.resonanceScore || 75), 0);
    const avgFormatScore = activeFormatObjs.length > 0 ? baseFormatScore / activeFormatObjs.length : 50;

    const totalResonance = Math.min(100, Math.round(avgFormatScore + freshnessBonus + supportBonus));

    if (activeValueFormats.length === 0 || activePainPointIds.length === 0) {
      return {
        rating: '⚠️ Incomplete Setup',
        score: 40,
        color: 'text-[#183A27] bg-[#E1E7E4] border-[#183A27]/20',
        advice: 'Select at least 1 Subsegment Pain Point and 1 Value Content Format to begin nurturing prospects with authoritative goodwill.'
      };
    }

    if (totalResonance >= 90) {
      return {
        rating: '🏆 High Authority & Value Resonance',
        score: totalResonance,
        color: 'text-[#183A27] bg-[#E0F4ED] border-[#429E69]/40',
        advice: `Outstanding match! Your chosen value formats address critical frictions with high audience resonance${freshnessBonus ? ' and a +15% Untouched Pain Freshness Bonus' : ''}.`
      };
    } else if (totalResonance >= 70) {
      return {
        rating: '🎯 Solid Educational Goodwill',
        score: totalResonance,
        color: 'text-[#183A27] bg-[#E0F4ED]/60 border-[#429E69]/30',
        advice: 'Good full-funnel nurturing. Add dedicated topic headlines or activate priority human support to push toward peak resonance.'
      };
    } else {
      return {
        rating: '⚡ Developing Nurture Funnel',
        score: totalResonance,
        color: 'text-[#183A27] bg-[#F2FBF8] border-[#E1E7E4]',
        advice: 'Consider matching content formats to the specific consumption preferences of your active demographic.'
      };
    }
  }, [activePainPointIds, activeValueFormats, activeAvatarTab, touchedPainsHistory, prioritySupportActive]);

  // Synchronize Phase 2 (DURING) configuration to localStorage & parent
  useEffect(() => {
    try {
      localStorage.setItem('lead_engine_phase2_magnets', JSON.stringify(activeLeadMagnets));
      localStorage.setItem('lead_engine_phase2_pain_points', JSON.stringify(activePainPointIds));
      localStorage.setItem('lead_engine_phase2_value_formats', JSON.stringify(activeValueFormats));
      localStorage.setItem('lead_engine_phase2_topics', JSON.stringify(contentTopics));
      localStorage.setItem('lead_engine_phase2_priority_support', String(prioritySupportActive));
      localStorage.setItem('lead_engine_phase2_conversion_tactics', JSON.stringify(activeConversionTactics));
      localStorage.setItem('lead_engine_phase2_guarantee', activeGuaranteeId);
    } catch {
      // ignore
    }

    if (onPhase2Update) {
      const totalBoost = activeConversionTactics.reduce((acc, tId) => {
        const tac = CONVERSION_TACTICS.find(c => c.id === tId);
        return acc + (tac?.conversionBoostPct || 0);
      }, 0);
      onPhase2Update({
        activeLeadMagnets,
        activePainPointIds,
        activeValueFormats,
        contentTopics,
        prioritySupportActive,
        activeConversionTactics,
        activeGuaranteeId,
        nurtureResonanceScore: nurtureResonance.score,
        totalConversionBoostPct: totalBoost
      });
    }
  }, [
    activeLeadMagnets,
    activePainPointIds,
    activeValueFormats,
    contentTopics,
    prioritySupportActive,
    activeConversionTactics,
    activeGuaranteeId,
    nurtureResonance.score,
    onPhase2Update
  ]);

  // Synchronize Phase 3 (AFTER) configuration to localStorage & parent
  useEffect(() => {
    try {
      localStorage.setItem('lead_engine_phase3_experience', JSON.stringify(activeExperienceTactics));
      localStorage.setItem('lead_engine_phase3_repeat', JSON.stringify(activeRepeatTactics));
      localStorage.setItem('lead_engine_phase3_referrals', JSON.stringify(activeReferralTactics));
      localStorage.setItem('lead_engine_phase3_triggers', JSON.stringify(activeTriggers));
    } catch {
      // ignore
    }

    if (onPhase3Update) {
      onPhase3Update({
        activeExperienceTactics,
        activeRepeatTactics,
        activeReferralTactics,
        activeTriggers,
        totalLtvBoostPct: phase3Metrics.totalLtvBoostPct,
        totalCacReductionPct: phase3Metrics.totalCacReductionPct,
        churnReductionPct: phase3Metrics.churnReductionPct,
        monthlyOverhead: phase3Metrics.monthlyCost,
        marginErosionPct: phase3Metrics.marginErosionPct,
        hasFatigueWarning: phase3Metrics.hasFatigueWarning
      });
    }
  }, [
    activeExperienceTactics,
    activeRepeatTactics,
    activeReferralTactics,
    activeTriggers,
    phase3Metrics,
    onPhase3Update
  ]);

  // Synchronize Phase 4 (SCALE) configuration to localStorage & parent
  useEffect(() => {
    try {
      localStorage.setItem('lead_engine_phase4_workflows', JSON.stringify(activeWorkflows));
      localStorage.setItem('lead_engine_phase4_delegation', JSON.stringify(delegatedRoles));
      localStorage.setItem('lead_engine_phase4_levers', JSON.stringify(activeGrowthLevers));
    } catch {
      // ignore
    }

    if (onPhase4Update) {
      onPhase4Update({
        activeWorkflows,
        delegatedRoles,
        activeGrowthLevers,
        reclaimedHours: phase4Metrics.reclaimedHours,
        executionVelocityMultiplier: phase4Metrics.executionVelocityMultiplier,
        ltvCacRatio: phase4Metrics.ltvCacRatio,
        paybackDays: phase4Metrics.paybackDays,
        monthlyOverhead: phase4Metrics.monthlyCost,
        grossMarginBoostPct: phase4Metrics.grossMarginBoostPct
      });
    }
  }, [
    activeWorkflows,
    delegatedRoles,
    activeGrowthLevers,
    phase4Metrics,
    onPhase4Update
  ]);

  // Helper to toggle avatar in target portfolio (Locked to Solo Target Focus)
  const handleToggleAvatar = (id: string) => {
    setSelectedAvatarIds([id]);
    if (setSelectedSegments) setSelectedSegments([id]);
    setActiveAvatarTab(id);
    try {
      localStorage.setItem('lead_engine_target_segment', id);
    } catch {
      // ignore
    }
  };

  // Update avatar configuration patch
  const handleUpdateAvatarConfig = (id: string, patch: Partial<AvatarConfig>) => {
    setAvatarConfigs(prev => {
      const current = prev[id] || {
        assignedProductId: catalog[0]?.id || '1',
        customHook: '',
        messageFramework: 'Problem-Agitation-Solution',
        corePromise: '',
        activeChannels: ['curated_newsletter', 'seo_search']
      };
      return {
        ...prev,
        [id]: {
          ...current,
          ...patch
        }
      };
    });
  };

  // Toggle active channel independently per avatar
  const handleToggleChannelForAvatar = (avatarId: string, channelId: string) => {
    setAvatarConfigs(prev => {
      const current = prev[avatarId] || {
        assignedProductId: catalog[0]?.id || '1',
        customHook: '',
        messageFramework: 'Problem-Agitation-Solution',
        corePromise: '',
        activeChannels: []
      };
      const active = current.activeChannels || [];
      const updatedChannels = active.includes(channelId)
        ? (active.length > 1 ? active.filter(c => c !== channelId) : active) // keep at least 1 channel
        : [...active, channelId];
      return {
        ...prev,
        [avatarId]: {
          ...current,
          activeChannels: updatedChannels
        }
      };
    });
  };

  // Channel demographic affinity evaluator
  const getChannelAffinity = (channel: MarketingChannel, avatar: TargetAvatar) => {
    const prefText = avatar.contentPreferences.join(' ').toLowerCase();
    const nameLower = avatar.name.toLowerCase();
    const genLower = avatar.generation.toLowerCase();
    
    const isDirectMatch = channel.affinityTags.some(tag => {
      const t = tag.toLowerCase();
      return prefText.includes(t) || nameLower.includes(t) || genLower.includes(t);
    });

    if (avatar.id === 'boomers' && (channel.id === 'tiktok_reels' || channel.id === 'community_discord')) {
      return {
        level: 'mismatch' as const,
        label: 'Demographic Mismatch',
        description: 'Boomers rarely convert via short-form dance reels or Discord servers.',
        badgeClass: 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20 font-semibold'
      };
    }
    if (avatar.id === 'b2b' && channel.id === 'tiktok_reels') {
      return {
        level: 'mismatch' as const,
        label: 'Weak Enterprise Fit',
        description: 'Enterprise procurement requires whitepapers and case studies over viral reels.',
        badgeClass: 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20 font-semibold'
      };
    }
    if (avatar.id === 'gen_z' && channel.id === 'direct_mail_phone') {
      return {
        level: 'mismatch' as const,
        label: 'High Gen Z Friction',
        description: 'Gen Z strongly resists unsolicited phone calls and physical mailers.',
        badgeClass: 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20 font-semibold'
      };
    }

    if (isDirectMatch) {
      return {
        level: 'natural' as const,
        label: 'Natural Segment Affinity',
        description: `Directly matches ${avatar.generation}'s natural media consumption habits.`,
        badgeClass: 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/40 font-bold'
      };
    }

    return {
      level: 'standard' as const,
      label: 'Standard Reach',
      description: 'Viable secondary channel with moderate reach potential.',
      badgeClass: 'bg-[#F2FBF8] text-[#183A27] border-[#E1E7E4] font-medium'
    };
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 1 - TARGET MARKET AVATARS (MULTI-SELECTION & ICP PROFILING)
  // ---------------------------------------------------------------------------
  const renderBlock1TargetMarket = () => {
    const curAvatar = TARGET_AVATARS.find(a => a.id === activeAvatarTab) || TARGET_AVATARS[0];
    const curConfig = avatarConfigs[curAvatar.id] || {
      assignedProductId: catalog[0]?.id || '1',
      customHook: '',
      messageFramework: 'Problem-Agitation-Solution',
      corePromise: '',
      activeChannels: []
    };
    const assignedProduct = catalog.find(c => c.id === curConfig.assignedProductId) || catalog[0];

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600">
              <Users size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 1 • Before
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                My Target
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Solo Focus Active (1 Target At A Time)
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Focus constraint active: Select one primary target demographic to build your initial engine. Additional sub-markets are revealed for campaigns and synced with Analytics.
        </p>

        {/* Solo-Avatar Selectors */}
        <div>
          <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1.5">
            Select Active Target Segment (Solo Focus):
          </label>
          <div className="flex flex-wrap gap-2">
            {TARGET_AVATARS.map(avatar => {
              const isSelected = selectedAvatarIds.includes(avatar.id);
              return (
                <button
                  key={avatar.id}
                  onClick={() => handleToggleAvatar(avatar.id)}
                  className={`px-3 py-2 rounded-xl border-2 text-xs font-bold transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-500/20'
                      : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-slate-300'}`} />
                  <span>{avatar.generation}: {avatar.name}</span>
                  {isSelected && <CheckCircle2 size={13} className="text-white" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Segment Configurator Tabs */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Edit Segment Details & Product Link:
            </label>
            <span className="text-[10px] text-[var(--ink-muted)]">
              Click tab to focus
            </span>
          </div>

          <div className="flex gap-1.5 border-b border-[var(--border)] pb-2 overflow-x-auto">
            {selectedAvatarIds.map(id => {
              const avatar = TARGET_AVATARS.find(a => a.id === id);
              if (!avatar) return null;
              const isActive = activeAvatarTab === id;
              const conf = avatarConfigs[id];
              return (
                <button
                  key={id}
                  onClick={() => setActiveAvatarTab(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/30'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span>{avatar.generation}</span>
                  <span className="text-[10px] opacity-75 font-mono">({conf?.activeChannels?.length || 0}ch)</span>
                </button>
              );
            })}
          </div>

          {/* Active Segment Detail Card */}
          <div className="mt-3 p-3.5 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">
                    {curAvatar.generation}
                  </span>
                  <h5 className="text-xs font-bold text-[var(--ink)] font-poppins">
                    {curAvatar.name} ({curAvatar.ageRange} yrs)
                  </h5>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">{curAvatar.tagline}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Price Ceiling: &lt;${curAvatar.priceCeiling}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E1E7E4] text-[#183A27] border border-[#183A27]/20 font-semibold">
                  {Math.round(curAvatar.churnProbability * 100)}% Churn Risk
                </span>
              </div>
            </div>

            {/* Core Pain Point vs Desire */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[#F2FBF8] border border-[#E1E7E4] rounded-lg">
                <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider block mb-0.5">
                  Primary Pain Point / Frustration:
                </span>
                <p className="text-xs text-[var(--ink)] font-medium">
                  {curAvatar.primaryPainPoint}
                </p>
              </div>
              <div className="p-2.5 bg-[#E0F4ED] border border-[#429E69]/30 rounded-lg">
                <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider block mb-0.5">
                  Core Desire / Dream Outcome:
                </span>
                <p className="text-xs text-[var(--ink)] font-medium">
                  {curAvatar.coreDesire}
                </p>
              </div>
            </div>

            {/* Assigned Catalog Product Selector */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider">
                  Assigned Core Offer / Product for {curAvatar.generation}:
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[var(--accent)] font-semibold">
                    Unit Price: ${assignedProduct?.price || 0}
                  </span>
                  <button
                    onClick={() => onNavigateTab && onNavigateTab('Offers')}
                    className="text-xs font-bold text-[var(--accent)] hover:text-[#2D6A4F] flex items-center gap-0.5 underline"
                  >
                    <span>Configure in Offers</span>
                    <ExternalLink size={11} />
                  </button>
                </div>
              </div>
              <select
                value={curConfig.assignedProductId}
                onChange={e => {
                  const newPid = e.target.value;
                  handleUpdateAvatarConfig(curAvatar.id, { assignedProductId: newPid });
                  if (setTargetOfferAssignments) {
                    setTargetOfferAssignments(prev => ({ ...prev, [curAvatar.id]: newPid }));
                  }
                }}
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--ink)] p-2 focus:outline-none focus:border-[var(--accent)]"
              >
                {catalog.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} (${item.price} • {item.type.toUpperCase()})
                  </option>
                ))}
              </select>
              {assignedProduct && assignedProduct.price > curAvatar.priceCeiling && (
                <div className="mt-1 text-xs text-[#183A27] bg-[#E1E7E4] p-1.5 rounded-lg border border-[#183A27]/20 flex items-center gap-1 font-medium">
                  <AlertCircle size={12} className="shrink-0 text-[var(--accent)]" />
                  <span>Warning: Product price (${assignedProduct.price}) exceeds {curAvatar.generation}'s price ceiling (${curAvatar.priceCeiling}). Consider payment plans or starter tier.</span>
                </div>
              )}
            </div>

            {/* Subsegments & Identified Pain Points linking to Lead Nurture */}
            <div className="p-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
                  <Flame size={13} className="text-[var(--accent)]" />
                  <span>Identified Subsegment Pain Points ({curAvatar.generation})</span>
                </span>
                <button
                  onClick={() => {
                    setActivePhase('during');
                  }}
                  className="text-xs font-bold text-[var(--accent)] hover:text-[#2D6A4F] flex items-center gap-1"
                >
                  <span>Address in Lead Nurture</span>
                  <ArrowRight size={12} />
                </button>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                Target market research isolates these high-friction pain points. Selecting them in Card 5 (Lead Nurturing Strategy) unlocks authoritative content topics.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {SUBSEGMENT_PAIN_POINTS.filter(p => p.avatarId === curAvatar.id).map(pp => {
                  const isAddressedInNurture = activePainPointIds.includes(pp.id);
                  return (
                    <div
                      key={pp.id}
                      onClick={() => {
                        setActivePainPointIds(prev =>
                          isAddressedInNurture ? prev.filter(id => id !== pp.id) : [...prev, pp.id]
                        );
                      }}
                      className={`p-2 rounded-lg border text-left cursor-pointer transition-all ${
                        isAddressedInNurture
                          ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)]'
                          : 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[var(--ink)] font-poppins">{pp.subsegmentName}</span>
                        <span className={`px-1.5 py-0.5 rounded text-xs font-mono font-semibold ${
                          isAddressedInNurture ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface)] border border-[var(--border)]'
                        }`}>
                          {isAddressedInNurture ? 'Active in Nurture' : 'Click to Target'}
                        </span>
                      </div>
                      <p className="text-xs mt-1 font-medium leading-tight text-[var(--ink)]">
                        {pp.painPoint}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Segment Independence Summary Pills & Tab Navigation */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] text-xs">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--ink-muted)] font-bold uppercase">Linked Setup:</span>
                <span className="px-2 py-0.5 bg-[#E0F4ED] text-[#183A27] rounded font-mono text-xs border border-[#429E69]/20">
                  Hook: {curConfig.customHook ? 'Custom Written' : 'Default Angle'}
                </span>
                <span className="px-2 py-0.5 bg-[#F2FBF8] text-[#183A27] rounded font-mono text-xs border border-[#E1E7E4]">
                  {curConfig.activeChannels.length} Channels Mobilized
                </span>
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('Target Market')}
                className="text-xs font-bold text-[#183A27] hover:text-[var(--accent)] flex items-center gap-1 bg-[#E0F4ED] px-2.5 py-1 rounded-lg border border-[#429E69]/30 transition-colors"
              >
                <span>View Full Target Market & Insights Tab</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 2 - UNIQUE MESSAGE TO TARGET MARKET (INDEPENDENT PER SEGMENT)
  // ---------------------------------------------------------------------------
  const renderBlock2Message = () => {
    const curAvatar = TARGET_AVATARS.find(a => a.id === activeAvatarTab) || TARGET_AVATARS[0];
    const curConfig = avatarConfigs[curAvatar.id] || {
      assignedProductId: catalog[0]?.id || '1',
      customHook: '',
      messageFramework: 'Problem-Agitation-Solution',
      corePromise: '',
      activeChannels: []
    };
    const assignedProduct = catalog.find(c => c.id === curConfig.assignedProductId) || catalog[0];

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <MessageSquare size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 2 • Before
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                The Message
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
            {valuePositioning}
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib principle: Never market with a vague, generic message. Craft an unmistakable, highly specific hook for each segment that solves their exact friction.
        </p>

        {/* Global Positioning Angle Selector */}
        <div>
          <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1.5">
            Overarching Brand Value Positioning:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Discount/Urgency', 'Quality/Status', 'Convenience/Utility'] as const).map(pos => (
              <button
                key={pos}
                onClick={() => setValuePositioning(pos)}
                className={`p-2 rounded-xl border-2 text-xs font-bold text-center transition-all ${
                  valuePositioning === pos
                    ? 'bg-[var(--accent)] text-white border-[#2D6A4F] shadow-sm'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* Segment Switcher Tabs for Block 2 */}
        <div className="pt-1">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Craft Unique Message For Segment:
            </label>
            <span className="text-xs font-mono text-[var(--accent)] font-bold">
              Editing: {curAvatar.generation}
            </span>
          </div>

          <div className="flex gap-1.5 border-b border-[var(--border)] pb-2 overflow-x-auto">
            {selectedAvatarIds.map(id => {
              const avatar = TARGET_AVATARS.find(a => a.id === id);
              if (!avatar) return null;
              const isActive = activeAvatarTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveAvatarTab(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  {avatar.generation}: {avatar.name.split(' ')[0]}
                </button>
              );
            })}
          </div>

          {/* Active Segment Message Editor Card */}
          <div className="mt-3 p-3.5 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3.5">
            <div className="p-2.5 bg-[#E0F4ED]/50 border border-[#429E69]/20 rounded-xl flex items-start gap-2">
              <Sparkles size={14} className="text-[var(--accent)] shrink-0 mt-0.5" />
              <div className="text-xs text-[#183A27] leading-tight">
                <span className="font-bold">Segment Resonance Target:</span> For <span className="font-bold">{curAvatar.generation} ({curAvatar.name})</span>, target product is <span className="font-bold">{assignedProduct?.name || 'Core Offer'}</span>. Their dominant friction is <span className="italic font-medium">"{curAvatar.primaryPainPoint}"</span>.
              </div>
            </div>

            {/* Unique Headline / Hook Textarea */}
            <div>
              <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Unique Headline Hook for {curAvatar.generation}:
              </label>
              <textarea
                rows={2}
                value={curConfig.customHook}
                onChange={e => handleUpdateAvatarConfig(curAvatar.id, { customHook: e.target.value })}
                placeholder={`e.g. How ${curAvatar.generation} solves ${curAvatar.primaryPainPoint} in minutes...`}
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs text-[var(--ink)] p-2.5 focus:outline-none focus:border-[var(--accent)] leading-relaxed"
              />
            </div>

            {/* Messaging Framework Angle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Copywriting Framework Angle:
                </label>
                <select
                  value={curConfig.messageFramework}
                  onChange={e => handleUpdateAvatarConfig(curAvatar.id, {
                    messageFramework: e.target.value as AvatarConfig['messageFramework']
                  })}
                  className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="Problem-Agitation-Solution">Problem-Agitation-Solution (PAS)</option>
                  <option value="Before-After-Bridge">Before-After-Bridge (BAB)</option>
                  <option value="Direct Outcome & Speed">Direct Outcome & Speed</option>
                  <option value="Authority & Risk-Reversal">Authority & Risk-Reversal</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Core Promise / Deliverable:
                </label>
                <input
                  type="text"
                  value={curConfig.corePromise}
                  onChange={e => handleUpdateAvatarConfig(curAvatar.id, { corePromise: e.target.value })}
                  placeholder="e.g. 10+ hours saved weekly with guaranteed SLA"
                  className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs text-[var(--ink)] p-2 focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Segment Messaging Matrix */}
        <div className="space-y-2 pt-1 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
              Multi-Segment Messaging Matrix:
            </label>
            <span className="text-xs text-[var(--ink-muted)] font-mono">
              {selectedAvatarIds.length} Unique Messages
            </span>
          </div>

          <div className="space-y-2">
            {selectedAvatarIds.map(id => {
              const avatar = TARGET_AVATARS.find(a => a.id === id);
              const conf = avatarConfigs[id];
              const prod = catalog.find(c => c.id === conf?.assignedProductId);
              if (!avatar) return null;

              return (
                <div
                  key={id}
                  onClick={() => setActiveAvatarTab(id)}
                  className={`p-2.5 bg-[var(--bg)] border-2 rounded-xl cursor-pointer transition-all ${
                    activeAvatarTab === id
                      ? 'border-[#429E69] shadow-sm bg-[#E0F4ED]/40'
                      : 'border-[var(--border)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">
                        {avatar.generation} ({avatar.name.split(' ')[0]})
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 bg-[#E0F4ED] text-[#183A27] rounded border border-[#429E69]/20">
                        Offer: {prod?.name || 'Core Product'}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[var(--accent)] font-bold">
                      {conf?.messageFramework || 'PAS'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink)] italic font-serif">
                    "{conf?.customHook || avatar.tagline}"
                  </p>
                  {conf?.corePromise && (
                    <div className="text-xs text-[var(--ink-muted)] mt-1 flex items-center gap-1 font-sans">
                      <span className="font-semibold">Promise:</span> {conf.corePromise}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 3 - ACTIVE TRAFFIC CHANNELS (INDEPENDENT PER SEGMENT)
  // ---------------------------------------------------------------------------
  const renderBlock3ActiveChannels = () => {
    const curAvatar = TARGET_AVATARS.find(a => a.id === activeAvatarTab) || TARGET_AVATARS[0];
    const curConfig = avatarConfigs[curAvatar.id] || {
      assignedProductId: catalog[0]?.id || '1',
      customHook: '',
      messageFramework: 'Problem-Agitation-Solution',
      corePromise: '',
      activeChannels: []
    };
    const activeChannelsForCur = curConfig.activeChannels || [];

    // Filtered channels
    const filteredChannels = MARKETING_CHANNELS.filter(c => {
      if (channelCategoryFilter === 'All') return true;
      return c.category === channelCategoryFilter;
    });

    const categoryList = ['All', 'Organic Social', 'Search & SEO', 'Direct & Email', 'Community & B2B', 'Paid Media'];

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <Radio size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 3 • Before
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Media
              </h4>
            </div>
          </div>
          <button
            onClick={() => setCalculatorOpen(true)}
            className="px-2.5 py-1 bg-[#E0F4ED] hover:bg-[#E0F4ED]/80 text-[#183A27] border border-[#429E69]/20 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Calculator size={13} />
            <span>$0 Action Calculator</span>
          </button>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib principle: Advertising media is usually the most expensive marketing expense. Each segment must have its own dedicated, prioritized channels based on where that generation actually spends attention.
        </p>

        {/* Segment Switcher Tabs for Block 3 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Allocate Channels For Segment:
            </label>
            <span className="text-xs font-mono text-[var(--accent)] font-bold">
              {curAvatar.generation}: {activeChannelsForCur.length} Channels Active
            </span>
          </div>

          <div className="flex gap-1.5 border-b border-[var(--border)] pb-2 overflow-x-auto">
            {selectedAvatarIds.map(id => {
              const avatar = TARGET_AVATARS.find(a => a.id === id);
              if (!avatar) return null;
              const isActive = activeAvatarTab === id;
              const channelCount = avatarConfigs[id]?.activeChannels?.length || 0;
              return (
                <button
                  key={id}
                  onClick={() => setActiveAvatarTab(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span>{avatar.generation}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-xs font-mono font-semibold ${
                    isActive ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                  }`}>
                    {channelCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Segment Channel Focus Meter */}
        <div className="p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[var(--ink)]">
              {curAvatar.generation} Channel Focus Density:
            </span>
            <span className="font-mono font-bold text-xs text-[#183A27]">
              {activeChannelsForCur.length} of 4 Recommended
            </span>
          </div>
          <div className="w-full bg-[var(--surface-muted)] h-2 rounded-full overflow-hidden">
            <div
              className="h-full transition-all bg-[var(--accent)]"
              style={{ width: `${Math.min(100, (activeChannelsForCur.length / 4) * 100)}%` }}
            />
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            Allan Dib recommendation: Master 2 to 4 channels per avatar. Spreading across too many leads to shallow execution and negligible market share.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
            Filter Channels by Category:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {categoryList.map(cat => (
              <button
                key={cat}
                onClick={() => setChannelCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  channelCategoryFilter === cat
                    ? 'bg-[var(--ink)] text-white shadow-sm'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Channel Selection Grid (Simplified, expandable on click) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 max-h-[500px] overflow-y-auto pr-1">
          {filteredChannels.map(channel => {
            const isAssigned = activeChannelsForCur.includes(channel.id);
            const isExpanded = expandedChannelIds.includes(channel.id);
            const affinity = getChannelAffinity(channel, curAvatar);

            return (
              <div
                key={channel.id}
                className={`p-3 rounded-xl border-2 transition-all space-y-2 ${
                  isAssigned
                    ? 'bg-[#E0F4ED]/50 border-[#429E69] shadow-xs'
                    : 'bg-[var(--surface)] border-[var(--border)] hover:border-[#429E69]/40'
                }`}
              >
                {/* Simplified Header: Channel Name, Funnel Category, Details Toggle & Assign */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                        {channel.name}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                        {channel.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleExpandChannel(channel.id)}
                      className="px-2 py-1 rounded-lg text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[#E0F4ED] transition-colors flex items-center gap-0.5"
                      title={isExpanded ? 'Hide details' : 'Click to expand details'}
                    >
                      <span>{isExpanded ? 'Less' : 'Details'}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleChannelForAvatar(curAvatar.id, channel.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
                        isAssigned
                          ? 'bg-[var(--accent)] hover:bg-[#2D6A4F] text-white shadow-xs'
                          : 'bg-[var(--surface)] hover:bg-[#E0F4ED] text-[var(--ink)] border border-[var(--border)]'
                      }`}
                    >
                      {isAssigned ? (
                        <>
                          <Check size={12} />
                          <span>Active</span>
                        </>
                      ) : (
                        <>
                          <Plus size={12} />
                          <span>Assign</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Drawer */}
                {isExpanded && (
                  <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs animate-in fade-in duration-150">
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed break-words">
                      {channel.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] pt-1 flex-wrap gap-1 border-t border-[var(--border)]">
                      <span>Cost: <strong className="text-[var(--ink)]">{channel.costProfile}</strong></span>
                      <span className={`px-2 py-0.5 rounded text-xs border ${affinity.badgeClass}`}>
                        {affinity.label}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] italic">
                      {affinity.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cross-Segment Channel Allocation Matrix */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
              Cross-Segment Media Allocation Matrix:
            </label>
            <span className="text-[10px] text-[var(--ink-muted)] font-mono">
              Independent Segment Channels
            </span>
          </div>

          <div className="space-y-2">
            {selectedAvatarIds.map(id => {
              const avatar = TARGET_AVATARS.find(a => a.id === id);
              const conf = avatarConfigs[id];
              const channels = conf?.activeChannels || [];
              if (!avatar) return null;

              return (
                <div
                  key={id}
                  onClick={() => setActiveAvatarTab(id)}
                  className={`p-2.5 bg-[var(--bg)] border-2 rounded-xl cursor-pointer transition-all ${
                    activeAvatarTab === id
                      ? 'border-[#429E69] shadow-sm bg-[#E0F4ED]/40'
                      : 'border-[var(--border)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[var(--ink)]">
                      {avatar.generation} ({avatar.name})
                    </span>
                    <span className="text-xs font-mono text-[var(--accent)] font-bold">
                      {channels.length} Channels Assigned
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {channels.length === 0 ? (
                      <span className="text-xs text-[var(--ink-muted)] italic">No channels assigned yet. Click to select.</span>
                    ) : (
                      channels.map(chId => {
                        const ch = MARKETING_CHANNELS.find(c => c.id === chId);
                        if (!ch) return null;
                        return (
                          <span
                            key={chId}
                            className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20"
                          >
                            {ch.name}
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Zero-Cost Organic Strategies Quick Launch */}
        <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
          <div className="text-xs text-[var(--ink-muted)]">
            <span>Need low-budget organic channels?</span>
          </div>
          <button
            onClick={() => setCalculatorOpen(true)}
            className="text-xs text-[var(--accent)] hover:text-[#2D6A4F] font-bold flex items-center gap-1 transition-colors"
          >
            <span>Launch $0 Action Calculator</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 4 - LEAD CAPTURE SYSTEM
  // ---------------------------------------------------------------------------
  const renderBlock4LeadCapture = () => {
    const curAvatar = TARGET_AVATARS.find(a => a.id === activeAvatarTab) || TARGET_AVATARS[0];
    const totalMagnetBoost = activeLeadMagnets.reduce((acc, mId) => {
      const m = LEAD_MAGNET_OPTIONS.find(l => l.id === mId);
      return acc + (m?.conversionBoost || 0);
    }, 0);

    const getRecommendedMagnetIds = (avatarId: string) => {
      switch (avatarId) {
        case 'b2b': return ['lm_webinar', 'lm_quiz'];
        case 'gen_z': return ['lm_trial', 'lm_quiz'];
        case 'gen_x': return ['lm_downloadable', 'lm_trial'];
        case 'boomers': return ['lm_newsletter', 'lm_downloadable'];
        default: return ['lm_downloadable', 'lm_quiz'];
      }
    };

    const recommendedIds = getRecommendedMagnetIds(curAvatar.id);

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <Magnet size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 4 • During
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Lead Capture Mechanism
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
              +{totalMagnetBoost.toFixed(1)}% MQL Capture Lift
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#F2FBF8] text-[#183A27] border border-[#E1E7E4]">
              {activeLeadMagnets.length} Active
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-[#E0F4ED]/40 border border-[#429E69]/20 rounded-xl">
          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
            Provide compelling value up-front in exchange for contact information. Don't expect cold traffic to purchase immediately.
          </p>
          <button
            onClick={() => {
              setActiveLeadMagnets(prev => Array.from(new Set([...prev, ...recommendedIds])));
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--accent)] text-white hover:bg-[#2D6A4F] transition-all shrink-0 flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles size={12} className="text-white" />
            <span>Equip Best 2 for {curAvatar.generation}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {LEAD_MAGNET_OPTIONS.map(lm => {
            const isSelected = activeLeadMagnets.includes(lm.id);
            const isRecommended = recommendedIds.includes(lm.id);
            const isExpanded = expandedCardIds.includes(lm.id);

            return (
              <div
                key={lm.id}
                className={`p-3 rounded-xl border-2 transition-all space-y-2 ${
                  isSelected
                    ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                }`}
              >
                {/* Simplified Header: Name, Funnel Category, Details & Assign */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                        {lm.title}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded font-mono bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                        {lm.tag}
                      </span>
                      {isRecommended && (
                        <span className="text-xs px-2 py-0.5 rounded font-mono bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/30">
                          Best Fit
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleExpandCard(lm.id)}
                      className="px-2 py-1 rounded-lg text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[#E0F4ED] transition-colors flex items-center gap-0.5"
                      title={isExpanded ? 'Hide details' : 'Click to expand details'}
                    >
                      <span>{isExpanded ? 'Less' : 'Details'}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveLeadMagnets(prev =>
                          isSelected ? prev.filter(id => id !== lm.id) : [...prev, lm.id]
                        );
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
                        isSelected
                          ? 'bg-[var(--accent)] hover:bg-[#2D6A4F] text-white shadow-xs'
                          : 'bg-[var(--surface)] hover:bg-[#E0F4ED] text-[var(--ink)] border border-[var(--border)]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check size={12} />
                          <span>Active</span>
                        </>
                      ) : (
                        <>
                          <Plus size={12} />
                          <span>Assign</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Drawer */}
                {isExpanded && (
                  <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs animate-in fade-in duration-150">
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed break-words">
                      {lm.description}
                    </p>
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-[var(--accent)] pt-1 border-t border-[var(--border)]">
                      <span>Conversion Boost:</span>
                      <span>+{lm.conversionBoost}% Conv</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 5 - EXPANDED LEAD NURTURING SYSTEM (VALUE-FIRST GOODWILL)
  // ---------------------------------------------------------------------------
  const renderBlock5LeadNurture = () => {
    // Relevant subsegment pain points for currently active avatar
    const curAvatar = TARGET_AVATARS.find(a => a.id === activeAvatarTab) || TARGET_AVATARS[0];
    const availablePainPoints = SUBSEGMENT_PAIN_POINTS.filter(p => selectedAvatarIds.includes(p.avatarId));

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <Mail size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 5 • During
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Lead Nurturing Strategy
              </h4>
            </div>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${nurtureResonance.color}`}>
            {nurtureResonance.score}% Resonance
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Nurturing builds trust through unselfish value. Select specific pain points identified from your target market and choose high-retention content formats to systematically overcome skepticism.
        </p>

        {/* SECTION 1: TARGET MARKET SUBSEGMENT PAIN POINTS */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
              <Flame size={13} className="text-[var(--accent)]" />
              <span>Target Market Pain Points to Address (Select active friction):</span>
            </label>
            <span className="text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
              {activePainPointIds.length} Targeted
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {availablePainPoints.map(pain => {
              const isSelected = activePainPointIds.includes(pain.id);
              const isUntouched = !touchedPainsHistory.includes(pain.id);

              return (
                <div
                  key={pain.id}
                  onClick={() => {
                    setActivePainPointIds(prev =>
                      isSelected ? prev.filter(id => id !== pain.id) : [...prev, pain.id]
                    );
                    if (!touchedPainsHistory.includes(pain.id)) {
                      setTouchedPainsHistory(prev => [...prev, pain.id]);
                    }
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-mono font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/20">
                        {pain.subsegmentName}
                      </span>
                      {isUntouched ? (
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                          +15% Freshness
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-[var(--ink-muted)]">
                          Addressed
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-[var(--ink)] leading-snug break-words">
                      {pain.painPoint}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-[var(--border)]/60">
                    <span className="text-[var(--ink-muted)]">Suggested Hook:</span>
                    <span className="font-semibold text-[var(--accent)] truncate max-w-[160px]">
                      {pain.suggestedContentHooks[0]?.hookTitle || 'Custom Strategy Hook'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: VALUE CONTENT FORMATS */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={13} className="text-[var(--accent)]" />
              <span>Value Content Formats (Select what you are creating):</span>
            </label>
            <span className="text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
              {activeValueFormats.length} Formats Deployed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {VALUE_CONTENT_FORMATS.map(fmt => {
              const isSelected = activeValueFormats.includes(fmt.id);
              const resonanceForCurAvatar = fmt.resonanceScore || 75;

              return (
                <div
                  key={fmt.id}
                  onClick={() => {
                    setActiveValueFormats(prev =>
                      isSelected ? prev.filter(id => id !== fmt.id) : [...prev, fmt.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-2.5 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--ink)]">{fmt.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded font-mono bg-[var(--surface-muted)] text-[var(--ink-muted)] border border-[var(--border)]">
                          {fmt.tagline}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">{fmt.valueDescription}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      {resonanceForCurAvatar}% Fit
                    </span>
                    <span className="text-xs font-mono text-[var(--ink-muted)] block">
                      Effort: {fmt.productionEffort}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: TOPICS BUILDER FOR SELECTED FORMATS */}
        {activeValueFormats.length > 0 && (
          <div className="space-y-3 p-3.5 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={13} className="text-[var(--accent)]" />
                <span>Content Topics & Angle Creation (Starts empty for customization):</span>
              </label>
              <span className="text-xs text-[var(--ink-muted)] italic">
                Type topic or click a suggested hook below
              </span>
            </div>

            <div className="space-y-3">
              {activeValueFormats.map(fmtId => {
                const fmt = VALUE_CONTENT_FORMATS.find(f => f.id === fmtId);
                if (!fmt) return null;
                const currentTopic = contentTopics[fmtId] || '';

                // Get suggested hooks from currently active pain points
                const suggestedHooks = SUBSEGMENT_PAIN_POINTS
                  .filter(p => activePainPointIds.includes(p.id))
                  .flatMap(p => p.suggestedContentHooks.map(h => h.hookTitle))
                  .slice(0, 3);

                return (
                  <div key={fmtId} className="p-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        <span>{fmt.name}</span>
                      </span>
                      <span className="text-xs font-mono text-[var(--ink-muted)]">
                        Format: {fmt.id}
                      </span>
                    </div>

                    <input
                      type="text"
                      value={currentTopic}
                      onChange={e => setContentTopics(prev => ({ ...prev, [fmtId]: e.target.value }))}
                      placeholder={`e.g. 5 expensive traps to avoid when ${fmt.tagline.toLowerCase()}...`}
                      className="w-full bg-[var(--bg)] border-2 border-[var(--border)] rounded-lg text-xs text-[var(--ink)] p-2 focus:outline-none focus:border-[var(--accent)] font-medium"
                    />

                    {suggestedHooks.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                          Suggested Angle:
                        </span>
                        {suggestedHooks.map((hook, hIdx) => (
                          <button
                            key={hIdx}
                            onClick={() => setContentTopics(prev => ({ ...prev, [fmtId]: hook }))}
                            className="text-xs px-2.5 py-1 rounded-lg bg-[#E0F4ED] text-[#183A27] hover:bg-[#E0F4ED]/80 border border-[#429E69]/30 font-medium transition-colors"
                          >
                            + "{hook}"
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECTION 4: PRIORITY SUPPORT & DEDICATED CONCIERGE (MOVED TO LEAD NURTURE) */}
        <div className="p-3 bg-[var(--surface-muted)] border-2 border-[var(--border)] rounded-xl flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <input
              type="checkbox"
              id="priority_support_toggle"
              checked={prioritySupportActive}
              onChange={e => setPrioritySupportActive(e.target.checked)}
              className="mt-1 rounded text-[var(--accent)] focus:ring-0"
            />
            <div>
              <label htmlFor="priority_support_toggle" className="text-xs font-bold text-[var(--ink)] cursor-pointer block">
                Priority Human Support & Concierge Onboarding during Lead Nurture
              </label>
              <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">
                Provide high-touch responsive chat or direct manager access during the nurturing window. Eliminates buyer hesitation and establishes white-glove goodwill before asking for the sale.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-600 shrink-0">
            +10% Resonance
          </span>
        </div>

        {/* Audience Resonance & Effectiveness Feedback */}
        <div className={`p-3 rounded-xl border ${nurtureResonance.color} space-y-1`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Sparkles size={13} />
              <span>{nurtureResonance.rating}</span>
            </span>
            <span className="text-[10px] font-mono font-bold">Resonance: {nurtureResonance.score}/100</span>
          </div>
          <p className="text-[11px] opacity-90 leading-relaxed">
            {nurtureResonance.advice}
          </p>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 6 - CONVERSION MECHANISM (CLOSING TACTICS & GRAND SLAM OFFERS)
  // ---------------------------------------------------------------------------
  const renderBlock6OfferPortfolio = () => {
    const totalTacticsLift = activeConversionTactics.reduce((acc, tId) => {
      const tac = CONVERSION_TACTICS.find(c => c.id === tId);
      return acc + (tac?.conversionBoostPct || 0);
    }, 0);
    const selectedGuarantee = GUARANTEE_OPTIONS.find(g => g.id === activeGuaranteeId);
    const guaranteeLift = selectedGuarantee?.conversionImpact || 0;
    const totalClosingLift = totalTacticsLift + guaranteeLift;

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <Package size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 6 • During
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Conversion Mechanism
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
              +{totalClosingLift.toFixed(1)}% Closing Lift
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#F2FBF8] text-[#183A27] border border-[#E1E7E4]">
              {activeConversionTactics.length} Closing Tactics Active
            </span>
            <button
              onClick={() => onNavigateTab && onNavigateTab('Offers')}
              className="px-3.5 py-1.5 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <span>Open in Offers</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Converting educated prospects into paying clients. Select high-intent closing mechanisms tailored to your product delivery, and review your $100M Grand Slam Offer readiness.
        </p>

        {/* SECTION 1: CLOSING TACTICS CATALOG */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Tactics for Closing Customers (Select active conversion vehicles):
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {CONVERSION_TACTICS.map(tac => {
              const isSelected = activeConversionTactics.includes(tac.id);
              const isExpanded = expandedCardIds.includes(tac.id);

              return (
                <div
                  key={tac.id}
                  className={`p-3 rounded-xl border-2 transition-all space-y-2 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  {/* Simplified Header: Name, Funnel Category, Details & Assign */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                          {tac.name}
                        </span>
                        {tac.isPromotional ? (
                          <span className="text-xs px-2 py-0.5 rounded font-mono bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/30">
                            Promotional
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-0.5 rounded font-mono bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                            Conversion
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleExpandCard(tac.id)}
                        className="px-2 py-1 rounded-lg text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[#E0F4ED] transition-colors flex items-center gap-0.5"
                        title={isExpanded ? 'Hide details' : 'Click to expand details'}
                      >
                        <span>{isExpanded ? 'Less' : 'Details'}</span>
                        {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveConversionTactics(prev =>
                            isSelected ? prev.filter(id => id !== tac.id) : [...prev, tac.id]
                          );
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
                          isSelected
                            ? 'bg-[var(--accent)] hover:bg-[#2D6A4F] text-white shadow-xs'
                            : 'bg-[var(--surface)] hover:bg-[#E0F4ED] text-[var(--ink)] border border-[var(--border)]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check size={12} />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <Plus size={12} />
                            <span>Assign</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details Drawer */}
                  {isExpanded && (
                    <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs animate-in fade-in duration-150">
                      <p className="text-xs text-[var(--ink-muted)] leading-snug break-words">
                        {tac.description}
                      </p>
                      <div className="flex items-center justify-between text-xs font-mono pt-1 border-t border-[var(--border)]">
                        <span className="text-[var(--accent)] font-bold">+{tac.conversionBoostPct}% Conv Lift</span>
                        <span className="text-[#183A27] font-semibold">{tac.cacImpactPct > 0 ? `+${tac.cacImpactPct}% CAC` : `${tac.cacImpactPct}% CAC`}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: $100M GRAND SLAM OFFER PORTFOLIO READINESS */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
              Offer Optimization Portfolio Readiness (from Offers tab):
            </label>
            <span className="text-xs font-mono text-[var(--accent)] font-bold">
              {catalog.filter(i => i.isActive).length} Active Offers
            </span>
          </div>

          <div className="space-y-2">
            {catalog.map(item => {
              const hormozi = calculateHormoziOfferScore(item);
              const assignedAvatar = TARGET_AVATARS.find(a => a.id === item.targetAvatarId);

              return (
                <div
                  key={item.id}
                  className="p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[var(--ink)]">{item.name}</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/20">
                        ${item.price} • {item.type.toUpperCase()}
                      </span>
                      {item.isActive && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/30">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-1 break-words">
                      Target Market: <span className="font-bold text-[var(--ink)]">{assignedAvatar?.name || 'All Segments'}</span> • {item.tangibleOutcome || item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <span className="text-xs font-black font-mono text-[var(--accent)] block">
                        Offer Score: {hormozi.score} / 10
                      </span>
                      <span className="text-xs text-[var(--ink-muted)] block">{hormozi.grade}</span>
                    </div>
                    <button
                      onClick={() => onNavigateTab && onNavigateTab('Offers')}
                      className="p-2 rounded-lg bg-[var(--surface)] hover:bg-[#E0F4ED] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)] transition-colors"
                      title="Customize this offer in Offers"
                    >
                      <ExternalLink size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: RISK-REVERSAL GUARANTEES */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Risk-Reversal Guarantee (Select closing reassurance):
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {GUARANTEE_OPTIONS.map(guar => {
              const isSelected = activeGuaranteeId === guar.id;
              return (
                <div
                  key={guar.id}
                  onClick={() => setActiveGuaranteeId(guar.id)}
                  className={`p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{guar.name}</span>
                    {isSelected && <CheckCircle2 size={13} className="text-[var(--accent)]" />}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">{guar.description}</p>
                  <span className="text-xs font-mono text-[var(--accent)] font-bold block mt-1.5">
                    +{guar.conversionImpact}% Lift
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 7 - DELIVERING A WORLD-CLASS EXPERIENCE (AFTER)
  // ---------------------------------------------------------------------------
  const renderBlock7WorldClassExperience = () => {
    const cxOverhead = activeExperienceTactics.reduce((s, id) => s + (CUSTOMER_EXPERIENCE_OPTIONS.find(c => c.id === id)?.monthlyCost || 0), 0);

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <HeartHandshake size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 7 • After
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Delivering A World-Class Experience
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
            {activeExperienceTactics.length} Experience Levers Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib Law: Don't just fulfill an order—create an intentional wow experience. Turn new buyers into an excited tribe, accelerate time-to-value, eliminate buyer's remorse, and build long-term retention.
        </p>

        {/* Quick KPI Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs">
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Churn Reduction:</span>
            <span className="font-mono font-bold text-[var(--accent)]">-{phase3Metrics.churnReductionPct}% Drop</span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Retention Lift:</span>
            <span className="font-mono font-bold text-[#183A27]">+{phase3Metrics.totalLtvBoostPct}% Retained</span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Monthly CX Overhead:</span>
            <span className="font-mono font-bold text-[var(--ink)]">${cxOverhead}/mo</span>
          </div>
        </div>

        {/* SECTION 1: WORLD-CLASS EXPERIENCE OPTIONS */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Customer Experience Levers & Onboarding Commitments:
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {CUSTOMER_EXPERIENCE_OPTIONS.map(cx => {
              const isSelected = activeExperienceTactics.includes(cx.id);

              return (
                <div
                  key={cx.id}
                  onClick={() => {
                    setActiveExperienceTactics(prev =>
                      isSelected ? prev.filter(id => id !== cx.id) : [...prev, cx.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-[var(--ink)] block">{cx.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">
                        {cx.tagline}
                      </span>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">
                        {cx.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]/60 text-xs font-mono">
                    <span className="text-[var(--accent)] font-bold">
                      -{cx.churnReductionPct}% Churn • +{cx.retentionBoostPct}% Retention
                    </span>
                    <span className="font-bold text-[var(--ink)]">
                      {cx.monthlyCost > 0 ? `$${cx.monthlyCost}/mo` : '$0 Free'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 8 - INCREASING CUSTOMER LIFETIME VALUE (REPEAT BUSINESS)
  // ---------------------------------------------------------------------------
  const renderBlock8RepeatBusiness = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <RotateCcw size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 8 • After
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Increasing Customer Lifetime Value
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
            {activeRepeatTactics.length + activeTriggers.filter(t => t.startsWith('ret_')).length} Mechanisms Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib Law: The real profit is made on the back-end. Introduce upsells, cross-sells, ascensions, and replenishment triggers to continuously maximize customer lifetime value (LTV).
        </p>

        {/* Quick KPI Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs">
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Net LTV Expansion:</span>
            <span className="font-mono font-bold text-[var(--accent)]">+{phase3Metrics.totalLtvBoostPct}% LTV</span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Gross Margin Net Impact:</span>
            <span className="font-mono font-bold text-[#183A27]">
              {phase3Metrics.marginErosionPct > 0 ? `-${phase3Metrics.marginErosionPct}% Drag` : '+0.0% Stable'}
            </span>
          </div>
        </div>

        {/* SECTION 1: REPEAT BUSINESS TACTICS */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Tactics for Repeat Business & Ascension (Select active retention offers):
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {REPEAT_TACTICS.map(tac => {
              const isSelected = activeRepeatTactics.includes(tac.id);

              return (
                <div
                  key={tac.id}
                  onClick={() => {
                    setActiveRepeatTactics(prev =>
                      isSelected ? prev.filter(id => id !== tac.id) : [...prev, tac.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{tac.name}</span>
                      <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">{tac.tagline}</span>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">{tac.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      +{tac.ltvBoostPct}% LTV
                    </span>
                    <span className="text-xs font-mono text-[#183A27]/80 block font-medium">
                      {tac.marginImpactPct > 0 ? `+${tac.marginImpactPct}% Margin` : `${tac.marginImpactPct}% Margin`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: AUTOMATED RETENTION TRIGGERS */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Automated Lifecycle Retention Triggers:
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {REPEAT_TRIGGERS.filter(t => t.category === 'Retention').map(trigger => {
              const isSelected = activeTriggers.includes(trigger.id);
              return (
                <div
                  key={trigger.id}
                  onClick={() => {
                    setActiveTriggers(prev =>
                      isSelected ? prev.filter(id => id !== trigger.id) : [...prev, trigger.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{trigger.name}</span>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 break-words">{trigger.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      +{trigger.ltvBoostPct}% LTV
                    </span>
                    {trigger.id === 'ret_vip_discounts' && (
                      <span className="text-xs font-mono text-[#183A27]/70 block mt-0.5">
                        -$120/mo • -6% Margin
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 9 - ORCHESTRATING REFERRALS (REFERRAL ENGINE)
  // ---------------------------------------------------------------------------
  const renderBlock9ReferralAdvocacy = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <Share2 size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 9 • After
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Orchestrating Referrals
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
            {activeReferralTactics.length + activeTriggers.filter(t => t.startsWith('adv_')).length} Channels Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib Law: Word of mouth is too important to leave to chance. Orchestrate and incentivize referrals through affiliates, joint ventures, co-marketing, and viral invitation loops.
        </p>

        {/* Quick KPI Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs">
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Blended CAC Drop:</span>
            <span className="font-mono font-bold text-[var(--accent)]">-{phase3Metrics.totalCacReductionPct}% CAC</span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Viral K-Factor:</span>
            <span className="font-mono font-bold text-[var(--accent)]">x{phase3Metrics.viralKFactor} Multiplier</span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2">
            <span className="text-[var(--ink-muted)]">Monthly Referral Spend:</span>
            <span className="font-mono font-bold text-[var(--ink)]">${phase3Metrics.monthlyCost}/mo</span>
          </div>
        </div>

        {/* SECTION 1: REFERRAL & PARTNERSHIP TACTICS */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Tactics for Stimulating Referrals (Select active advocacy programs):
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {REFERRAL_TACTICS.map(tac => {
              const isSelected = activeReferralTactics.includes(tac.id);

              return (
                <div
                  key={tac.id}
                  onClick={() => {
                    setActiveReferralTactics(prev =>
                      isSelected ? prev.filter(id => id !== tac.id) : [...prev, tac.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{tac.name}</span>
                      <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">{tac.tagline}</span>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-snug break-words">{tac.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      -{tac.cacReductionPct}% CAC
                    </span>
                    <span className="text-xs font-mono text-[#183A27]/80 block font-medium">
                      ${tac.monthlyCost}/mo
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: REFERRAL TRIGGERS */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Automated Referral & Advocacy Loops:
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {REPEAT_TRIGGERS.filter(t => t.category === 'Advocacy').map(trigger => {
              const isSelected = activeTriggers.includes(trigger.id);
              return (
                <div
                  key={trigger.id}
                  onClick={() => {
                    setActiveTriggers(prev =>
                      isSelected ? prev.filter(id => id !== trigger.id) : [...prev, trigger.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{trigger.name}</span>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 break-words">{trigger.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      -{trigger.cacReductionPct}% CAC
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Phase 3 Drawback & Fatigue Warning Banner */}
        {phase3Metrics.hasFatigueWarning && (
          <div className="p-3.5 bg-[#E1E7E4] border-2 border-[#183A27]/20 rounded-xl space-y-1">
            <div className="flex items-center gap-2 text-[#183A27] font-bold text-xs">
              <AlertTriangle size={15} className="text-[#183A27]" />
              <span>Customer Attention & Margin Consideration Active</span>
            </div>
            <p className="text-xs text-[#183A27]/90 leading-relaxed break-words">
              You have {phase3Metrics.triggerCount} retention & referral mechanisms running simultaneously. Customers report communication fatigue. Furthermore, combined programs create <span className="font-bold text-[#183A27]">-${phase3Metrics.monthlyCost}/mo in recurring overhead</span> and adjust margins by <span className="font-bold text-[#183A27]">-{phase3Metrics.marginErosionPct}%</span>.
            </p>
            <p className="text-xs text-[#183A27] font-semibold pt-1">
              Allan Dib recommendation: Focus on 1–2 mechanisms that directly match your product type and customer dynamics.
            </p>
          </div>
        )}
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 9 - STRATEGIC FUNNEL BALANCE & HEALTH
  // ---------------------------------------------------------------------------
  const renderStrategicSummary = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[var(--accent)]">
              <ShieldCheck size={16} />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Full-Funnel Alignment
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Allan Dib Strategic Health
              </h4>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--accent)]">
            Month {gameState.turn}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 1 (Before — Attract):</span>
            <span className="font-mono font-bold text-[#429E69]">{strategicPoints.beforeScore} Pts</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 2 (During — Convert):</span>
            <span className="font-mono font-bold text-[#2D6A4F]">{strategicPoints.duringScore} Pts</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 3 (After — Retain):</span>
            <span className="font-mono font-bold text-[#183A27]">{strategicPoints.afterScore} Pts</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 4 (Scale — The Machine):</span>
            <span className="font-mono font-bold text-[#52B788]">{strategicPoints.scaleScore} Pts</span>
          </div>
          <div className="pt-2 border-t border-[var(--border)] flex justify-between items-center text-xs font-bold">
            <span className="text-[var(--ink)]">Total Strategic Focus:</span>
            <span className="font-mono text-[var(--accent)]">
              {strategicPoints.totalScore} / 20 Points
            </span>
          </div>
        </div>

        {strategicPoints.isOverextended ? (
          <div className="p-2.5 bg-[#E1E7E4] border border-[#183A27]/20 rounded-xl text-xs text-[#183A27] leading-snug">
            <span className="font-bold">Overextension Notice:</span> -{strategicPoints.efficiencyPenaltyPct}% execution efficiency due to spreading team across too many channels and triggers.
          </div>
        ) : strategicPoints.isSweetSpot ? (
          <div className="p-2.5 bg-[#E0F4ED] border border-[#429E69]/30 rounded-xl text-xs text-[#183A27] leading-snug font-medium">
            <span className="font-bold">Sweet Spot Achieved:</span> 100% operational efficiency. Lean, targeted marketing execution with zero resource waste.
          </div>
        ) : (
          <div className="p-2.5 bg-[#E0F4ED]/60 border border-[#429E69]/20 rounded-xl text-xs text-[#183A27] leading-snug">
            <span className="font-bold">Building Foundation:</span> Target 15–20 points for complete full-funnel coverage.
          </div>
        )}
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 10 - AUTONOMOUS MARKETING WORKFLOWS (SCALE)
  // ---------------------------------------------------------------------------
  const renderBlock10MarketingAutomationWorkflows = () => {
    const categories: ('All' | 'Lead Qualification' | 'Nurture & Retargeting' | 'Retention & Win-Back' | 'Referral & Attribution')[] = [
      'All',
      'Lead Qualification',
      'Nurture & Retargeting',
      'Retention & Win-Back',
      'Referral & Attribution'
    ];

    const filteredWorkflows = activeWorkflowCategoryFilter === 'All'
      ? MARKETING_AUTOMATION_WORKFLOWS
      : MARKETING_AUTOMATION_WORKFLOWS.filter(w => w.category === activeWorkflowCategoryFilter);

    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl p-5 shadow-[0_4px_0_var(--border)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] text-[var(--accent)] border border-[#429E69]/30 flex items-center justify-center font-bold">
              <Cpu size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  Card 10 • Scale
                </span>
                <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                  Autonomous Marketing Workflows & Technology Infrastructure
                </h4>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">
                The Marketing Machine: Deploy automated qualification triggers, behavioral nurture retargeting, and proactive churn radar that execute 24/7 without founder intervention.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
              {activeWorkflows.length} / {MARKETING_AUTOMATION_WORKFLOWS.length} Active Workflows
            </span>
          </div>
        </div>

        {/* Quick KPI Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              Reclaimed Founder Time
            </span>
            <span className="text-sm font-black font-mono text-[var(--accent)]">
              +{phase4Metrics.reclaimedHours} hrs/mo
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              Workflow Velocity Boost
            </span>
            <span className="text-sm font-black font-mono text-[#183A27]">
              +{phase4Metrics.velocityBoostPct}%
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              Proactive Churn Mitigated
            </span>
            <span className="text-sm font-black font-mono text-[var(--accent)]">
              -{phase4Metrics.workflowChurnReductionPct}%
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              Infrastructure Upkeep
            </span>
            <span className="text-sm font-black font-mono text-[var(--ink)]">
              ${phase4Metrics.monthlyCost}/mo
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveWorkflowCategoryFilter(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeWorkflowCategoryFilter === cat
                  ? 'bg-[var(--accent)] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Workflows Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredWorkflows.map(wf => {
            const isSelected = activeWorkflows.includes(wf.id);
            const reqStat = wf.statRequirement;
            const founderStatLevel = reqStat ? (effectiveStats[reqStat.stat] || 1) : 99;
            const meetsStat = !reqStat || founderStatLevel >= reqStat.min;

            return (
              <div
                key={wf.id}
                onClick={() => {
                  setActiveWorkflows(prev =>
                    isSelected ? prev.filter(id => id !== wf.id) : [...prev, wf.id]
                  );
                }}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[var(--ink)] block">
                            {wf.name}
                          </span>
                          <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                            {wf.category}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">
                          {wf.tagline}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed pl-6 break-words">
                    {wf.description}
                  </p>

                  {reqStat && (
                    <div className="pl-6 flex items-center gap-2 text-xs font-mono">
                      <span className={`px-2 py-0.5 rounded border font-semibold flex items-center gap-1 ${
                        meetsStat
                          ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                          : 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20'
                      }`}>
                        {meetsStat ? <Check size={12} /> : <AlertTriangle size={12} />}
                        <span>Requires {reqStat.stat.toUpperCase()} ≥ {reqStat.min} (Current: {founderStatLevel})</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]/60 text-xs font-mono pl-6">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/20">
                      +{wf.reclaimedHoursMonthly}h focus
                    </span>
                    <span className="font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/20">
                      +{wf.executionVelocityBoostPct}% velocity
                    </span>
                    {wf.churnReductionPct > 0 && (
                      <span className="font-bold text-[#183A27] bg-[#F2FBF8] px-2 py-0.5 rounded border border-[#E1E7E4]">
                        -{wf.churnReductionPct}% churn
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-[var(--ink)]">
                    ${wf.monthlyCost}/mo
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 11 - DELEGATED LEADERSHIP & SPECIALIZED ROLES (SCALE)
  // ---------------------------------------------------------------------------
  const renderBlock11DelegatedLeadership = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl p-5 shadow-[0_4px_0_var(--border)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] text-[var(--accent)] border border-[#429E69]/30 flex items-center justify-center font-bold">
              <UserCheck size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  Card 11 • Scale
                </span>
                <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                  Delegated Leadership & Specialized Roles
                </h4>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                The Founder Escape Velocity: Transition from "Chief Everything Officer" to architect. Hand off operational ownership of entire framework phases to domain leaders to reclaim deep focus.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
              {delegatedRoles.length} / {TEAM_DELEGATION_ROLES.length} Leaders Delegated
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {TEAM_DELEGATION_ROLES.map(role => {
            const isAssigned = delegatedRoles.includes(role.id);
            const phaseLabel = role.responsiblePhases.map(p => p.toUpperCase()).join(' & ');

            return (
              <div
                key={role.id}
                onClick={() => {
                  setDelegatedRoles(prev =>
                    isAssigned ? prev.filter(id => id !== role.id) : [...prev, role.id]
                  );
                }}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                  isAssigned
                    ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">
                        {role.roleTitle}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">
                        {role.assignedSpecialistName}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${
                      isAssigned
                        ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/40'
                        : 'bg-[#F2FBF8] text-[#183A27] border-[#E1E7E4]'
                    }`}>
                      {isAssigned ? '● DELEGATED' : '○ FOUNDER RUN'}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    {role.description}
                  </p>

                  <div className="p-2 rounded-lg bg-[var(--bg)] border border-[var(--border)] space-y-1 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-[var(--ink-muted)]">Responsible Cards:</span>
                      <span className="font-bold text-[var(--ink)]">Phase {phaseLabel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--ink-muted)]">Velocity Lift:</span>
                      <span className="font-bold text-[var(--accent)]">x{role.executionVelocityMultiplier.toFixed(2)} Multiplier</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--ink-muted)]">Reclaimed Time:</span>
                      <span className="font-bold text-[#183A27]">+{role.reclaimedHours} Focus Hrs/mo</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]/60 text-xs">
                  <span className="text-xs font-mono text-[var(--ink-muted)]">
                    Monthly Retainer: <strong className="text-[var(--ink)]">${role.monthlySalary}</strong>/mo
                  </span>
                  <button
                    type="button"
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      isAssigned
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)]'
                    }`}
                  >
                    {isAssigned ? 'Assigned' : 'Delegate'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: BLOCK 12 - UNIT ECONOMICS & SCALABLE GROWTH ENGINE (SCALE)
  // ---------------------------------------------------------------------------
  const renderBlock12UnitEconomicsFlywheel = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl p-5 shadow-[0_4px_0_var(--border)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E0F4ED] text-[var(--accent)] border border-[#429E69]/30 flex items-center justify-center font-bold">
              <Gauge size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  Card 12 • Scale
                </span>
                <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                  Unit Economics & Scalable Growth Engine (The Flywheel)
                </h4>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                The Compounding Loop: Balance customer acquisition cost (CAC) against lifetime value (LTV). Compress capital recovery time so every closed deal immediately finances cold acquisition.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${
              phase4Metrics.isHealthyLtvCac
                ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                : 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20'
            }`}>
              {phase4Metrics.isHealthyLtvCac ? '🎯 Healthy LTV:CAC (≥ 3.5x)' : '⚠️ LTV:CAC Calibration Needed (< 3.5x)'}
            </span>
          </div>
        </div>

        {/* LTV:CAC Gauge & Payback Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[var(--bg)] border-2 border-[var(--border)]">
          {/* LTV:CAC Metric */}
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              LTV : CAC Ratio (Target ≥ 3.5x)
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-[#429E69]">
                {phase4Metrics.ltvCacRatio.toFixed(1)}x
              </span>
              <span className="text-xs font-mono text-[var(--ink-muted)]">
                Lifetime Value / Acquisition Cost
              </span>
            </div>
            <div className="h-2 w-full bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)]">
              <div
                className="h-full rounded-full transition-all duration-500 bg-[var(--accent)]"
                style={{ width: `${Math.min(100, (phase4Metrics.ltvCacRatio / 5.0) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              {phase4Metrics.ltvCacRatio >= 5.0
                ? 'Under-investing in cold acquisition; back-end margin is huge.'
                : phase4Metrics.ltvCacRatio >= 3.5
                ? 'Optimal scalable unit economics. Ready to pour fuel on ads.'
                : 'Unit economics too tight. Boost back-end repeat or referral loops.'}
            </p>
          </div>

          {/* Payback Period */}
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              CAC Capital Payback Period
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-[#2D6A4F]">
                {phase4Metrics.paybackDays} Days
              </span>
              <span className="text-xs font-mono text-[var(--ink-muted)]">
                (Compressed from 75d)
              </span>
            </div>
            <div className="h-2 w-full bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] rounded-full transition-all duration-500"
                style={{ width: `${Math.max(10, 100 - ((phase4Metrics.paybackDays / 75) * 100))}%` }}
              />
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              Cash recovery speed: Capital returns in {phase4Metrics.paybackDays} days to reinvest in subsequent rounds.
            </p>
          </div>

          {/* Gross Margin & Velocity Multiplier */}
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
              Compound Machine Velocity
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-[#183A27]">
                x{phase4Metrics.executionVelocityMultiplier.toFixed(2)}
              </span>
              <span className="text-xs font-mono text-[#183A27] font-bold">
                +{phase4Metrics.grossMarginBoostPct}% Margin
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] pt-2 leading-snug">
              Workflows and delegated leaders compound execution throughput across all active campaigns and marketing actions.
            </p>
          </div>
        </div>

        {/* Growth Engine Levers */}
        <div className="space-y-2 pt-1">
          <label className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider block">
            Capital Arbitrage & Cashflow Compounding Levers:
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SCALE_GROWTH_LEVERS.map(lever => {
              const isSelected = activeGrowthLevers.includes(lever.id);

              return (
                <div
                  key={lever.id}
                  onClick={() => {
                    setActiveGrowthLevers(prev =>
                      isSelected ? prev.filter(id => id !== lever.id) : [...prev, lever.id]
                    );
                  }}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-[#429E69] bg-[#E0F4ED]/50 text-[var(--ink)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[#429E69]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-[var(--accent)] focus:ring-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--ink)] block">
                          {lever.name}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                          {lever.category}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#183A27] block mt-0.5">
                        {lever.tagline}
                      </span>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">
                        {lever.description}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--accent)] block">
                      +{Math.round(lever.ltvMultiplierBoost * 100)}% LTV
                    </span>
                    <span className="text-xs font-mono text-[#2D6A4F] block">
                      -{lever.paybackDaysReduction}d payback
                    </span>
                    <span className="text-xs font-mono text-[var(--ink-muted)] block">
                      ${lever.monthlyCost}/mo
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // RENDER: PHASE 4 COMMAND CENTER (SCALE & AUTOMATION)
  // ---------------------------------------------------------------------------
  const renderPhase4CommandCenter = () => {
    return (
      <div className="space-y-6 animate-in fade-in duration-200">
        {/* Phase 4 Banner */}
        <div className="p-4 bg-[var(--surface)] border-2 border-[#429E69]/30 rounded-2xl shadow-[0_4px_0_var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                Phase 4 (Scale) • The Marketing Machine
              </span>
              <span className="text-xs font-bold text-[var(--ink)]">
                Autonomous Workflows, Delegated Leadership & Unit Economics Flywheel
              </span>
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              Allan Dib Scale Secret: A real business is a machine that works without you. Connect Cards 1–9 into autonomous workflows, hand off cards to specialized leaders, and compound back-end profits into unstoppable top-of-funnel acquisition.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
              +{phase4Metrics.reclaimedHours}h Reclaimed • x{phase4Metrics.executionVelocityMultiplier.toFixed(2)} Velocity • {phase4Metrics.ltvCacRatio.toFixed(1)}x LTV:CAC
            </span>
          </div>
        </div>

        {/* The 3 Scale Cards */}
        <div className="flex flex-col space-y-6 w-full">
          <div className="w-full">{renderBlock10MarketingAutomationWorkflows()}</div>
          <div className="w-full">{renderBlock11DelegatedLeadership()}</div>
          <div className="w-full">{renderBlock12UnitEconomicsFlywheel()}</div>
          <div className="w-full">{renderStrategicSummary()}</div>
        </div>

        {/* Phase 4 Navigation Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
          <button
            onClick={() => setActivePhase('after')}
            className="px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)] rounded-xl font-bold text-xs flex items-center gap-2 transition-all"
          >
            <ArrowLeft size={15} />
            <span>Back to Phase 3 (Retain)</span>
          </button>
          <button
            onClick={() => setActivePhase('all')}
            className="px-5 py-2.5 bg-[var(--ink)] hover:bg-[#183A27] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <span>View Complete Canvas (All 4 Phases)</span>
            <Layers size={15} />
          </button>
        </div>
      </div>
    );
  };

  // ---------------------------------------------------------------------------
  // MAIN VIEWPORT RENDER
  // ---------------------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* 20-POINT STRATEGIC FOCUS METER & TOP BANNER */}
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                Allan Dib Framework
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                Focus beats breadth • Optimal target: 20 Points
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] font-poppins mt-1">
              Lead Engine Plan — Marketing Framework & Strategic Levers
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <span className={`text-xl font-black font-mono ${
                  strategicPoints.isSweetSpot ? 'text-[#429E69]' :
                  strategicPoints.isOverextended ? 'text-[#183A27]' : 'text-[#2D6A4F]'
                }`}>
                  {strategicPoints.totalScore}
                </span>
                <span className="text-xs font-mono font-bold text-[var(--ink-muted)]">/ 20 Pts</span>
              </div>
              <span className={`text-xs font-mono font-bold block ${
                strategicPoints.isSweetSpot ? 'text-[#429E69]' :
                strategicPoints.isOverextended ? 'text-[#183A27]' : 'text-[#2D6A4F]'
              }`}>
                {strategicPoints.isSweetSpot ? '🎯 OPTIMAL FOCUS' :
                 strategicPoints.isOverextended ? '⚠️ OVEREXTENDED' : 'IN PROGRESS'}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar (Color changes if overextended) */}
        <div className="space-y-1">
          <div className="h-3 w-full bg-[var(--bg)] rounded-full overflow-hidden border border-[var(--border)] relative">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                strategicPoints.isSweetSpot ? 'bg-[var(--accent)]' :
                strategicPoints.isOverextended ? 'bg-[#183A27]' : 'bg-[#2D6A4F]'
              }`}
              style={{ width: `${Math.min(100, (strategicPoints.totalScore / 20) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-mono text-[var(--ink-muted)]">
            <span>0 Pts</span>
            <span className="font-bold text-[#183A27]">Sweet Spot: 15–20 Pts</span>
            <span>20+ Overextended</span>
          </div>
        </div>

        {/* Overextension Warning Banner */}
        {strategicPoints.isOverextended && (
          <div className="p-3 bg-[#E1E7E4] border-2 border-[#183A27]/20 rounded-xl flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
            <div className="text-xs text-[#183A27] leading-relaxed">
              <span className="font-bold">Overextension Penalty Active:</span> You have allocated {strategicPoints.totalScore} points (exceeding the 20-point sweet spot). Attempting to do everything at once dilutes marketing focus. Current penalty: <span className="font-bold text-[#183A27]">-{strategicPoints.efficiencyPenaltyPct}% execution efficiency</span> and <span className="font-bold text-[#183A27]">+${strategicPoints.operationalDragDollars}/mo in operational friction</span>.
            </div>
          </div>
        )}
      </div>

      {/* CAMPAIGN CONTEXT BAR (When opened in Campaign Canvas) */}
      {campaignContext && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] rounded-2xl">
          <div className="flex items-center gap-3">
            {campaignContext.onBackToTable && (
              <button
                onClick={campaignContext.onBackToTable}
                className="px-3 py-2 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-muted)] text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 transition-all shadow-xs shrink-0"
              >
                <ArrowLeft size={14} />
                <span>Campaigns Table</span>
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  Full Canvas Lead Engine
                </span>
                <h3 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                  {campaignContext.campaignName}
                </h3>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-1 flex items-center gap-1.5">
                <Target size={13} className="text-[var(--accent)] shrink-0" />
                <span className="font-bold text-[var(--ink)]">Campaign Objective:</span>
                <span>{campaignContext.campaignObjective}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 flex items-center gap-1.5">
              <Layers size={13} />
              <span>Full Canvas Mode (All 3 Phases & 9 Cards Active)</span>
            </span>
          </div>
        </div>
      )}

      {/* PHASE NAVIGATION TOGGLE (ALL / BEFORE / DURING / AFTER) */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-1.5 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] rounded-2xl">
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          <button
            onClick={() => setActivePhase('all')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'all'
                ? 'bg-[var(--ink)] text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <Layers size={14} />
            <span>Full Canvas (All 9 Cards)</span>
          </button>

          <button
            onClick={() => setActivePhase('before')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'before'
                ? 'bg-[var(--accent)] text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 text-white text-xs font-mono font-black flex items-center justify-center">1</span>
            <span>Phase 1: BEFORE (Attract)</span>
            <span className="text-xs font-mono opacity-80">({strategicPoints.beforeScore} pts)</span>
          </button>

          <button
            onClick={() => setActivePhase('during')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'during'
                ? 'bg-[#2D6A4F] text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 text-white text-xs font-mono font-black flex items-center justify-center">2</span>
            <span>Phase 2: DURING (Capture & Convert)</span>
            <span className="text-xs font-mono opacity-80">({strategicPoints.duringScore} pts)</span>
          </button>

          <button
            onClick={() => setActivePhase('after')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'after'
                ? 'bg-[#183A27] text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 text-white text-xs font-mono font-black flex items-center justify-center">3</span>
            <span>Phase 3: AFTER (Retain)</span>
            <span className="text-xs font-mono opacity-80">({strategicPoints.afterScore} pts)</span>
          </button>

          <button
            onClick={() => setActivePhase('scale')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'scale'
                ? 'bg-[#52B788] text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 text-white text-xs font-mono font-black flex items-center justify-center">4</span>
            <span>Phase 4: SCALE (The Machine)</span>
            <span className="text-xs font-mono opacity-80">({strategicPoints.scaleScore} pts)</span>
          </button>
        </div>

        <div className="flex items-center gap-2 pr-2">
          <span className="text-xs font-mono text-[var(--ink-muted)]">
            Total: <span className="font-bold text-[var(--ink)]">{strategicPoints.totalScore}</span>/20 Pts
          </span>
        </div>
      </div>

      {/* DYNAMIC PHASE CONTENT */}
      {(() => {
        if (activePhase === 'before') {
          return (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Segment Strategic Control Bar */}
              <div className="p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                      Phase 1 (Before) • Prospect Attraction
                    </span>
                    <span className="text-xs font-bold text-[var(--ink)]">
                      Multi-Segment Coordination Hub
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Targeting <span className="font-bold text-[var(--ink)]">{selectedAvatarIds.length} segments</span> independently with dedicated hooks, messaging frameworks, and channel mixes.
                  </p>
                </div>

                {/* Quick Segment Switcher Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                  <span className="text-xs uppercase font-bold text-[var(--ink-muted)] shrink-0 mr-1">Active:</span>
                  {selectedAvatarIds.map(id => {
                    const avatar = TARGET_AVATARS.find(a => a.id === id);
                    if (!avatar) return null;
                    const isActive = activeAvatarTab === id;
                    const conf = avatarConfigs[id];
                    return (
                      <button
                        key={id}
                        onClick={() => setActiveAvatarTab(id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                          isActive
                            ? 'bg-[var(--ink)] text-white shadow-sm'
                            : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <span>{avatar.generation}</span>
                        <span className={`px-1.5 py-0.5 rounded-full text-xs font-mono ${
                          isActive ? 'bg-[#429E69] text-white font-extrabold' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}>
                          {conf?.activeChannels?.length || 0}ch
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock1TargetMarket()}</div>
                <div className="w-full">{renderBlock2Message()}</div>
                <div className="w-full">{renderBlock3ActiveChannels()}</div>
              </div>

              {/* Navigation to Phase 2 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
                <div className="text-xs text-[var(--ink-muted)]">
                  <span className="font-bold text-[var(--ink)]">Step 1 Complete:</span> Your target market avatars, messages, and traffic channels are defined in full-width rows.
                </div>
                <button
                  onClick={() => setActivePhase('during')}
                  className="px-5 py-2.5 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
                >
                  <span>Proceed to Phase 2: DURING (Capture & Convert)</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        }

        if (activePhase === 'during') {
          return (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Phase 2 (DURING) Command Center Header */}
              <div className="p-4 bg-[var(--surface)] border-2 border-[#2D6A4F]/30 rounded-2xl shadow-[0_4px_0_var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                      Phase 2 (During) • Lead Capture, Nurturing & Conversion
                    </span>
                    <span className="text-xs font-bold text-[var(--ink)]">
                      The Conversion Engine: Turn Cold Inbound Traffic into High-Paying Customers
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Allan Dib Law: Don't sell immediately to cold traffic. Capture leads with compelling lead magnets, systematically nurture trust with unselfish value content, and close with friction-free guarantees.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                    {activeLeadMagnets.length} Magnets • {nurtureResonance.score}% Resonance • {activeConversionTactics.length} Closing Levers
                  </span>
                </div>
              </div>

              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock4LeadCapture()}</div>
                <div className="w-full">{renderBlock5LeadNurture()}</div>
                <div className="w-full">{renderBlock6OfferPortfolio()}</div>
              </div>

              {/* Navigation between Phase 1, Phase 2, and Phase 3 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
                <button
                  onClick={() => setActivePhase('before')}
                  className="px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)] rounded-xl font-bold text-xs flex items-center gap-2 transition-all"
                >
                  <ArrowLeft size={15} />
                  <span>Back to Phase 1 (Attract)</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePhase('all')}
                    className="px-4 py-2 bg-[var(--bg)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)] rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <Layers size={13} />
                    <span>View All 9 Cards</span>
                  </button>
                  <button
                    onClick={() => setActivePhase('after')}
                    className="px-5 py-2.5 bg-[#183A27] hover:bg-[#2D6A4F] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                  >
                    <span>Proceed to Phase 3: AFTER (Retain & Multiply)</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        }

        if (activePhase === 'after') {
          return (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Phase 3 (AFTER) Command Center Header */}
              <div className="p-4 bg-[var(--surface)] border-2 border-[#183A27]/30 rounded-2xl shadow-[0_4px_0_var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                      Phase 3 (After) • Deliver & Profit
                    </span>
                    <span className="text-xs font-bold text-[var(--ink)]">
                      Customer Experience, Lifetime Value Expansion & Referral Multiplication
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Allan Dib Law: The real profits are made on the back-end. World-class onboarding eliminates remorse, ascensions and triggers maximize lifetime value, and automated advocacy loops engineer scalable viral growth.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                    {activeExperienceTactics.length} CX Levers • +{phase3Metrics.totalLtvBoostPct}% LTV • -{phase3Metrics.churnReductionPct}% Churn • -{phase3Metrics.totalCacReductionPct}% CAC
                  </span>
                </div>
              </div>

              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock7WorldClassExperience()}</div>
                <div className="w-full">{renderBlock8RepeatBusiness()}</div>
                <div className="w-full">{renderBlock9ReferralAdvocacy()}</div>
                <div className="w-full">{renderStrategicSummary()}</div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
                <button
                  onClick={() => setActivePhase('during')}
                  className="px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)] rounded-xl font-bold text-xs flex items-center gap-2 transition-all"
                >
                  <ArrowLeft size={15} />
                  <span>Back to Phase 2 (Convert)</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePhase('scale')}
                    className="px-4 py-2 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
                  >
                    <span>Advance to Phase 4 (Scale)</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    onClick={() => setActivePhase('all')}
                    className="px-5 py-2.5 bg-[var(--ink)] hover:bg-[#183A27] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                  >
                    <span>Full Canvas</span>
                    <Layers size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        }

        if (activePhase === 'scale') {
          return renderPhase4CommandCenter();
        }

        // FULL ROW-BASED CANVAS: Divided by rows, each card taking full width
        return (
          <div className="space-y-10 animate-in fade-in duration-200 w-full">
            {/* Row Group 1: BEFORE — My Target -> The Message -> Media */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#429E69]/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#E0F4ED] text-[#183A27] font-mono font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      BEFORE • Attract Prospects
                    </h3>
                    <span className="text-xs font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: My Target (Card 1) → The Message (Card 2) → Media (Card 3)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27]">
                  {strategicPoints.beforeScore} Pts
                </span>
              </div>
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock1TargetMarket()}</div>
                <div className="w-full">{renderBlock2Message()}</div>
                <div className="w-full">{renderBlock3ActiveChannels()}</div>
              </div>
            </div>

            {/* Pipeline Stage Transition 1 -> 2 */}
            <div className="flex items-center justify-center py-1">
              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border-2 border-[var(--border)] text-xs font-mono text-[var(--ink-muted)] font-bold shadow-xs">
                <span>Leads Flow into Capture & Nurture</span>
                <ArrowRight size={13} className="text-[var(--accent)]" />
              </div>
            </div>

            {/* Row Group 2: DURING — Lead Capture Mechanism -> Lead Nurturing Strategy -> Conversion Mechanism */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#2D6A4F]/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#E0F4ED] text-[#183A27] font-mono font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      DURING • Capture & Convert
                    </h3>
                    <span className="text-xs font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: Lead Capture (Card 4) → Lead Nurturing (Card 5) → Sales Conversion (Card 6)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27]">
                  {strategicPoints.duringScore} Pts
                </span>
              </div>
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock4LeadCapture()}</div>
                <div className="w-full">{renderBlock5LeadNurture()}</div>
                <div className="w-full">{renderBlock6OfferPortfolio()}</div>
              </div>
            </div>

            {/* Pipeline Stage Transition 2 -> 3 */}
            <div className="flex items-center justify-center py-1">
              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border-2 border-[var(--border)] text-xs font-mono text-[var(--ink-muted)] font-bold shadow-xs">
                <span>Paying Customers Flow into World-Class Delivery & Retention</span>
                <ArrowRight size={13} className="text-[var(--accent)]" />
              </div>
            </div>

            {/* Row Group 3: AFTER — World-Class Experience -> Repeat Business -> Referral Engine -> Strategic Alignment */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#183A27]/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#F2FBF8] text-[#183A27] font-mono font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      AFTER • Deliver & Profit (Retain & Multiply)
                    </h3>
                    <span className="text-xs font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: World-Class Experience (Card 7) → Increase Lifetime Value (Card 8) → Orchestrate Referrals (Card 9) → Strategic Health
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#F2FBF8] text-[#183A27]">
                  {strategicPoints.afterScore} Pts
                </span>
              </div>
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock7WorldClassExperience()}</div>
                <div className="w-full">{renderBlock8RepeatBusiness()}</div>
                <div className="w-full">{renderBlock9ReferralAdvocacy()}</div>
                <div className="w-full">{renderStrategicSummary()}</div>
              </div>
            </div>

            {/* Pipeline Stage Transition 3 -> 4 */}
            <div className="flex items-center justify-center py-1">
              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border-2 border-[var(--border)] text-xs font-mono text-[var(--ink-muted)] font-bold shadow-xs">
                <span>Back-End Profits & Retention Scale The Autonomous Flywheel</span>
                <ArrowRight size={13} className="text-[var(--accent)]" />
              </div>
            </div>

            {/* Row Group 4: SCALE — Autonomous Workflows -> Delegated Leadership -> Unit Economics Flywheel */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#429E69]/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#E0F4ED] text-[#183A27] font-mono font-bold text-xs flex items-center justify-center">
                    4
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      SCALE • The Marketing Machine & Autonomous Flywheel
                    </h3>
                    <span className="text-xs font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: Autonomous Workflows (Card 10) → Delegated Leadership (Card 11) → Unit Economics Flywheel (Card 12)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27]">
                  {strategicPoints.scaleScore} Pts
                </span>
              </div>
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock10MarketingAutomationWorkflows()}</div>
                <div className="w-full">{renderBlock11DelegatedLeadership()}</div>
                <div className="w-full">{renderBlock12UnitEconomicsFlywheel()}</div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* CALCULATOR MODAL */}
      {calculatorOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2">
                <Calculator size={18} className="text-[var(--accent)]" />
                <h4 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                  $0 Action Output & ROI Scaling Calculator
                </h4>
              </div>
              <button
                onClick={() => setCalculatorOpen(false)}
                className="text-[var(--ink-muted)] hover:text-[var(--ink)] font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[var(--ink-muted)]">
              Calculate the dynamic output multiplier of $0 cost marketing tactics based on your Founder Stats, assigned Team Specialists, and unlocked Software Tools.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[var(--ink-muted)] uppercase block mb-1">
                  Select $0 Action Strategy:
                </label>
                <select
                  value={calcSelectedStrategyId}
                  onChange={e => setCalcSelectedStrategyId(e.target.value)}
                  className="w-full bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs p-2 text-[var(--ink)] font-bold"
                >
                  {ZERO_COST_STRATEGIES.map(strat => (
                    <option key={strat.id} value={strat.id}>
                      {strat.name} ({strat.baseMetricType})
                    </option>
                  ))}
                </select>
              </div>

              {(() => {
                const strat = ZERO_COST_STRATEGIES.find(s => s.id === calcSelectedStrategyId) || ZERO_COST_STRATEGIES[0];
                const statVal = effectiveStats[strat.primaryStat] || 1;
                const statBonus = 1 + (statVal * 0.05); // +5% per stat
                const hasEligibleTeam = gameState.hiredTeam.some(id => strat.eligibleTeam.includes(id));
                const teamMod = hasEligibleTeam ? 1.35 : 1.0;
                const hasEligibleTool = gameState.unlockedTools.some(id => strat.eligibleTools.includes(id));
                const toolMod = hasEligibleTool ? 1.25 : 1.0;
                const finalOutput = Math.round(strat.baseValue * statBonus * teamMod * toolMod);

                return (
                  <div className="p-4 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Base Output:</span>
                      <span className="font-mono font-bold">{strat.baseValue} {strat.unit}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Founder {strat.primaryStat.toUpperCase()} Level ({statVal}):</span>
                      <span className="font-mono font-bold text-[#2D6A4F]">x{statBonus.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Team Specialist Assigned:</span>
                      <span className={`font-mono font-bold ${hasEligibleTeam ? 'text-[var(--accent)]' : 'text-slate-400'}`}>
                        {hasEligibleTeam ? 'x1.35 (+35%)' : 'None (x1.00)'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Software Tool Stack:</span>
                      <span className={`font-mono font-bold ${hasEligibleTool ? 'text-[var(--accent)]' : 'text-slate-400'}`}>
                        {hasEligibleTool ? 'x1.25 (+25%)' : 'None (x1.00)'}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[var(--border)] flex justify-between text-sm font-bold">
                      <span className="text-[var(--ink)]">Final Projected Output:</span>
                      <span className="font-mono text-[#183A27] font-black">{finalOutput.toLocaleString()} {strat.unit}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                onClick={() => {
                  setCalculatorOpen(false);
                  if (onNavigateTab) onNavigateTab('Tactics');
                }}
                className="flex-1 py-2.5 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 transition-colors"
              >
                <Zap size={14} />
                <span>Open Zero-Based Focus Engine</span>
              </button>
              <button
                onClick={() => setCalculatorOpen(false)}
                className="py-2.5 px-4 bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] rounded-xl text-xs font-bold shadow-sm transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
