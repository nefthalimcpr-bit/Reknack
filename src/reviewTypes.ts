export type DecisionCategory = 'MARKETING' | 'OPERATIONS' | 'HR' | 'FINANCE' | 'STRATEGY';

export interface MonthlyMetricSnapshot {
  month: number;
  grossRevenue: number;
  revenueBreakdown: {
    baselineOrganic: number;
    marketingCampaigns: number;
    upsellCrossSell: number;
    oneTimeInjections: number; // Board / Company budget additions
  };
  startingBudget: number;
  budgetAddedByCompany: number;
  budgetGeneratedByRevenue: number; // Reinvested revenue
  endingBudget: number;
  budgetAllocationRatio: Record<DecisionCategory, number>; // e.g., { MARKETING: 0.4, OPERATIONS: 0.2 ... }
  teamBurnout: number;
  cac: number;
  csat: number;
}

export interface ActionAuditLog {
  month: number;
  actionId: string;
  category: DecisionCategory;
  label: string;
  cost: number;
  intendedGoal: string;
  actualImpactSummary: string;
  tradeOffObserved: string;
  // Granular per-tactic audit entries
  tacticId?: string;
  tacticName?: string;
  actualImpact?: string;
  efficiencyDiagnostic?: string;
  alignmentScore?: string;
}

export interface SkillGapAnalysis {
  competency: string;
  score: number; // 0 - 100
  observedPattern: string;
  recommendation: string;
  isPrimaryStrength?: boolean;
}

export interface ExecutiveEvaluationContext {
  snapshots: MonthlyMetricSnapshot[];
  logs: ActionAuditLog[];
  currentTurn?: number;
  budget?: number;
  currentCosts?: number;
  businessActions?: any[];
  teamDossiers?: Record<string, any>;
  systemTools?: any[];
  selectedTools?: string[];
  prioritizedKpis?: Record<string, any>;
  prioritizedOpportunity?: any;
  campaigns?: any[];
  catalog?: any[];
  wellnessLevel?: number;
}

export interface ComprehensiveReviewData {
  snapshots: MonthlyMetricSnapshot[];
  actionLogs: ActionAuditLog[];
  identifiedSkillGaps: SkillGapAnalysis[];
}
