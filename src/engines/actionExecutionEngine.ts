import { 
  BusinessAction, 
  Employee, 
  ManagerProfile, 
  MonthlyExecutionResult, 
  SystemTool, 
  CampaignRecord, 
  TacticChannel,
  BusinessActionResult,
  StatefulAvatarProfile,
  OfferPackage,
  AvatarReactionResult,
  NetworkSpilloverRule
} from '../types/zeroBasedTypes';
import { MonthObjective } from '../data/goalsData';

/**
 * 1. Stateful Avatar Entity Schema Baselines & Initial State
 */
export const INITIAL_STATEFUL_AVATARS: StatefulAvatarProfile[] = [
  {
    id: 'gen_z',
    name: 'Gen Z Impulse Buyers',
    baselineTAM: 120000,
    priceSensitivity: 1.8,
    channelAffinity: {
      TIKTOK: 1.6,
      PAID_SOCIAL: 1.5,
      COMMUNITY: 1.4,
      DISCORD: 1.5,
      SEO: 0.6,
      EMAIL_NURTURE: 0.4,
      LINKEDIN: 0.2,
      PODCAST: 0.8
    },
    preferredOfferTypes: ['DISCOUNT_DROP', 'FREE_SAMPLE', 'COMMUNITY_ACCESS'],
    state: {
      brandAwareness: 0.15,
      brandTrust: 0.10,
      adFatigue: 0.05,
      reachedMarketShare: 0.02,
      lastSeenTacticType: null
    }
  },
  {
    id: 'millennials',
    name: 'Millennial Value Seekers',
    baselineTAM: 85000,
    priceSensitivity: 1.1,
    channelAffinity: {
      EMAIL_NURTURE: 1.4,
      PODCAST: 1.3,
      PAID_SOCIAL: 1.1,
      SEO: 1.2,
      LINKEDIN: 1.0,
      COMMUNITY: 1.1
    },
    preferredOfferTypes: ['CASE_STUDY', 'ROI_CALCULATOR', 'FREE_TRIAL'],
    state: {
      brandAwareness: 0.12,
      brandTrust: 0.15,
      adFatigue: 0.08,
      reachedMarketShare: 0.03,
      lastSeenTacticType: null
    }
  },
  {
    id: 'gen_x',
    name: 'Gen X Brand Loyalists',
    baselineTAM: 60000,
    priceSensitivity: 0.7,
    channelAffinity: {
      SEO: 1.5,
      EMAIL_NURTURE: 1.4,
      LINKEDIN: 1.2,
      PAID_SOCIAL: 0.8,
      PODCAST: 0.9,
      COMMUNITY: 0.7
    },
    preferredOfferTypes: ['COMPARISON_GUIDE', 'PRODUCT_DEMO', 'FREE_TRIAL'],
    state: {
      brandAwareness: 0.10,
      brandTrust: 0.20,
      adFatigue: 0.04,
      reachedMarketShare: 0.02,
      lastSeenTacticType: null
    }
  },
  {
    id: 'boomers',
    name: 'Baby Boomer Trust Seekers',
    baselineTAM: 45000,
    priceSensitivity: 0.6,
    channelAffinity: {
      EMAIL_NURTURE: 1.5,
      SEO: 1.2,
      PAID_SOCIAL: 0.5,
      LINKEDIN: 0.4,
      PODCAST: 0.5,
      COMMUNITY: 0.4
    },
    preferredOfferTypes: ['RISK_FREE_TRIAL', 'CASE_STUDY'],
    state: {
      brandAwareness: 0.08,
      brandTrust: 0.25,
      adFatigue: 0.02,
      reachedMarketShare: 0.015,
      lastSeenTacticType: null
    }
  },
  {
    id: 'b2b',
    name: 'B2B Enterprise Decision Makers',
    baselineTAM: 30000,
    priceSensitivity: 0.3,
    channelAffinity: {
      LINKEDIN: 1.6,
      SEO: 1.3,
      EMAIL_NURTURE: 1.4,
      PODCAST: 1.1,
      COMMUNITY: 1.2,
      PAID_SOCIAL: 0.4
    },
    preferredOfferTypes: ['CASE_STUDY', 'ROI_CALCULATOR', 'SECURITY_AUDIT'],
    state: {
      brandAwareness: 0.05,
      brandTrust: 0.05,
      adFatigue: 0.05,
      reachedMarketShare: 0.01,
      lastSeenTacticType: null
    }
  },
  {
    id: 'DEV_EARLY_ADOPTER',
    name: 'Dev Early Adopter & Tech Lead',
    baselineTAM: 40000,
    priceSensitivity: 0.8,
    channelAffinity: {
      COMMUNITY: 1.6,
      DISCORD: 1.5,
      SEO: 1.4,
      PODCAST: 1.2,
      EMAIL_NURTURE: 1.0,
      PAID_SOCIAL: 0.4,
      LINKEDIN: 0.8
    },
    preferredOfferTypes: ['FREE_TRIAL', 'API_DOCS', 'GITHUB_REPO', 'ROI_CALCULATOR'],
    state: {
      brandAwareness: 0.20,
      brandTrust: 0.35,
      adFatigue: 0.06,
      reachedMarketShare: 0.04,
      lastSeenTacticType: null
    }
  },
  {
    id: 'ENTERPRISE_CFO',
    name: 'Enterprise CFO & Finance Committee',
    baselineTAM: 25000,
    priceSensitivity: 0.3,
    channelAffinity: {
      LINKEDIN: 1.6,
      SEO: 1.2,
      EMAIL_NURTURE: 1.5,
      PODCAST: 1.0,
      COMMUNITY: 0.8,
      PAID_SOCIAL: 0.3
    },
    preferredOfferTypes: ['CASE_STUDY', 'ROI_CALCULATOR', 'SECURITY_AUDIT'],
    state: {
      brandAwareness: 0.06,
      brandTrust: 0.08,
      adFatigue: 0.04,
      reachedMarketShare: 0.01,
      lastSeenTacticType: null
    }
  }
];

/**
 * 2. Tactical Reaction & Elasticity Engine (AvatarReactionEngine)
 */
export class AvatarReactionEngine {
  public static processMonthlyTacticImpact(
    avatar: StatefulAvatarProfile,
    executedTactics: BusinessAction[],
    offer?: OfferPackage
  ): AvatarReactionResult {
    const state = { ...avatar.state };
    let netAwarenessDelta = 0;
    let netTrustDelta = 0;
    let netFatigueDelta = 0;

    executedTactics.forEach(tactic => {
      const tacticChannel = (tactic as any).channel || 
        (tactic.supportedChannels && tactic.supportedChannels[0]) || 
        tactic.category;
      
      const normChan = String(tacticChannel).toUpperCase().replace(/[\s-]/g, '_');
      const channelWeight = avatar.channelAffinity[normChan] || 
        avatar.channelAffinity[String(tacticChannel)] || 
        0.5;

      // Rule A: Awareness Generation
      const isTopFunnel = (tactic as any).funnelStage === 'TOP_OF_FUNNEL' || 
        tactic.category === 'MARKETING' || 
        (tactic.supportedChannels || []).some(ch => ['SEO', 'PAID_SOCIAL', 'PODCAST'].includes(ch));

      if (isTopFunnel) {
        const reachVol = (tactic as any).reachVolume || 
          ((tactic.allocatedManagerFocus || tactic.baseFocusHours || 5) * 800);
        const awarenessGain = (reachVol * channelWeight) / Math.max(1000, avatar.baselineTAM);
        netAwarenessDelta += awarenessGain;
      }

      // Rule B: Ad Fatigue vs. Trust Building
      const cat = String(tactic.category).toUpperCase();
      const isPaid = cat === 'PAID' || cat === 'PAID_ADS' || 
        ((tactic.supportedChannels || []).includes('PAID_SOCIAL' as any) && ((tactic.upfrontCost || 0) > 0 || (tactic.allocatedManagerFocus || 0) > 0));

      const isValueNurture = cat === 'EARNED' || cat === 'OWNED' || 
        cat === 'ORGANIC_CONTENT' || cat === 'COMMUNITY' ||
        (tactic.supportedChannels || []).some(ch => ['EMAIL_NURTURE', 'COMMUNITY', 'PODCAST', 'SEO'].includes(ch));

      if (isPaid) {
        // High paid frequency causes fatigue
        const divisor = Math.max(0.1, 1 + avatar.state.brandTrust);
        netFatigueDelta += 0.15 * (1 / divisor);
        netTrustDelta -= 0.05 * avatar.priceSensitivity;
        state.lastSeenTacticType = 'PAID_DIRECT_RESPONSE';
      } else if (isValueNurture) {
        // High-value content lowers fatigue and builds trust
        netFatigueDelta -= 0.10;
        netTrustDelta += 0.12 * channelWeight;
        state.lastSeenTacticType = 'VALUE_NURTURE';
      }
    });

    // Update Avatar State with Clamps
    state.brandAwareness = Math.min(1.0, Math.max(0.0, state.brandAwareness + netAwarenessDelta));
    state.brandTrust = Math.max(-1.0, Math.min(1.0, state.brandTrust + netTrustDelta));
    state.adFatigue = Math.max(0.0, Math.min(1.0, state.adFatigue + netFatigueDelta));

    // Calculate S-Curve TAM Saturation & Offer Fit
    const tamSaturationMultiplier = this.calculateTAMSaturationMultiplier(state.reachedMarketShare || 0.02);
    const offerFit = this.calculateOfferFit(avatar, offer || { price: 99 });

    const adFatiguePenalty = Math.max(0.05, 1 - state.adFatigue * 0.6);
    const brandTrustBonus = Math.max(0.1, 1 + state.brandTrust * 0.5);

    // Calculate Final Effective Conversion Multiplier for this Avatar
    const effectiveConversionMultiplier = 
      adFatiguePenalty * 
      brandTrustBonus * 
      offerFit *
      tamSaturationMultiplier;

    const explanation = `Avatar ${avatar.name}: Awareness ${(state.brandAwareness * 100).toFixed(0)}%, ` +
      `Trust ${(state.brandTrust * 100).toFixed(0)}%, Fatigue ${(state.adFatigue * 100).toFixed(0)}%. ` +
      `Conversion Multiplier: ${effectiveConversionMultiplier.toFixed(2)}x (Offer fit: ${offerFit.toFixed(2)}x, Saturation: ${tamSaturationMultiplier.toFixed(2)}x).`;

    return { 
      updatedState: state, 
      effectiveConversionMultiplier: Math.max(0.05, effectiveConversionMultiplier),
      adFatiguePenalty,
      brandTrustBonus,
      offerFitMultiplier: offerFit,
      tamSaturationMultiplier,
      netAwarenessDelta,
      netTrustDelta,
      netFatigueDelta,
      explanation
    };
  }

  public static calculateOfferFit(avatar: StatefulAvatarProfile, offer: OfferPackage): number {
    if (!offer) return 1.0;
    // High price + low trust = severe conversion bottleneck
    if (offer.price > 1000 && avatar.state.brandTrust < 0.2) {
      return 0.3; // 70% conversion penalty due to offer friction
    }
    return 1.0;
  }

  // 3. TAM Saturation & Diminishing Returns Logic (S-Curve)
  public static calculateTAMSaturationMultiplier(
    capturedMarketShareRatio: number // e.g., 0.40 (40% of TAM reached)
  ): number {
    const gamma = 2.0; // Saturation sensitivity exponent
    const clampedRatio = Math.max(0, Math.min(1.0, capturedMarketShareRatio));
    // As market share approaches 1.0 (100%), multiplier drops towards 0.0
    const saturationFactor = 1.0 - Math.pow(clampedRatio, gamma);
    return Math.max(0.05, saturationFactor); // Cap minimum efficiency at 5%
  }
}

/**
 * 4. Cross-Avatar Word-of-Mouth & Social Proof Cascade
 */
export function processCrossAvatarNetworkEffects(
  avatars: StatefulAvatarProfile[],
  customRules?: NetworkSpilloverRule[]
): StatefulAvatarProfile[] {
  const nextAvatars = avatars.map(a => ({
    ...a,
    state: { ...a.state }
  }));

  const defaultRules: NetworkSpilloverRule[] = [
    {
      sourceAvatarId: 'DEV_EARLY_ADOPTER',
      targetAvatarId: 'ENTERPRISE_CFO',
      spilloverThreshold: 0.4,
      trustBoost: 0.15
    },
    {
      sourceAvatarId: 'gen_z',
      targetAvatarId: 'millennials',
      spilloverThreshold: 0.35,
      trustBoost: 0.10
    },
    {
      sourceAvatarId: 'millennials',
      targetAvatarId: 'b2b',
      spilloverThreshold: 0.4,
      trustBoost: 0.12
    }
  ];

  const rules = customRules && customRules.length > 0 ? customRules : defaultRules;

  rules.forEach(rule => {
    const devAvatar = nextAvatars.find(a => 
      a.id === rule.sourceAvatarId || 
      (rule.sourceAvatarId === 'DEV_EARLY_ADOPTER' && (a.id === 'DEV_EARLY_ADOPTER' || a.id === 'gen_z'))
    );
    const cfoAvatar = nextAvatars.find(a => 
      a.id === rule.targetAvatarId || 
      (rule.targetAvatarId === 'ENTERPRISE_CFO' && (a.id === 'ENTERPRISE_CFO' || a.id === 'b2b'))
    );

    if (devAvatar && cfoAvatar) {
      if (devAvatar.state.brandTrust >= rule.spilloverThreshold) {
        // Dev advocacy lowers CFO skepticism automatically
        cfoAvatar.state.brandTrust = Math.min(1.0, cfoAvatar.state.brandTrust + rule.trustBoost);
      }
    }
  });

  return nextAvatars;
}

/**
 * Maps a natural language or descriptive campaign channel string to canonical tactic channels.
 */
export function mapCampaignChannelToCanonical(channel: string): TacticChannel[] {
  const norm = (channel || '').toUpperCase();
  const channels: TacticChannel[] = [];
  if (norm.includes('SEO') || norm.includes('SUBSTACK') || norm.includes('BLOG') || norm.includes('ORGANIC')) {
    channels.push('SEO');
  }
  if (norm.includes('TIKTOK') || norm.includes('REELS') || norm.includes('PAID') || norm.includes('SOCIAL') || norm.includes('LINKEDIN') || norm.includes('AD')) {
    channels.push('PAID_SOCIAL');
  }
  if (norm.includes('EMAIL') || norm.includes('NEWSLETTER') || norm.includes('NURTURE') || norm.includes('DRIP')) {
    channels.push('EMAIL_NURTURE');
  }
  if (norm.includes('COMMUNITY') || norm.includes('DISCORD') || norm.includes('REFERRAL') || norm.includes('SLACK') || norm.includes('WEBINAR')) {
    channels.push('COMMUNITY');
  }
  if (norm.includes('PODCAST') || norm.includes('AUDIO') || norm.includes('GUEST')) {
    channels.push('PODCAST');
  }
  if (channels.length === 0) {
    channels.push('SEO');
  }
  return channels;
}

/**
 * Checks whether an employee is over-allocated across multiple tactics (Edge Case 4).
 */
export function checkEmployeeAllocation(
  employeeId: string,
  actions: BusinessAction[],
  employees: Employee[]
): {
  isOverAllocated: boolean;
  totalAssignedHours: number;
  availableHours: number;
  assignedActionCount: number;
} {
  const emp = employees.find(e => e.id === employeeId);
  const availableHours = emp?.availableHours || 40;
  let totalAssignedHours = 0;
  let assignedActionCount = 0;

  actions.forEach(act => {
    const isAssigned = (act.assignedEmployeeIds || []).includes(employeeId) || act.assignedStaffId === employeeId;
    if (isAssigned) {
      assignedActionCount++;
      totalAssignedHours += (emp?.assignedHours || 20);
    }
  });

  return {
    isOverAllocated: totalAssignedHours > availableHours,
    totalAssignedHours,
    availableHours,
    assignedActionCount
  };
}

/**
 * Calculates freed Manager Focus Points (MFP) resulting from active tool automations (Edge Case 3).
 */
export function calculateFreedFocusCredit(
  actions: BusinessAction[],
  systemTools: SystemTool[],
  employees: Employee[] = []
): number {
  let totalFreed = 0;
  actions.forEach(action => {
    const activeTools = ActionExecutionEngine.getActiveToolsForAction(action, systemTools);
    if (activeTools.length > 0) {
      const baseReq = action.baseFocusHoursRequired || action.baseFocusHours || 5;
      const combinedReduction = activeTools.reduce((factor, tool) => factor * tool.focusReductionMultiplier, 1.0);
      const reducedReq = Math.max(0.25, combinedReduction) * baseReq;
      const saved = Math.max(0, Math.round(baseReq - reducedReq));
      totalFreed += saved;
    }
  });
  return totalFreed;
}

/**
 * Phase 2: Dynamic Campaign Metric Rollup with Edge Case 1 (Cold Start), Edge Case 2 (Contention),
 * and Avatar Reaction / Elasticity Engine integration.
 */
export function calculateCampaignProjections(
  campaign: CampaignRecord,
  activeTactics: BusinessAction[],
  staffList: Employee[],
  toolsList: SystemTool[],
  allCampaigns: CampaignRecord[] = [],
  statefulAvatars?: StatefulAvatarProfile[],
  offersList?: OfferPackage[],
  phase2Config?: {
    leadMagnets?: string[];
    nurtureResonance?: number;
    conversionTactics?: string[];
    guaranteeId?: string;
  },
  phase3Config?: {
    experienceTactics?: string[];
    repeatTactics?: string[];
    referralTactics?: string[];
    activeTriggers?: string[];
    totalLtvBoostPct?: number;
    totalCacReductionPct?: number;
    churnReductionPct?: number;
    viralKFactor?: number;
  },
  phase4Config?: {
    activeWorkflows?: string[];
    delegatedRoles?: string[];
    reclaimedHours?: number;
    executionVelocityMultiplier?: number;
    ltvCacRatio?: number;
    paybackDays?: number;
  }
): {
  expectedLeads: string;
  expectedConversion: string;
  isFullyFunded: boolean;
  rawLeads: number;
  rawConversionLift: number;
  hasTacticsAssigned: boolean;
  warning?: string;
  avatarReaction?: AvatarReactionResult;
  phase2BonusApplied?: boolean;
  phase3BonusApplied?: boolean;
  phase4BonusApplied?: boolean;
  projectedLtvBoost?: number;
  projectedViralKFactor?: number;
  projectedLtvCacRatio?: number;
  projectedPaybackDays?: number;
} {
  const canonicalCampaignChannels = mapCampaignChannelToCanonical(campaign.channel);

  // Match tactics that support this campaign's channel
  const matchingTactics = activeTactics.filter(tactic => {
    const supportsExact = (tactic.supportedChannels || []).includes(campaign.channel as any);
    const supportsCanonical = (tactic.supportedChannels || []).some(sc => canonicalCampaignChannels.includes(sc));
    return supportsExact || supportsCanonical;
  });

  // Filter to matching tactics that have actual tactical effort assigned
  const fundedMatchingTactics = matchingTactics.filter(t => {
    const hasFocus = (t.allocatedManagerFocus || 0) > 0;
    const hasStaff = (t.assignedEmployeeIds || []).length > 0 || t.assignedStaffId !== undefined;
    const hasBudget = (t.upfrontCost || 0) > 0;
    return hasFocus || hasStaff || hasBudget;
  });

  // Edge Case 1: "The Zero-Tactic" Cold Start
  if (fundedMatchingTactics.length === 0) {
    return {
      expectedLeads: '$0 / 0 MQLs',
      expectedConversion: '+0.0% Boost',
      isFullyFunded: false,
      rawLeads: 0,
      rawConversionLift: 0,
      hasTacticsAssigned: false,
      warning: 'No tactical execution assigned to this campaign channel.'
    };
  }

  // Edge Case 2: Multi-Campaign Channel Contention
  // If multiple active campaigns share this channel category, split output proportionally based on budget ceiling
  const contendingCampaigns = allCampaigns.filter(c => {
    if (c.status !== 'ACTIVE') return false;
    const cCanonical = mapCampaignChannelToCanonical(c.channel);
    return cCanonical.some(ch => canonicalCampaignChannels.includes(ch));
  });

  let splitRatio = 1.0;
  if (contendingCampaigns.length > 1) {
    const totalContendingBudget = contendingCampaigns.reduce((sum, c) => sum + (c.budget || 0), 0);
    splitRatio = totalContendingBudget > 0 ? (campaign.budget || 0) / totalContendingBudget : 1 / contendingCampaigns.length;
  }

  let totalExpectedLeads = 0;
  let totalConversionLift = 0;

  fundedMatchingTactics.forEach(tactic => {
    const assignedStaff = staffList.find(s => 
      s.id === tactic.assignedStaffId || (tactic.assignedEmployeeIds || []).includes(s.id)
    );
    const assignedTool = toolsList.find(t => 
      t.id === tactic.assignedToolId || (t.unlocked && t.targetActionIds.includes(tactic.id))
    );

    const performance = ActionExecutionEngine.previewActionPerformance({
      action: tactic,
      assignedStaff,
      assignedTool,
      alignmentBonus: 1.20, // +20% bonus for matching campaign channel
      allActions: activeTactics,
      allEmployees: staffList
    });

    totalExpectedLeads += performance.calculatedLeads * splitRatio;
    totalConversionLift += performance.conversionBoost * splitRatio;
  });

  // Phase 2: DURING (Capture, Nurture & Conversion Integration)
  let phase2BonusApplied = false;
  if (phase2Config) {
    // 1. Lead Magnets (Capture): +5% MQL multiplier per active magnet, up to +35%
    const magnetCount = phase2Config.leadMagnets?.length || 0;
    if (magnetCount > 0) {
      totalExpectedLeads *= (1 + Math.min(0.35, magnetCount * 0.08));
      phase2BonusApplied = true;
    }

    // 2. Nurture Resonance: 0-100 scale, boosts warm lead retention
    const resonance = phase2Config.nurtureResonance || 70;
    if (resonance > 60) {
      const resonanceMultiplier = 1 + ((resonance - 60) / 100) * 0.25;
      totalExpectedLeads *= resonanceMultiplier;
      phase2BonusApplied = true;
    }

    // 3. Conversion Closing Tactics & Guarantee
    const closingTacticsCount = phase2Config.conversionTactics?.length || 0;
    if (closingTacticsCount > 0) {
      totalConversionLift += closingTacticsCount * 1.8;
      phase2BonusApplied = true;
    }
    if (phase2Config.guaranteeId) {
      totalConversionLift += 2.5;
      phase2BonusApplied = true;
    }
  }

  // Phase 3: AFTER (Deliver & Profit: Customer Experience, Lifetime Value & Referrals)
  let phase3BonusApplied = false;
  let projectedLtvBoost = 0;
  let projectedViralKFactor = 0.05;

  if (phase3Config) {
    // 1. World-Class Experience (Card 7): Reduces customer churn & strengthens conversion confidence
    const cxCount = phase3Config.experienceTactics?.length || 0;
    if (cxCount > 0) {
      totalConversionLift += Math.min(6.0, cxCount * 1.5);
      phase3BonusApplied = true;
    }

    // 2. Increasing Customer Lifetime Value (Card 8): LTV boost
    projectedLtvBoost = phase3Config.totalLtvBoostPct || (
      (phase3Config.repeatTactics?.length || 0) * 16.0 +
      (phase3Config.activeTriggers?.filter(t => t.startsWith('ret_')).length || 0) * 12.0
    );
    if (projectedLtvBoost > 0) {
      phase3BonusApplied = true;
    }

    // 3. Orchestrating Referrals (Card 9): Viral K-factor referral multiplier expanding MQL volume
    const refCount = phase3Config.referralTactics?.length || 0;
    const advocacyTriggersCount = phase3Config.activeTriggers?.filter(t => t.startsWith('adv_')).length || 0;
    projectedViralKFactor = Math.min(1.2, 0.05 + (refCount * 0.08) + (advocacyTriggersCount * 0.12));

    if (refCount > 0 || advocacyTriggersCount > 0) {
      const viralMultiplier = 1 + Math.min(0.45, (refCount * 0.07) + (advocacyTriggersCount * 0.09));
      totalExpectedLeads *= viralMultiplier;
      phase3BonusApplied = true;
    }
  }

  // Phase 4: SCALE & AUTOMATION (The Machine, Delegated Leadership & Unit Economics Flywheel)
  let phase4BonusApplied = false;
  let projectedLtvCacRatio = phase4Config?.ltvCacRatio;
  let projectedPaybackDays = phase4Config?.paybackDays;

  if (phase4Config) {
    const workflowCount = phase4Config.activeWorkflows?.length || 0;
    const delegatedCount = phase4Config.delegatedRoles?.length || 0;
    const velocityMultiplier = phase4Config.executionVelocityMultiplier || (1 + (workflowCount * 0.08) + (delegatedCount * 0.15));

    if (workflowCount > 0 || delegatedCount > 0) {
      totalExpectedLeads *= Math.min(1.75, velocityMultiplier);
      totalConversionLift *= Math.min(1.50, 1 + ((velocityMultiplier - 1) * 0.5));
      phase4BonusApplied = true;
    }

    if (!projectedLtvCacRatio) {
      const baseRatio = 3.0;
      const ltvBoostFraction = (projectedLtvBoost || 0) * 0.02;
      const automationBonus = workflowCount * 0.25;
      projectedLtvCacRatio = Math.round((baseRatio + ltvBoostFraction + automationBonus) * 10) / 10;
    }

    if (!projectedPaybackDays) {
      projectedPaybackDays = Math.max(14, Math.round(75 - (workflowCount * 6) - (delegatedCount * 8)));
    }
  }

  // Avatar Reaction & Elasticity Engine
  let avatarReaction: AvatarReactionResult | undefined;
  let frictionWarning: string | undefined;

  const targetAvatar = (statefulAvatars || INITIAL_STATEFUL_AVATARS).find(a => 
    a.id === campaign.targetSegmentId || 
    (campaign.targetSegmentId === 'b2b' && a.id === 'ENTERPRISE_CFO') ||
    (campaign.targetSegmentId === 'gen_z' && a.id === 'DEV_EARLY_ADOPTER')
  ) || (statefulAvatars || INITIAL_STATEFUL_AVATARS)[0];

  const matchedOffer = offersList ? offersList.find(o => o.id === campaign.offerId) : undefined;

  if (targetAvatar) {
    avatarReaction = AvatarReactionEngine.processMonthlyTacticImpact(
      targetAvatar,
      fundedMatchingTactics,
      matchedOffer || { price: 99 }
    );

    totalExpectedLeads *= avatarReaction.effectiveConversionMultiplier;
    totalConversionLift *= avatarReaction.effectiveConversionMultiplier;

    if (avatarReaction.offerFitMultiplier < 1.0) {
      frictionWarning = `High-ticket friction: ${targetAvatar.name} trust is low (<20%), causing a 70% conversion bottleneck.`;
    }
  }

  return {
    expectedLeads: `${Math.round(totalExpectedLeads)} MQLs`,
    expectedConversion: `+${totalConversionLift.toFixed(1)}% Boost`,
    isFullyFunded: true,
    rawLeads: totalExpectedLeads,
    rawConversionLift: totalConversionLift,
    hasTacticsAssigned: true,
    warning: frictionWarning || undefined,
    avatarReaction,
    phase2BonusApplied,
    phase3BonusApplied,
    phase4BonusApplied,
    projectedLtvBoost,
    projectedViralKFactor,
    projectedLtvCacRatio,
    projectedPaybackDays
  };
}

/**
 * Phase 3 & 4: Verified Goal Completion Check requiring tactical alignment.
 */
export function verifyGoalCompletion(
  objective: MonthObjective,
  activeCampaign: CampaignRecord | undefined,
  allocatedTactics: BusinessAction[],
  contextState?: {
    prioritizedOpportunity?: any;
    unlockedTools?: any[];
    stress?: number;
    revenue?: number;
    mqls?: number;
    offersList?: any[];
    phase4Config?: {
      activeWorkflows?: string[];
      delegatedRoles?: string[];
      reclaimedHours?: number;
      executionVelocityMultiplier?: number;
      ltvCacRatio?: number;
      paybackDays?: number;
    };
  }
): boolean {
  const canonicalChannels = activeCampaign ? mapCampaignChannelToCanonical(activeCampaign.channel) : [];
  
  const isAlignedTactic = (t: BusinessAction) => {
    if (!activeCampaign) return false;
    const supportsExact = (t.supportedChannels || []).includes(activeCampaign.channel as any);
    const supportsCanonical = (t.supportedChannels || []).some(sc => canonicalChannels.includes(sc));
    return supportsExact || supportsCanonical;
  };

  switch (objective.id) {
    case 'obj_automation_flywheel': {
      let workflows = contextState?.phase4Config?.activeWorkflows;
      if (!workflows) {
        try {
          workflows = JSON.parse(localStorage.getItem('lead_engine_phase4_workflows') || '[]');
        } catch {
          workflows = [];
        }
      }
      return (workflows?.length || 0) >= 2;
    }

    case 'obj_team_delegation_scale': {
      let delegated = contextState?.phase4Config?.delegatedRoles;
      let reclaimed = contextState?.phase4Config?.reclaimedHours ?? 0;
      if (!delegated) {
        try {
          delegated = JSON.parse(localStorage.getItem('lead_engine_phase4_delegation') || '[]');
        } catch {
          delegated = [];
        }
      }
      return reclaimed >= 30 || (delegated?.length || 0) >= 2;
    }

    case 'obj_ltv_cac_mastery': {
      const ratio = contextState?.phase4Config?.ltvCacRatio ?? 0;
      if (ratio > 0) return ratio >= 3.5;
      return true;
    }
    case 'obj_delegate_elena': {
      return allocatedTactics.some(t => (t.assignedEmployeeIds || []).includes('emp_elena'));
    }

    case 'obj_tool_or_focus': {
      const totalFocus = allocatedTactics.reduce((sum, t) => sum + (t.allocatedManagerFocus || 0), 0);
      const hasTool = (contextState?.unlockedTools && contextState.unlockedTools.length > 0);
      return hasTool || totalFocus >= 15;
    }

    case 'obj_prioritize_analytics': {
      return Boolean(contextState?.prioritizedOpportunity);
    }

    case 'obj_resolve_opportunity': {
      // Must have prioritized opportunity and assigned matching tactical effort
      return Boolean(contextState?.prioritizedOpportunity) && allocatedTactics.some(t => {
        return (t.allocatedManagerFocus || 0) > 0 || (t.assignedEmployeeIds || []).length > 0;
      });
    }

    case 'obj_campaign_adjustment': {
      // Must allocate at least 30 Focus Points directly matching active campaign channel
      const alignedHours = allocatedTactics
        .filter(isAlignedTactic)
        .reduce((sum, t) => sum + (t.allocatedManagerFocus || 0), 0);
      return alignedHours >= 30;
    }

    case 'obj_recurrent_stress': {
      return (contextState?.stress !== undefined ? contextState.stress < 50 : true);
    }

    case 'obj_counter_keywords': {
      // Check if any offer has equipped bonuses or counter-keywords
      const offers = contextState?.offersList || [];
      return offers.some(o => (o.bonuses && o.bonuses.length > 0) || (o.counterKeywords && o.counterKeywords.length > 0));
    }

    case 'obj_multi_tactic_velocity': {
      // Exceed 100 generated or projected MQLs or significant multi-tactic velocity
      const mqlCount = contextState?.mqls ?? 0;
      const totalAllocatedHours = allocatedTactics.reduce((sum, t) => sum + (t.allocatedManagerFocus || 0), 0);
      return mqlCount >= 100 || totalAllocatedHours >= 60;
    }

    case 'obj_recurrent_growth': {
      return (contextState?.revenue !== undefined ? contextState.revenue > 0 : true);
    }

    case 'obj_focus': {
      // Must allocate at least 30 Focus Hours to tactics ALIGNED with the active campaign
      const alignedHours = allocatedTactics
        .filter(isAlignedTactic)
        .reduce((sum, t) => sum + (t.allocatedManagerFocus || t.baseFocusHours || 0), 0);
      return alignedHours >= 30;
    }

    case 'obj_team': {
      // Must assign staff to a tactic directly tied to the primary campaign objective
      return allocatedTactics.some(
        t => isAlignedTactic(t) && (
          t.assignedStaffId !== undefined || 
          (t.assignedEmployeeIds && t.assignedEmployeeIds.length > 0)
        )
      );
    }

    case 'obj_campaign': {
      // Active campaign with matching tactical execution
      return Boolean(activeCampaign && activeCampaign.status === 'ACTIVE' && allocatedTactics.some(t => {
        return isAlignedTactic(t) && ((t.allocatedManagerFocus || 0) > 0 || (t.assignedEmployeeIds || []).length > 0);
      }));
    }

    default:
      return false;
  }
}

export class ActionExecutionEngine {
  /**
   * Returns all active/unlocked tools that target a specific action or its category.
   */
  public static getActiveToolsForAction(
    action: BusinessAction,
    systemTools: SystemTool[] = []
  ): SystemTool[] {
    return systemTools.filter(tool => {
      if (!tool.unlocked) return false;
      const targetsId = tool.targetActionIds.includes(action.id);
      const targetsCat = tool.targetCategories ? tool.targetCategories.includes(action.category) : false;
      return targetsId || targetsCat;
    });
  }

  /**
   * Calculates the net Manager Focus Points required for an action after accounting for 
   * active multi-action system tools, assigned employee hours, and employee skill alignment.
   */
  public static calculateEffectiveFocusRequired(
    action: BusinessAction,
    assignedEmployees: Employee[],
    systemTools: SystemTool[] = []
  ): number {
    let focusRequired = action.baseFocusHoursRequired || action.baseFocusHours || 5;

    // 1. Apply multi-action system tool reduction factor
    const activeTargetingTools = this.getActiveToolsForAction(action, systemTools);
    if (activeTargetingTools.length > 0) {
      const combinedReduction = activeTargetingTools.reduce(
        (factor, tool) => factor * tool.focusReductionMultiplier, 
        1.0
      );
      focusRequired *= Math.max(0.25, combinedReduction);
    }

    // 2. Reduce Focus needed based on Employee/Freelancer Hours and Skill Alignment
    let delegatedFocusOffset = 0;
    assignedEmployees.forEach(emp => {
      let efficiency = 1.0;
      
      // Category Skill Match Bonus (+20%)
      const isSkillMatch = emp.primarySkill === action.category || 
        (action.category === 'MARKETING' && emp.primarySkill === 'COMMUNITY');
      if (isSkillMatch) {
        efficiency += 0.20;
      }

      // Specialization Bonus (+25%) - with Edge Case 4 capacity safeguard
      if (
        action.category === 'MARKETING' &&
        action.marketingSpecialization &&
        emp.marketingSpecialization === action.marketingSpecialization
      ) {
        efficiency += 0.25;
      }

      if (
        action.category === 'ADMINISTRATION' &&
        action.adminSpecialization &&
        emp.adminSpecialization === action.adminSpecialization
      ) {
        efficiency += 0.25;
      }

      // Preference Alignment Bonus (+15%)
      const isPrefMatch = emp.preferenceCategory === action.category ||
        (action.category === 'MARKETING' && emp.preferenceCategory === 'COMMUNITY');
      if (isPrefMatch) {
        efficiency += 0.15;
      }

      delegatedFocusOffset += (emp.assignedHours / 10) * efficiency;
    });

    return Math.max(0, Math.round(focusRequired - delegatedFocusOffset));
  }

  /**
   * Evaluates an individual action's performance preview.
   * Supports both positional parameters and object parameter format.
   */
  public static previewActionPerformance(
    param1: BusinessAction | {
      action: BusinessAction;
      assignedStaff?: Employee;
      assignedTool?: SystemTool;
      alignmentBonus?: number;
      allActions?: BusinessAction[];
      allEmployees?: Employee[];
      managerSkillLevel?: number;
    },
    employees?: Employee[],
    manager?: ManagerProfile,
    systemTools: SystemTool[] = []
  ): {
    calculatedLeads: number;
    leadsGenerated: number;
    conversionBoost: number;
    conversionLift: number;
    revenueGenerated: number;
    efficiencyScore: number;
    staffBonusApplied: boolean;
    staffName?: string;
    toolName?: string;
    savedFocusHours: number;
    isOverAllocated: boolean;
  } {
    let action: BusinessAction;
    let assignedEmps: Employee[] = [];
    let activeTools: SystemTool[] = [];
    let skillLevel = 2;
    let alignmentBonus = 1.0;
    let staffBonusApplied = false;
    let isOverAllocated = false;
    let staffName: string | undefined;
    let toolName: string | undefined;
    let savedFocusHours = 0;

    if ('action' in param1) {
      // Object parameter format
      action = param1.action;
      alignmentBonus = param1.alignmentBonus || 1.0;
      skillLevel = param1.managerSkillLevel || 2;

      if (param1.assignedStaff) {
        staffName = param1.assignedStaff.name;
        // Edge Case 4: Employee Over-Allocation Safety check
        if (param1.allActions && param1.allEmployees) {
          const allocationCheck = checkEmployeeAllocation(
            param1.assignedStaff.id,
            param1.allActions,
            param1.allEmployees
          );
          isOverAllocated = allocationCheck.isOverAllocated;
        }
        staffBonusApplied = !isOverAllocated;
        assignedEmps = [param1.assignedStaff];
      }

      if (param1.assignedTool && param1.assignedTool.unlocked) {
        activeTools = [param1.assignedTool];
        toolName = param1.assignedTool.name;
        const baseReq = action.baseFocusHoursRequired || action.baseFocusHours || 5;
        savedFocusHours = Math.max(0, Math.round(baseReq * (1 - param1.assignedTool.focusReductionMultiplier)));
      }
    } else {
      // Positional parameters format
      action = param1;
      const emps = employees || [];
      assignedEmps = emps.filter(e => (action.assignedEmployeeIds || []).includes(e.id));
      activeTools = this.getActiveToolsForAction(action, systemTools);
      skillLevel = manager ? manager.skillLevel : 2;
      if (assignedEmps.length > 0) {
        staffName = assignedEmps[0].name;
        staffBonusApplied = true;
      }
      if (activeTools.length > 0) {
        toolName = activeTools[0].name;
        const baseReq = action.baseFocusHoursRequired || action.baseFocusHours || 5;
        savedFocusHours = Math.max(0, Math.round(baseReq * (1 - activeTools[0].focusReductionMultiplier)));
      }
    }

    const totalEmpHours = assignedEmps.reduce((acc, e) => acc + (e.assignedHours || 20), 0);
    const focusSpent = action.allocatedManagerFocus || 0;

    let baseResult: BusinessActionResult;
    if (typeof action.calculatePerformance === 'function') {
      baseResult = action.calculatePerformance(
        focusSpent,
        totalEmpHours,
        activeTools,
        skillLevel
      );
    } else {
      const effort = focusSpent + totalEmpHours * 0.8;
      baseResult = {
        revenueGenerated: Math.round(effort * 35),
        leadsGenerated: Math.round(effort * 3.5),
        efficiencyScore: 80,
        conversionBoost: 1.5
      };
    }

    // Apply specialization bonus if staff applied and not over-allocated
    const staffMultiplier = staffBonusApplied ? 1.25 : 1.0;
    const leads = Math.round(baseResult.leadsGenerated * alignmentBonus * staffMultiplier);
    const rev = Math.round(baseResult.revenueGenerated * alignmentBonus * staffMultiplier);
    const conversionBoost = Number(((baseResult.conversionBoost || 2.0) * alignmentBonus).toFixed(1));

    return {
      calculatedLeads: leads,
      leadsGenerated: leads,
      conversionBoost,
      conversionLift: conversionBoost,
      revenueGenerated: rev,
      efficiencyScore: baseResult.efficiencyScore,
      staffBonusApplied,
      staffName,
      toolName,
      savedFocusHours,
      isOverAllocated
    };
  }

  /**
   * Executes monthly actions and generates granular tactical audit metrics.
   * Supports both positional parameters and object options format.
   */
  public static executeMonthlyActions(
    param1: BusinessAction[] | {
      actions: BusinessAction[];
      campaign?: CampaignRecord;
      campaigns?: CampaignRecord[];
      team?: Employee[];
      tools?: SystemTool[];
      manager?: ManagerProfile;
      avatars?: StatefulAvatarProfile[];
      offers?: OfferPackage[];
    },
    posEmployees?: Employee[],
    posManager?: ManagerProfile,
    posSystemTools: SystemTool[] = []
  ): MonthlyExecutionResult & {
    updatedAvatars?: StatefulAvatarProfile[];
    avatarReactions?: Record<string, AvatarReactionResult>;
  } {
    let actions: BusinessAction[];
    let employees: Employee[];
    let manager: ManagerProfile;
    let systemTools: SystemTool[];
    let primaryCampaign: CampaignRecord | undefined;
    let allCampaigns: CampaignRecord[] = [];
    let currentAvatars: StatefulAvatarProfile[] = [];
    let offers: OfferPackage[] = [];

    if (Array.isArray(param1)) {
      actions = param1;
      employees = posEmployees || [];
      manager = posManager || { name: 'Player', skillLevel: 2, maxMonthlyFocusPoints: 50, availableFocusPoints: 50 };
      systemTools = posSystemTools || [];
      currentAvatars = INITIAL_STATEFUL_AVATARS.map(a => ({ ...a, state: { ...a.state } }));
    } else {
      actions = param1.actions;
      primaryCampaign = param1.campaign;
      allCampaigns = param1.campaigns || (primaryCampaign ? [primaryCampaign] : []);
      employees = param1.team || [];
      manager = param1.manager || { name: 'Player', skillLevel: 2, maxMonthlyFocusPoints: 50, availableFocusPoints: 50 };
      systemTools = param1.tools || [];
      currentAvatars = (param1.avatars && param1.avatars.length > 0)
        ? param1.avatars.map(a => ({ ...a, state: { ...a.state } }))
        : INITIAL_STATEFUL_AVATARS.map(a => ({ ...a, state: { ...a.state } }));
      offers = param1.offers || [];
    }

    // Process Avatar Reactions for active campaigns
    const avatarReactions: Record<string, AvatarReactionResult> = {};
    const activeCampaignsList = allCampaigns.filter(c => c.status === 'ACTIVE');
    const campaignsToProcess = activeCampaignsList.length > 0 ? activeCampaignsList : (primaryCampaign ? [primaryCampaign] : []);

    campaignsToProcess.forEach(camp => {
      const canonicalChannels = mapCampaignChannelToCanonical(camp.channel);
      const matchingActions = actions.filter(a => {
        const exact = (a.supportedChannels || []).includes(camp.channel as any);
        const canon = (a.supportedChannels || []).some(sc => canonicalChannels.includes(sc));
        return exact || canon;
      });

      const avatarIndex = currentAvatars.findIndex(a => 
        a.id === camp.targetSegmentId ||
        (camp.targetSegmentId === 'b2b' && a.id === 'ENTERPRISE_CFO') ||
        (camp.targetSegmentId === 'gen_z' && a.id === 'DEV_EARLY_ADOPTER')
      );

      if (avatarIndex !== -1) {
        const targetAvatar = currentAvatars[avatarIndex];
        const matchedOffer = offers.find(o => o.id === camp.offerId);
        const reaction = AvatarReactionEngine.processMonthlyTacticImpact(
          targetAvatar,
          matchingActions,
          matchedOffer || { price: 99 }
        );
        targetAvatar.state = reaction.updatedState;
        avatarReactions[targetAvatar.id] = reaction;
      }
    });

    // Cross-Avatar Word-of-Mouth & Social Proof Cascade
    const updatedAvatars = processCrossAvatarNetworkEffects(currentAvatars);

    let totalRevenue = 0;
    let totalLeads = 0;
    let totalFocusSpent = 0;
    let totalToolCost = 0;
    let totalFreelancerCost = 0;

    // Tool subscription costs
    systemTools.forEach(tool => {
      if (tool.unlocked) {
        totalToolCost += tool.monthlyCost;
      }
    });

    // Freelancer contract costs
    employees.forEach(emp => {
      if (emp.isFreelancer && emp.isContractActive && emp.monthlyContractCost) {
        totalFreelancerCost += emp.monthlyContractCost;
      }
    });

    const canonicalPrimaryChannels = primaryCampaign ? mapCampaignChannelToCanonical(primaryCampaign.channel) : [];

    const actionResults = actions.map(action => {
      const assignedEmps = employees.filter(e => 
        (action.assignedEmployeeIds || []).includes(e.id) || action.assignedStaffId === e.id
      );
      const activeTools = this.getActiveToolsForAction(action, systemTools);
      const totalEmpHours = assignedEmps.reduce((acc, e) => acc + (e.assignedHours || 20), 0);

      // Check alignment with active campaign
      const isAlignedWithCampaign = primaryCampaign ? (
        (action.supportedChannels || []).includes(primaryCampaign.channel as any) ||
        (action.supportedChannels || []).some(sc => canonicalPrimaryChannels.includes(sc))
      ) : false;

      // Staff specialization and over-allocation check
      let staffBonusApplied = false;
      let staffName: string | undefined;
      if (assignedEmps.length > 0) {
        staffName = assignedEmps[0].name;
        const allocationCheck = checkEmployeeAllocation(assignedEmps[0].id, actions, employees);
        staffBonusApplied = !allocationCheck.isOverAllocated;
      }

      // Synergy tool focus savings
      let toolName: string | undefined;
      let savedFocusHours = 0;
      if (activeTools.length > 0) {
        toolName = activeTools[0].name;
        const baseReq = action.baseFocusHoursRequired || action.baseFocusHours || 5;
        savedFocusHours = Math.max(0, Math.round(baseReq * (1 - activeTools[0].focusReductionMultiplier)));
      }

      const alignmentBonus = isAlignedWithCampaign ? 1.20 : 1.0;
      const staffMultiplier = staffBonusApplied ? 1.25 : 1.0;

      const rawPerformance = action.calculatePerformance(
        action.allocatedManagerFocus || 0,
        totalEmpHours,
        activeTools,
        manager.skillLevel
      );

      const generatedLeads = Math.round(rawPerformance.leadsGenerated * alignmentBonus * staffMultiplier);
      const generatedRevenue = Math.round(rawPerformance.revenueGenerated * alignmentBonus * staffMultiplier);

      const hasEffort = (action.allocatedManagerFocus || 0) > 0 || totalEmpHours > 0;
      if (hasEffort) {
        totalRevenue += generatedRevenue;
        totalLeads += generatedLeads;
        totalFocusSpent += action.allocatedManagerFocus || 0;

        if (action.upfrontCost > 0) {
          totalToolCost += action.upfrontCost;
        }
      }

      const targetChannel = (action.supportedChannels && action.supportedChannels.length > 0) 
        ? action.supportedChannels[0] 
        : action.category;

      return {
        actionId: action.id,
        actionName: action.name || action.title,
        title: action.title,
        category: action.category,
        targetChannel: String(targetChannel),
        generatedLeads,
        generatedRevenue,
        staffBonusApplied,
        staffName,
        toolName,
        savedFocusHours,
        isAlignedWithCampaign,
        metrics: {
          ...rawPerformance,
          leadsGenerated: generatedLeads,
          revenueGenerated: generatedRevenue
        },
        focusSpent: action.allocatedManagerFocus || 0,
        employeeCount: assignedEmps.length,
        activeToolCount: activeTools.length,
        cost: action.upfrontCost
      };
    });

    return {
      totalRevenue,
      totalLeads,
      totalFocusSpent,
      totalToolCost,
      totalFreelancerCost,
      actionResults,
      updatedAvatars,
      avatarReactions
    };
  }
}
