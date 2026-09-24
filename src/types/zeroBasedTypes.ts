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

export interface BusinessActionResult {
  revenueGenerated: number;
  leadsGenerated: number;
  efficiencyScore: number;
  nurtureScore?: number;
  awarenessReach?: number;
}

export interface BusinessAction {
  id: string;
  title: string;
  category: ActionCategory;
  adminSpecialization?: AdminSpecialization; // Tailored to HR or Finance when category is ADMINISTRATION
  marketingSpecialization?: MarketingSpecialization; // Tailored to Campaigns, Community, or Sales when category is MARKETING
  funnelStages?: FunnelStage[]; // e.g. ['AWARENESS', 'NURTURE'] for blog/podcast/video
  description: string;
  
  // Requirements
  baseFocusHoursRequired: number; // Manager Focus Points required at Tier 0 ($0)
  requiredManagerSkillLevel: number; // Min manager level to unlock
  reqStats?: Record<string, number>; // Stats requirements (creativity, persuasion, strategy, etc.)
  
  // Financials & Costs
  upfrontCost: number; // $0 for zero-based actions, or monthly budget
  
  // Assignment State
  allocatedManagerFocus: number;
  assignedEmployeeIds: string[];
  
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
    title: string;
    category: ActionCategory;
    metrics: BusinessActionResult;
    focusSpent: number;
    employeeCount: number;
    activeToolCount: number;
  }>;
}
