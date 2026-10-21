export type ActionCategory = 'MARKETING' | 'OPERATIONS' | 'COMMUNITY' | 'ADMINISTRATION';

export type AdminSpecialization = 'HR' | 'FINANCE' | 'GENERAL';
export type MarketingSpecialization = 'CAMPAIGNS' | 'COMMUNITY' | 'SALES';

export type FunnelStage = 'AWARENESS' | 'NURTURE' | 'CONVERSION' | 'RETENTION';

export interface Employee {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  primarySkill: ActionCategory;
  preferenceCategory: ActionCategory; // Boosts morale/efficiency if matched
  adminSpecialization?: AdminSpecialization; // Tailored specialization for Administration (HR/Talent vs Finance)
  marketingSpecialization?: MarketingSpecialization; // Tailored specialization for Marketing & Community (Campaigns vs Community vs Sales)
  availableHours: number; // Max hours per month (e.g., 40 for full-time, 20 for contractor)
  assignedHours: number;
  isFreelancer?: boolean;
  monthlyContractCost?: number; // Cost for 1-month contract sprint
  isContractActive?: boolean;   // Whether the 1-month contract is paid this month
  stats?: Record<string, number>;
  desc?: string;
}

export interface SystemTool {
  id: string;
  name: string;
  monthlyCost: number;
  requiredSkillLevel: number; // Locked by manager skill level
  focusReductionMultiplier: number; // e.g. 0.6 reduces Manager Focus Points needed by 40%
  performanceMultiplier: number;    // e.g. 1.4 boosts output metrics by 40%
  unlocked: boolean;
  description: string;
  targetActionIds: string[];        // Can target multiple action types
  targetCategories?: ActionCategory[];
}

export type TacticChannel = 'SEO' | 'PAID_SOCIAL' | 'EMAIL_NURTURE' | 'COMMUNITY' | 'PODCAST';

export interface CampaignRecord {
  id: string;
  name: string;
  channel: string;
  targetSegmentId: string;
  offerId: string;
  budget: number;
  expectedLeads: string;
  expectedConversion: string;
  description: string;
  objective: string;
  tacticTags: string[];
  status: 'ACTIVE' | 'STANDBY';
}

export interface BusinessActionResult {
  revenueGenerated: number;
  leadsGenerated: number;
  efficiencyScore: number;
  nurtureScore?: number;
  awarenessReach?: number;
  conversionBoost?: number;
}

export interface BusinessAction {
  id: string;
  name?: string; // Tactic name (matches user interface)
  title: string;
  category: ActionCategory;
  adminSpecialization?: AdminSpecialization; // Tailored to HR or Finance when category is ADMINISTRATION
  marketingSpecialization?: MarketingSpecialization; // Tailored to Campaigns, Community, or Sales when category is MARKETING
  funnelStages?: FunnelStage[]; // e.g. ['AWARENESS', 'NURTURE'] for blog/podcast/video
  description: string;
  
  // Tactical Execution Channels
  channel?: TacticChannel | string;
  supportedChannels: TacticChannel[];
  funnelStage?: 'TOP_OF_FUNNEL' | 'MIDDLE_OF_FUNNEL' | 'BOTTOM_OF_FUNNEL' | FunnelStage;
  reachVolume?: number;
  
  // Requirements & Effort
  baseFocusHoursRequired: number; // Manager Focus Points required at Tier 0 ($0)
  baseFocusHours: number; // Alias matching BusinessAction spec
  requiredManagerSkillLevel: number; // Min manager level to unlock
  reqStats?: Record<string, number>; // Stats requirements (creativity, persuasion, strategy, etc.)
  
  // Financials & Costs
  upfrontCost: number; // $0 for zero-based actions, or monthly budget
  baseBudgetCost: number; // Alias matching BusinessAction spec
  
  // Assignment State
  allocatedManagerFocus: number;
  assignedEmployeeIds: string[];
  assignedStaffId?: string; // Primary assigned staff member ID
  assignedToolId?: string; // Active synergy tool ID
  
  // Performance Output Calculation
  calculatePerformance: (
    focusSpent: number,
    employeeHoursSpent: number,
    activeTools: SystemTool[],
    managerSkillLevel: number
  ) => BusinessActionResult;
}

export interface ManagerProfile {
  name: string;
  skillLevel: number; // Levels 1-10
  maxMonthlyFocusPoints: number; // Base focus capacity
  availableFocusPoints: number;
}

export interface MonthlyExecutionResult {
  totalRevenue: number;
  totalLeads: number;
  totalFocusSpent: number;
  totalToolCost: number;
  totalFreelancerCost: number;
  actionResults: Array<{
    actionId: string;
    actionName: string;
    title: string;
    category: ActionCategory;
    targetChannel: string;
    generatedLeads: number;
    generatedRevenue: number;
    staffBonusApplied: boolean;
    staffName?: string;
    toolName?: string;
    savedFocusHours: number;
    isAlignedWithCampaign: boolean;
    metrics: BusinessActionResult;
    focusSpent: number;
    employeeCount: number;
    activeToolCount: number;
    cost?: number;
  }>;
}

// 1. Stateful Avatar Entity Schema (Dynamic Memory)
export interface StatefulAvatarProfile {
  id: string;
  name: string; // e.g., "Enterprise CFO", "Gen-Z Founder"
  
  // 1. IMMUTABLE BASELINES (Defined per Persona)
  baselineTAM: number; // e.g., 50,000 potential buyers
  priceSensitivity: number; // 0.0 (insensitive) to 2.0 (hyper-sensitive)
  channelAffinity: Record<string, number>; // e.g., { LINKEDIN: 1.4, TIKTOK: 0.2 }
  preferredOfferTypes: string[]; // ['CASE_STUDY', 'ROI_CALCULATOR', 'FREE_TRIAL']
  
  // 2. MUTABLE STATE (Updated Every Simulation Month)
  state: {
    brandAwareness: number;    // 0% to 100% (0.0 to 1.0)
    brandTrust: number;        // -1.0 (Skeptical) to +1.0 (Brand Advocate)
    adFatigue: number;         // 0.0 (Fresh) to 1.0 (Completely Burned Out)
    reachedMarketShare: number;// % of total TAM captured (0.0 to 1.0)
    lastSeenTacticType: string | null;
  };
}

export interface OfferPackage {
  id?: string;
  name?: string;
  price: number;
  type?: string;
  targetAvatarId?: string;
  description?: string;
  [key: string]: any;
}

export interface AvatarReactionResult {
  updatedState: StatefulAvatarProfile['state'];
  effectiveConversionMultiplier: number;
  adFatiguePenalty: number;
  brandTrustBonus: number;
  offerFitMultiplier: number;
  tamSaturationMultiplier: number;
  netAwarenessDelta: number;
  netTrustDelta: number;
  netFatigueDelta: number;
  explanation: string;
}

export interface NetworkSpilloverRule {
  sourceAvatarId: string; // "DEV_EARLY_ADOPTER"
  targetAvatarId: string; // "ENTERPRISE_CFO"
  spilloverThreshold: number; // Must reach 30% or 40% Trust in Devs
  trustBoost: number; // +0.25 Trust granted to CFO
}
