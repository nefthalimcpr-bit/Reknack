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
  Briefcase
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
  REPEAT_TACTICS,
  REFERRAL_TACTICS,
  TargetAvatar,
  GuaranteeOption,
  SubsegmentPainPoint,
  ValueContentFormat,
  ConversionTacticOption,
  RepeatTacticOption,
  ReferralTacticOption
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
  onNavigateTab
}) => {
  // --- ACTIVE PHASE VIEW TOGGLE ('before' | 'during' | 'after' | 'all') ---
  const [activePhase, setActivePhase] = useState<'before' | 'during' | 'after' | 'all'>('before');

  // --- PHASE 1: MULTI-AVATAR TARGETING & INDEPENDENT MESSAGING ---
  // Allow targeting multiple generations/avatars independently.
  // Starts lean with active selectedSegments or single avatar to give the player room to experiment!
  const initialAvatarIds = useMemo(() => {
    return selectedSegments && selectedSegments.length > 0 ? selectedSegments : ['millennials'];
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

  // --- PHASE 2: DURING (Lead Capture, Nurturing & Closing Tactics) ---
  // Starts empty/lean so player starts at ~5/20 focus points and crafts their optimal balance!
  const [activeLeadMagnets, setActiveLeadMagnets] = useState<string[]>([]);
  const [activePainPointIds, setActivePainPointIds] = useState<string[]>(['pp_mil_1']);
  const [activeValueFormats, setActiveValueFormats] = useState<string[]>(['short_video']);
  const [contentTopics, setContentTopics] = useState<Record<string, string>>({});
  const [prioritySupportActive, setPrioritySupportActive] = useState<boolean>(false);
  const [activeConversionTactics, setActiveConversionTactics] = useState<string[]>(['ct_free_trial']);
  const [activeGuaranteeId, setActiveGuaranteeId] = useState<string>('guar_30day');

  // --- PHASE 3: AFTER (Repeat Business & Referral Engine Tactics) ---
  const [activeRepeatTactics, setActiveRepeatTactics] = useState<string[]>([]);
  const [activeReferralTactics, setActiveReferralTactics] = useState<string[]>([]);
  const [activeTriggers, setActiveTriggers] = useState<string[]>([]);
  const [touchedPainsHistory, setTouchedPainsHistory] = useState<string[]>([]);

  // Two-way synchronization with selectedSegments from parent
  useEffect(() => {
    if (selectedSegments && selectedSegments.length > 0) {
      setSelectedAvatarIds(selectedSegments);
      if (!selectedSegments.includes(activeAvatarTab)) {
        setActiveAvatarTab(selectedSegments[0]);
      }
    }
  }, [selectedSegments]);

  // Synchronize target segment with Growth Analytics Engine
  useEffect(() => {
    let segId = 'seg_88f92a1b-3c4d';
    if (activeAvatarTab === 'b2b') {
      segId = 'seg_77e81a0a-2b3c';
    } else if (activeAvatarTab === 'gen_x' || activeAvatarTab === 'gen_z' || activeAvatarTab === 'boomers') {
      segId = 'seg_99a03c2d-4e5f';
    }
    try {
      localStorage.setItem('lead_engine_target_segment', segId);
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

    // Phase 3 Points (Target: ~4-6 pts)
    const repeatScore = (activeRepeatTactics.length * 1.0) + (activeTriggers.filter(t => t.startsWith('ret_')).length * 0.5);
    const referralScore = (activeReferralTactics.length * 1.0) + (activeTriggers.filter(t => t.startsWith('adv_')).length * 0.5);
    const afterScore = repeatScore + referralScore;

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
    activeRepeatTactics,
    activeReferralTactics,
    activeTriggers
  ]);

  // Phase 3 Drawbacks & Recurring Overhead
  const phase3Overhead = useMemo(() => {
    let monthlyCost = 0;
    let marginErosionPct = 0;

    // Active repeat tactics overhead
    activeRepeatTactics.forEach(tId => {
      const tac = REPEAT_TACTICS.find(t => t.id === tId);
      if (tac) marginErosionPct += tac.marginImpactPct;
    });

    // Active referral tactics overhead
    activeReferralTactics.forEach(tId => {
      const tac = REFERRAL_TACTICS.find(t => t.id === tId);
      if (tac) monthlyCost += tac.monthlyCost;
    });

    // Trigger overhead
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

    const totalAfterMechanisms = activeRepeatTactics.length + activeReferralTactics.length + activeTriggers.length;
    const hasFatigueWarning = totalAfterMechanisms >= 4;

    return {
      monthlyCost,
      marginErosionPct: Math.round(marginErosionPct * 10) / 10,
      hasFatigueWarning,
      triggerCount: totalAfterMechanisms
    };
  }, [activeRepeatTactics, activeReferralTactics, activeTriggers]);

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
        color: 'text-amber-700 bg-amber-500/10 border-amber-500/20',
        advice: 'Select at least 1 Subsegment Pain Point and 1 Value Content Format to begin nurturing prospects with authoritative goodwill.'
      };
    }

    if (totalResonance >= 90) {
      return {
        rating: '🏆 High Authority & Value Resonance',
        score: totalResonance,
        color: 'text-emerald-700 bg-emerald-500/10 border-emerald-500/20',
        advice: `Outstanding match! Your chosen value formats address critical frictions with high audience resonance${freshnessBonus ? ' and a +15% Untouched Pain Freshness Bonus' : ''}.`
      };
    } else if (totalResonance >= 70) {
      return {
        rating: '🎯 Solid Educational Goodwill',
        score: totalResonance,
        color: 'text-blue-700 bg-blue-500/10 border-blue-500/20',
        advice: 'Good full-funnel nurturing. Add dedicated topic headlines or activate priority human support to push toward peak resonance.'
      };
    } else {
      return {
        rating: '⚡ Developing Nurture Funnel',
        score: totalResonance,
        color: 'text-amber-700 bg-amber-500/10 border-amber-500/20',
        advice: 'Consider matching content formats to the specific consumption preferences of your active demographic.'
      };
    }
  }, [activePainPointIds, activeValueFormats, activeAvatarTab, touchedPainsHistory, prioritySupportActive]);

  // Helper to toggle avatar in target portfolio
  const handleToggleAvatar = (id: string) => {
    if (selectedAvatarIds.includes(id)) {
      if (selectedAvatarIds.length === 1) return; // keep at least 1 segment
      const updated = selectedAvatarIds.filter(a => a !== id);
      setSelectedAvatarIds(updated);
      if (setSelectedSegments) setSelectedSegments(updated);
      if (activeAvatarTab === id) {
        setActiveAvatarTab(updated[0]);
      }
    } else {
      const updated = [...selectedAvatarIds, id];
      setSelectedAvatarIds(updated);
      if (setSelectedSegments) setSelectedSegments(updated);
      setActiveAvatarTab(id);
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
        label: '⚠️ Demographic Mismatch',
        description: 'Boomers rarely convert via short-form dance reels or Discord servers.',
        badgeClass: 'bg-rose-500/10 text-rose-800 border-rose-500/30'
      };
    }
    if (avatar.id === 'b2b' && channel.id === 'tiktok_reels') {
      return {
        level: 'mismatch' as const,
        label: '⚠️ Weak Enterprise Fit',
        description: 'Enterprise procurement requires whitepapers and case studies over viral reels.',
        badgeClass: 'bg-amber-500/10 text-amber-800 border-amber-500/30'
      };
    }
    if (avatar.id === 'gen_z' && channel.id === 'direct_mail_phone') {
      return {
        level: 'mismatch' as const,
        label: '⚠️ High Gen Z Friction',
        description: 'Gen Z strongly resists unsolicited phone calls and physical mailers.',
        badgeClass: 'bg-rose-500/10 text-rose-800 border-rose-500/30'
      };
    }

    if (isDirectMatch) {
      return {
        level: 'natural' as const,
        label: '🔥 Natural Segment Affinity',
        description: `Directly matches ${avatar.generation}'s natural media consumption habits.`,
        badgeClass: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30'
      };
    }

    return {
      level: 'standard' as const,
      label: '✨ Standard Reach',
      description: 'Viable secondary channel with moderate reach potential.',
      badgeClass: 'bg-blue-500/10 text-blue-800 border-blue-500/20'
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
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700">
            {selectedAvatarIds.length} Segments Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Select all target demographic segments your business addresses. Each segment maintains an independent product assignment, unique message hook, and dedicated channel mix.
        </p>

        {/* Multi-Avatar Toggle Chips */}
        <div>
          <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1.5">
            Select Active Target Segments:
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
                      ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm'
                      : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                  <span>{avatar.generation}: {avatar.name}</span>
                  {isSelected && <CheckCircle2 size={13} className="text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overextension Warning if too many avatars selected */}
        {selectedAvatarIds.length >= 4 && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-2.5">
            <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="text-[11px] text-amber-900 leading-tight">
              <span className="font-bold">Focus Dilution Risk:</span> Target market discipline is the foundation of the 1-Page plan. Targeting 4+ distinct generations simultaneously fragments creative execution and ad spend.
            </div>
          </div>
        )}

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
                <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">{curAvatar.tagline}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Price Ceiling: &lt;${curAvatar.priceCeiling}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-800 border border-rose-500/20 font-semibold">
                  {Math.round(curAvatar.churnProbability * 100)}% Churn Risk
                </span>
              </div>
            </div>

            {/* Core Pain Point vs Desire */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-rose-500/5 border border-rose-500/20 rounded-lg">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block mb-0.5">
                  Primary Pain Point / Frustration:
                </span>
                <p className="text-[11px] text-[var(--ink)] font-medium">
                  {curAvatar.primaryPainPoint}
                </p>
              </div>
              <div className="p-2.5 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-0.5">
                  Core Desire / Dream Outcome:
                </span>
                <p className="text-[11px] text-[var(--ink)] font-medium">
                  {curAvatar.coreDesire}
                </p>
              </div>
            </div>

            {/* Assigned Catalog Product Selector */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider">
                  Assigned Core Offer / Product for {curAvatar.generation}:
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-blue-600 font-semibold">
                    Unit Price: ${assignedProduct?.price || 0}
                  </span>
                  <button
                    onClick={() => onNavigateTab && onNavigateTab('Offers')}
                    className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-0.5 underline"
                  >
                    <span>Configure in Offers</span>
                    <ExternalLink size={10} />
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
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500"
              >
                {catalog.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} (${item.price} • {item.type.toUpperCase()})
                  </option>
                ))}
              </select>
              {assignedProduct && assignedProduct.price > curAvatar.priceCeiling && (
                <div className="mt-1 text-[10px] text-amber-700 flex items-center gap-1 font-medium">
                  <AlertCircle size={11} className="shrink-0" />
                  <span>Warning: Product price (${assignedProduct.price}) exceeds {curAvatar.generation}'s price ceiling (${curAvatar.priceCeiling}). Consider payment plans or starter tier.</span>
                </div>
              )}
            </div>

            {/* Subsegments & Identified Pain Points linking to Lead Nurture */}
            <div className="p-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
                  <Flame size={12} className="text-amber-500" />
                  <span>Identified Subsegment Pain Points ({curAvatar.generation})</span>
                </span>
                <button
                  onClick={() => {
                    setActivePhase('during');
                  }}
                  className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <span>Address in Lead Nurture</span>
                  <ArrowRight size={11} />
                </button>
              </div>
              <p className="text-[10px] text-[var(--ink-muted)]">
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
                          ? 'border-blue-500 bg-blue-500/10 text-[var(--ink)]'
                          : 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-blue-600">{pp.subsegmentName}</span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono ${
                          isAddressedInNurture ? 'bg-blue-600 text-white' : 'bg-[var(--surface)] border border-[var(--border)]'
                        }`}>
                          {isAddressedInNurture ? 'Active in Nurture' : 'Click to Target'}
                        </span>
                      </div>
                      <p className="text-[10px] mt-1 font-medium leading-tight text-[var(--ink)]">
                        {pp.painPoint}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Segment Independence Summary Pills & Tab Navigation */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] text-[11px]">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--ink-muted)] font-bold uppercase">Linked Setup:</span>
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-800 rounded font-mono text-[10px]">
                  Hook: {curConfig.customHook ? 'Custom Written' : 'Default Angle'}
                </span>
                <span className="px-2 py-0.5 bg-purple-500/10 text-purple-800 rounded font-mono text-[10px]">
                  {curConfig.activeChannels.length} Channels Mobilized
                </span>
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('Target Market')}
                className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20"
              >
                <span>View Full Target Market & Insights Tab</span>
                <ArrowRight size={11} />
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
            <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-600">
              <MessageSquare size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 2 • Before
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                The Message
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-700">
            {valuePositioning}
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Allan Dib principle: Never market with a vague, generic message. Craft an unmistakable, highly specific hook for each segment that solves their exact friction.
        </p>

        {/* Global Positioning Angle Selector */}
        <div>
          <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1.5">
            Overarching Brand Value Positioning:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Discount/Urgency', 'Quality/Status', 'Convenience/Utility'] as const).map(pos => (
              <button
                key={pos}
                onClick={() => setValuePositioning(pos)}
                className={`p-2 rounded-xl border-2 text-xs font-bold text-center transition-all ${
                  valuePositioning === pos
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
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
            <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Craft Unique Message For Segment:
            </label>
            <span className="text-[10px] font-mono text-blue-600">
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
                      ? 'bg-blue-500/15 text-blue-800 border border-blue-500/30'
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
            <div className="p-2.5 bg-blue-500/5 border border-blue-500/20 rounded-xl flex items-start gap-2">
              <Sparkles size={14} className="text-blue-600 shrink-0 mt-0.5" />
              <div className="text-[11px] text-blue-900 leading-tight">
                <span className="font-bold">Segment Resonance Target:</span> For <span className="font-bold">{curAvatar.generation} ({curAvatar.name})</span>, target product is <span className="font-bold">{assignedProduct?.name || 'Core Offer'}</span>. Their dominant friction is <span className="italic font-medium">"{curAvatar.primaryPainPoint}"</span>.
              </div>
            </div>

            {/* Unique Headline / Hook Textarea */}
            <div>
              <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Unique Headline Hook for {curAvatar.generation}:
              </label>
              <textarea
                rows={2}
                value={curConfig.customHook}
                onChange={e => handleUpdateAvatarConfig(curAvatar.id, { customHook: e.target.value })}
                placeholder={`e.g. How ${curAvatar.generation} solves ${curAvatar.primaryPainPoint} in minutes...`}
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs text-[var(--ink)] p-2.5 focus:outline-none focus:border-blue-500 leading-relaxed"
              />
            </div>

            {/* Messaging Framework Angle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Copywriting Framework Angle:
                </label>
                <select
                  value={curConfig.messageFramework}
                  onChange={e => handleUpdateAvatarConfig(curAvatar.id, {
                    messageFramework: e.target.value as AvatarConfig['messageFramework']
                  })}
                  className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500"
                >
                  <option value="Problem-Agitation-Solution">Problem-Agitation-Solution (PAS)</option>
                  <option value="Before-After-Bridge">Before-After-Bridge (BAB)</option>
                  <option value="Direct Outcome & Speed">Direct Outcome & Speed</option>
                  <option value="Authority & Risk-Reversal">Authority & Risk-Reversal</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                  Core Promise / Deliverable:
                </label>
                <input
                  type="text"
                  value={curConfig.corePromise}
                  onChange={e => handleUpdateAvatarConfig(curAvatar.id, { corePromise: e.target.value })}
                  placeholder="e.g. 10+ hours saved weekly with guaranteed SLA"
                  className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Segment Messaging Matrix */}
        <div className="space-y-2 pt-1 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
              Multi-Segment Messaging Matrix:
            </label>
            <span className="text-[10px] text-[var(--ink-muted)] font-mono">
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
                      ? 'border-blue-500/50 shadow-sm'
                      : 'border-[var(--border)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider">
                        {avatar.generation} ({avatar.name.split(' ')[0]})
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 bg-blue-500/10 text-blue-800 rounded">
                        Offer: {prod?.name || 'Core Product'}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-600 font-bold">
                      {conf?.messageFramework || 'PAS'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink)] italic font-serif">
                    "{conf?.customHook || avatar.tagline}"
                  </p>
                  {conf?.corePromise && (
                    <div className="text-[10px] text-[var(--ink-muted)] mt-1 flex items-center gap-1 font-sans">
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
            <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600">
              <Radio size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 3 • Before
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Media
              </h4>
            </div>
          </div>
          <button
            onClick={() => setCalculatorOpen(true)}
            className="px-2.5 py-1 bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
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
            <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Allocate Channels For Segment:
            </label>
            <span className="text-[10px] font-mono text-purple-600 font-bold">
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
                      ? 'bg-purple-500/15 text-purple-800 border border-purple-500/30'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span>{avatar.generation}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                    isActive ? 'bg-purple-600 text-white' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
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
            <span className={`font-mono font-bold text-[11px] ${
              activeChannelsForCur.length >= 2 && activeChannelsForCur.length <= 4
                ? 'text-emerald-600'
                : activeChannelsForCur.length > 4
                ? 'text-amber-600'
                : 'text-blue-600'
            }`}>
              {activeChannelsForCur.length} of 4 Recommended
            </span>
          </div>
          <div className="w-full bg-[var(--surface-muted)] h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                activeChannelsForCur.length > 4 ? 'bg-amber-500' : 'bg-purple-600'
              }`}
              style={{ width: `${Math.min(100, (activeChannelsForCur.length / 4) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-[var(--ink-muted)]">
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

        {/* Channel Selection Grid (Independent per avatar) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
          {filteredChannels.map(channel => {
            const isAssigned = activeChannelsForCur.includes(channel.id);
            const affinity = getChannelAffinity(channel, curAvatar);

            return (
              <div
                key={channel.id}
                className={`p-3 rounded-xl border-2 transition-all space-y-2 ${
                  isAssigned
                    ? 'bg-purple-500/5 border-purple-500/40 shadow-sm'
                    : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-[var(--ink)]">
                        {channel.name}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)]">
                        {channel.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${affinity.badgeClass}`}>
                        {affinity.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--ink-muted)] mt-1 leading-snug">
                      {channel.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleToggleChannelForAvatar(curAvatar.id, channel.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
                      isAssigned
                        ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm'
                        : 'bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)]'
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

                <div className="flex items-center justify-between text-[10px] text-[var(--ink-muted)] pt-1 border-t border-[var(--border)]">
                  <span>Cost Profile: <span className="font-semibold text-[var(--ink)]">{channel.costProfile}</span></span>
                  <span className="font-mono text-[9px]">{affinity.description}</span>
                </div>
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
                      ? 'border-purple-500/50 shadow-sm'
                      : 'border-[var(--border)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[var(--ink)]">
                      {avatar.generation} ({avatar.name})
                    </span>
                    <span className="text-[10px] font-mono text-purple-600 font-bold">
                      {channels.length} Channels Assigned
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {channels.length === 0 ? (
                      <span className="text-[10px] text-amber-700 italic">No channels assigned yet. Click to select.</span>
                    ) : (
                      channels.map(chId => {
                        const ch = MARKETING_CHANNELS.find(c => c.id === chId);
                        if (!ch) return null;
                        return (
                          <span
                            key={chId}
                            className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-purple-500/10 text-purple-900 border border-purple-500/20"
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
          <div className="text-[11px] text-[var(--ink-muted)]">
            <span>Need low-budget organic channels?</span>
          </div>
          <button
            onClick={() => setCalculatorOpen(true)}
            className="text-xs text-purple-600 hover:text-purple-700 font-bold flex items-center gap-1 transition-colors"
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
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600">
              <Magnet size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 4 • During
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Lead Capture Mechanism
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-700">
            {activeLeadMagnets.length} Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Provide compelling value up-front in exchange for contact information. Don't expect cold traffic to purchase immediately.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {LEAD_MAGNET_OPTIONS.map(lm => {
            const isSelected = activeLeadMagnets.includes(lm.id);
            return (
              <div
                key={lm.id}
                onClick={() => {
                  setActiveLeadMagnets(prev =>
                    isSelected ? prev.filter(id => id !== lm.id) : [...prev, lm.id]
                  );
                }}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 text-[var(--ink)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}} // handled by parent div
                    className="mt-1 rounded text-amber-600 focus:ring-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[var(--ink)]">{lm.title}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-[var(--surface-muted)] text-[var(--ink-muted)] border border-[var(--border)]">
                        {lm.tag}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--ink-muted)] mt-0.5">{lm.description}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-amber-600 shrink-0">
                  +{lm.conversionBoost}% Conv
                </span>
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
            <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-600">
              <Mail size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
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
            <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
              <Flame size={12} className="text-amber-500" />
              <span>Target Market Pain Points to Address (Select active friction):</span>
            </label>
            <span className="text-[10px] font-mono text-blue-600 font-bold">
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
                      ? 'border-blue-500 bg-blue-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-blue-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-500/10 px-1.5 py-0.5 rounded">
                        {pain.subsegmentName}
                      </span>
                      {isUntouched ? (
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 border border-emerald-500/30">
                          +15% Freshness
                        </span>
                      ) : (
                        <span className="text-[9px] font-mono text-[var(--ink-muted)]">
                          Addressed
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-[var(--ink)] leading-snug">
                      {pain.painPoint}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] pt-1 border-t border-[var(--border)]/60">
                    <span className="text-[var(--ink-muted)]">Suggested Hook:</span>
                    <span className="font-semibold text-blue-600 truncate max-w-[160px]">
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
            <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={12} className="text-purple-500" />
              <span>Value Content Formats (Select what you are creating):</span>
            </label>
            <span className="text-[10px] font-mono text-purple-600 font-bold">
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
                      ? 'border-blue-600 bg-blue-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-blue-600 focus:ring-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--ink)]">{fmt.name}</span>
                        <span className="text-[9px] px-1 py-0.2 rounded font-mono bg-[var(--surface-muted)] text-[var(--ink-muted)] border border-[var(--border)]">
                          {fmt.tagline}
                        </span>
                      </div>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{fmt.valueDescription}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-mono font-bold text-blue-600 block">
                      {resonanceForCurAvatar}% Fit
                    </span>
                    <span className="text-[9px] font-mono text-[var(--ink-muted)] block">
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
              <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={12} className="text-blue-500" />
                <span>Content Topics & Angle Creation (Starts empty for customization):</span>
              </label>
              <span className="text-[10px] text-[var(--ink-muted)] italic">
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
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>{fmt.name}</span>
                      </span>
                      <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                        Format: {fmt.id}
                      </span>
                    </div>

                    <input
                      type="text"
                      value={currentTopic}
                      onChange={e => setContentTopics(prev => ({ ...prev, [fmtId]: e.target.value }))}
                      placeholder={`e.g. 5 expensive traps to avoid when ${fmt.tagline.toLowerCase()}...`}
                      className="w-full bg-[var(--bg)] border-2 border-[var(--border)] rounded-lg text-xs text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500 font-medium"
                    />

                    {suggestedHooks.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                          Suggested Angle:
                        </span>
                        {suggestedHooks.map((hook, hIdx) => (
                          <button
                            key={hIdx}
                            onClick={() => setContentTopics(prev => ({ ...prev, [fmtId]: hook }))}
                            className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-700 hover:bg-blue-500/20 border border-blue-500/20 font-medium transition-colors"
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
              className="mt-1 rounded text-blue-600 focus:ring-0"
            />
            <div>
              <label htmlFor="priority_support_toggle" className="text-xs font-bold text-[var(--ink)] cursor-pointer block">
                Priority Human Support & Concierge Onboarding during Lead Nurture
              </label>
              <p className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">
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
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600">
              <Package size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 6 • During
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Conversion Mechanism
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-700">
              {activeConversionTactics.length} Closing Tactics Active
            </span>
            <button
              onClick={() => onNavigateTab && onNavigateTab('Offers')}
              className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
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
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
            Tactics for Closing Customers (Select active conversion vehicles):
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {CONVERSION_TACTICS.map(tac => {
              const isSelected = activeConversionTactics.includes(tac.id);

              return (
                <div
                  key={tac.id}
                  onClick={() => {
                    setActiveConversionTactics(prev =>
                      isSelected ? prev.filter(id => id !== tac.id) : [...prev, tac.id]
                    );
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-purple-600 bg-purple-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-purple-600 focus:ring-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--ink)]">{tac.name}</span>
                        {tac.isPromotional && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-amber-500/20 text-amber-800 font-bold border border-amber-500/30">
                            Promotional
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{tac.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-purple-600 block">
                      +{tac.conversionBoostPct}% Conv
                    </span>
                    <span className="text-[9px] font-mono text-emerald-600 block">
                      {tac.cacImpactPct > 0 ? `+${tac.cacImpactPct}% CAC` : `${tac.cacImpactPct}% CAC`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: $100M GRAND SLAM OFFER PORTFOLIO READINESS */}
        <div className="space-y-2 pt-2 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
              $100M Grand Slam Offer Portfolio Readiness (from Offers tab):
            </label>
            <span className="text-[10px] font-mono text-emerald-600 font-bold">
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
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-700 font-bold">
                        ${item.price} • {item.type.toUpperCase()}
                      </span>
                      {item.isActive && (
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-700 font-bold">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-[var(--ink-muted)] mt-0.5">
                      Target Market: <span className="font-bold text-[var(--ink)]">{assignedAvatar?.name || 'All Segments'}</span> • {item.tangibleOutcome || item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <span className="text-xs font-black font-mono text-emerald-600 block">
                        Hormozi Score: {hormozi.score} / 10
                      </span>
                      <span className="text-[9px] text-[var(--ink-muted)] block">{hormozi.grade}</span>
                    </div>
                    <button
                      onClick={() => onNavigateTab && onNavigateTab('Offers')}
                      className="p-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)] transition-colors"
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
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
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
                      ? 'border-purple-600 bg-purple-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{guar.name}</span>
                    {isSelected && <CheckCircle2 size={13} className="text-purple-600" />}
                  </div>
                  <p className="text-[10px] text-[var(--ink-muted)] mt-1 leading-snug">{guar.description}</p>
                  <span className="text-[9px] font-mono text-purple-600 font-bold block mt-1.5">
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
  // RENDER: BLOCK 7 - REPEAT BUSINESS (AFTER) WITH TACTICS & MARGIN METRICS
  // ---------------------------------------------------------------------------
  const renderBlock7RepeatBusiness = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600">
              <RotateCcw size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 7 • After
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Repeat Business
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-700">
            {activeRepeatTactics.length + activeTriggers.filter(t => t.startsWith('ret_')).length} Mechanisms Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Increasing customer lifetime value (LTV). Choose focused repeat purchase tactics that fit your product delivery. Don't activate everything simultaneously—stacked discounts erode gross margins.
        </p>

        {/* SECTION 1: REPEAT BUSINESS TACTICS */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
            Tactics for Repeat Business (Select active retention offers):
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
                      ? 'border-purple-600 bg-purple-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-purple-600 focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{tac.name}</span>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{tac.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-purple-600 block">
                      +{tac.ltvBoostPct}% LTV
                    </span>
                    <span className="text-[9px] font-mono text-amber-600 block">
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
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
            Automated Lifecycle Triggers:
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
                      ? 'border-purple-500 bg-purple-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-purple-600 focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{trigger.name}</span>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5">{trigger.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-purple-600 block">
                      +{trigger.ltvBoostPct}% LTV
                    </span>
                    {trigger.id === 'ret_vip_discounts' && (
                      <span className="text-[9px] font-mono text-amber-600 block mt-0.5">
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
  // RENDER: BLOCK 8 - REFERRAL & ADVOCACY (AFTER) WITH CO-MARKETING TACTICS
  // ---------------------------------------------------------------------------
  const renderBlock8ReferralAdvocacy = () => {
    return (
      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-600">
              <Share2 size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Card 8 • After
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Referral Engine
              </h4>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-pink-500/10 text-pink-700">
            {activeReferralTactics.length + activeTriggers.filter(t => t.startsWith('adv_')).length} Channels Active
          </span>
        </div>

        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
          Systematizing word-of-mouth and customer virality. Select active partner, affiliate, and co-marketing channels. Budget and operational upkeep apply.
        </p>

        {/* SECTION 1: REFERRAL & PARTNERSHIP TACTICS */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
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
                      ? 'border-pink-600 bg-pink-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-pink-600 focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{tac.name}</span>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{tac.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-pink-600 block">
                      -{tac.cacReductionPct}% CAC
                    </span>
                    <span className="text-[9px] font-mono text-amber-600 block">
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
          <label className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider block">
            Automated Referral Mechanisms:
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
                      ? 'border-pink-500 bg-pink-500/10 text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="mt-1 rounded text-pink-600 focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[var(--ink)] block">{trigger.name}</span>
                      <p className="text-[10px] text-[var(--ink-muted)] mt-0.5">{trigger.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-pink-600 block">
                      -{trigger.cacReductionPct}% CAC
                    </span>
                    {trigger.id === 'adv_two_sided_referrals' && (
                      <span className="text-[9px] font-mono text-amber-600 block mt-0.5">
                        -$200/mo Rewards
                      </span>
                    )}
                    {trigger.id === 'adv_ugc_incentives' && (
                      <span className="text-[9px] font-mono text-amber-600 block mt-0.5">
                        -$350/mo Swag
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Phase 3 Drawback & Fatigue Warning Banner */}
        {phase3Overhead.hasFatigueWarning && (
          <div className="p-3.5 bg-rose-500/10 border-2 border-rose-500/30 rounded-xl space-y-1">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-xs">
              <AlertTriangle size={15} className="text-rose-600" />
              <span>Customer Fatigue & Margin Drag Active</span>
            </div>
            <p className="text-[11px] text-rose-900/90 leading-relaxed">
              You have {phase3Overhead.triggerCount} retention & referral mechanisms running simultaneously! Customers report communication fatigue. Furthermore, combined programs create <span className="font-bold text-rose-700">-${phase3Overhead.monthlyCost}/mo in recurring overhead</span> and erode margins by <span className="font-bold text-rose-700">-{phase3Overhead.marginErosionPct}%</span>.
            </p>
            <p className="text-[10px] text-rose-800 font-semibold pt-1">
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
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600">
              <ShieldCheck size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)] block">
                Full-Funnel Alignment
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                Allan Dib Strategic Health
              </h4>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--accent-vivid)]">
            Month {gameState.turn}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 1 (Before — Attract):</span>
            <span className="font-mono font-bold text-emerald-600">{strategicPoints.beforeScore} Pts</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 2 (During — Convert):</span>
            <span className="font-mono font-bold text-blue-600">{strategicPoints.duringScore} Pts</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[var(--ink-muted)]">Phase 3 (After — Retain):</span>
            <span className="font-mono font-bold text-purple-600">{strategicPoints.afterScore} Pts</span>
          </div>
          <div className="pt-2 border-t border-[var(--border)] flex justify-between items-center text-xs font-bold">
            <span className="text-[var(--ink)]">Total Strategic Focus:</span>
            <span className={`font-mono ${strategicPoints.isSweetSpot ? 'text-emerald-600' : strategicPoints.isOverextended ? 'text-amber-600' : 'text-blue-600'}`}>
              {strategicPoints.totalScore} / 20 Points
            </span>
          </div>
        </div>

        {strategicPoints.isOverextended ? (
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-[11px] text-amber-900 leading-tight">
            ⚠️ <span className="font-bold">Overextension Penalty:</span> -{strategicPoints.efficiencyPenaltyPct}% execution efficiency due to spreading team across too many channels and triggers.
          </div>
        ) : strategicPoints.isSweetSpot ? (
          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[11px] text-emerald-900 leading-tight">
            🎯 <span className="font-bold">Sweet Spot Achieved:</span> 100% operational efficiency. Lean, targeted marketing execution with zero resource waste.
          </div>
        ) : (
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-[11px] text-blue-900 leading-tight">
            ℹ️ <span className="font-bold">Building Foundation:</span> Target 15–20 points for complete full-funnel coverage.
          </div>
        )}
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
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30">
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
                  strategicPoints.isSweetSpot ? 'text-emerald-600' :
                  strategicPoints.isOverextended ? 'text-amber-600' : 'text-blue-600'
                }`}>
                  {strategicPoints.totalScore}
                </span>
                <span className="text-xs font-mono font-bold text-[var(--ink-muted)]">/ 20 Pts</span>
              </div>
              <span className={`text-[10px] font-mono font-bold block ${
                strategicPoints.isSweetSpot ? 'text-emerald-700' :
                strategicPoints.isOverextended ? 'text-amber-700' : 'text-blue-700'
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
                strategicPoints.isSweetSpot ? 'bg-emerald-500' :
                strategicPoints.isOverextended ? 'bg-amber-500' : 'bg-blue-500'
              }`}
              style={{ width: `${Math.min(100, (strategicPoints.totalScore / 20) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-[var(--ink-muted)]">
            <span>0 Pts</span>
            <span className="font-bold text-emerald-700">Sweet Spot: 15–20 Pts</span>
            <span>20+ Overextended</span>
          </div>
        </div>

        {/* Overextension Warning Banner */}
        {strategicPoints.isOverextended && (
          <div className="p-3 bg-amber-500/10 border-2 border-amber-500/30 rounded-xl flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <span className="font-bold">Overextension Penalty Active:</span> You have allocated {strategicPoints.totalScore} points (exceeding the 20-point sweet spot). Attempting to do everything at once dilutes marketing focus. Current penalty: <span className="font-bold text-amber-700">-{strategicPoints.efficiencyPenaltyPct}% execution efficiency</span> and <span className="font-bold text-amber-700">+${strategicPoints.operationalDragDollars}/mo in operational friction</span>.
            </div>
          </div>
        )}
      </div>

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
            <span>Full Canvas (All)</span>
          </button>

          <button
            onClick={() => setActivePhase('before')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'before'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-emerald-400 text-emerald-950 text-[10px] font-mono font-black flex items-center justify-center">1</span>
            <span>BEFORE (Attract)</span>
          </button>

          <button
            onClick={() => setActivePhase('during')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'during'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-blue-400 text-blue-950 text-[10px] font-mono font-black flex items-center justify-center">2</span>
            <span>DURING (Convert)</span>
          </button>

          <button
            onClick={() => setActivePhase('after')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activePhase === 'after'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-purple-400 text-purple-950 text-[10px] font-mono font-black flex items-center justify-center">3</span>
            <span>AFTER (Retain)</span>
          </button>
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
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">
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
                  <span className="text-[10px] uppercase font-bold text-[var(--ink-muted)] shrink-0 mr-1">Active:</span>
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
                        <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                          isActive ? 'bg-emerald-400 text-slate-900 font-extrabold' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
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
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all shrink-0"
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
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock4LeadCapture()}</div>
                <div className="w-full">{renderBlock5LeadNurture()}</div>
                <div className="w-full">{renderBlock6OfferPortfolio()}</div>
              </div>

              {/* Navigation to Phase 3 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
                <button
                  onClick={() => setActivePhase('before')}
                  className="px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)] rounded-xl font-bold text-xs flex items-center gap-2 transition-all"
                >
                  <ArrowLeft size={15} />
                  <span>Back to Phase 1 (Attract)</span>
                </button>
                <button
                  onClick={() => setActivePhase('after')}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                >
                  <span>Proceed to Phase 3: AFTER (Retain & Multiply)</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        }

        if (activePhase === 'after') {
          return (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock7RepeatBusiness()}</div>
                <div className="w-full">{renderBlock8ReferralAdvocacy()}</div>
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
                <button
                  onClick={() => setActivePhase('all')}
                  className="px-5 py-2.5 bg-[var(--ink)] hover:bg-slate-800 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                >
                  <span>View Complete Row-Based Canvas</span>
                  <Layers size={15} />
                </button>
              </div>
            </div>
          );
        }

        // FULL ROW-BASED CANVAS: Divided by rows, each card taking full width
        return (
          <div className="space-y-10 animate-in fade-in duration-200 w-full">
            {/* Row Group 1: BEFORE — My Target -> The Message -> Media */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      BEFORE • Attract Prospects
                    </h3>
                    <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: My Target (Full Width) → The Message (Full Width) → Media (Full Width)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700">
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
              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border-2 border-[var(--border)] text-[11px] font-mono text-[var(--ink-muted)] font-bold shadow-xs">
                <span>Leads Flow into Capture & Nurture</span>
                <ArrowRight size={13} className="text-blue-500" />
              </div>
            </div>

            {/* Row Group 2: DURING — Lead Capture Mechanism -> Lead Nurturing Strategy -> Conversion Mechanism */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-blue-500/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-mono font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      DURING • Capture & Convert
                    </h3>
                    <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: Lead Capture Mechanism (Full Width) → Lead Nurturing Strategy (Full Width) → Conversion Mechanism (Full Width)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-blue-500/10 text-blue-700">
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
              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border-2 border-[var(--border)] text-[11px] font-mono text-[var(--ink-muted)] font-bold shadow-xs">
                <span>Paying Customers Flow into Retention & Advocacy</span>
                <ArrowRight size={13} className="text-purple-500" />
              </div>
            </div>

            {/* Row Group 3: AFTER — Repeat Business -> Referral Engine -> Strategic Alignment */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-between pb-3 border-b-2 border-purple-500/30">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-mono font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                      AFTER • Retain & Multiply
                    </h3>
                    <span className="text-[10px] font-mono text-[var(--ink-muted)] uppercase tracking-wider">
                      Sequence: Repeat Business (Full Width) → Referral Engine (Full Width) → Strategic Alignment (Full Width)
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-700">
                  {strategicPoints.afterScore} Pts
                </span>
              </div>
              <div className="flex flex-col space-y-6 w-full">
                <div className="w-full">{renderBlock7RepeatBusiness()}</div>
                <div className="w-full">{renderBlock8ReferralAdvocacy()}</div>
                <div className="w-full">{renderStrategicSummary()}</div>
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
                <Calculator size={18} className="text-purple-600" />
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
                <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase block mb-1">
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
                      <span className="font-mono font-bold text-blue-600">x{statBonus.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Team Specialist Assigned:</span>
                      <span className={`font-mono font-bold ${hasEligibleTeam ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {hasEligibleTeam ? 'x1.35 (+35%)' : 'None (x1.00)'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-muted)]">Software Tool Stack:</span>
                      <span className={`font-mono font-bold ${hasEligibleTool ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {hasEligibleTool ? 'x1.25 (+25%)' : 'None (x1.00)'}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[var(--border)] flex justify-between text-sm font-bold">
                      <span className="text-[var(--ink)]">Final Projected Output:</span>
                      <span className="font-mono text-purple-700 font-black">{finalOutput.toLocaleString()} {strat.unit}</span>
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
                className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 transition-colors"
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
