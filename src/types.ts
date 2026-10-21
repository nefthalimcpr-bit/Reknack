export interface QualityImprovement {
  id: string;
  name: string;
  cost: number;
  isUnlocked: boolean;
  desc: string;
}

export interface Promotion {
  id: string;
  type: 'discount' | 'event' | 'package';
  name: string;
  cost: number;
  isActive: boolean;
  desc: string;
}

export interface StackableBonus {
  id: string;
  name: string;
  perceivedValue: number;
  active: boolean;
  desc: string;
  counterKeywords?: string[];
}

export type PricingModel =
  | 'unit_service'        // Unit / Per-Service Pricing
  | 'hourly_rate'         // Hourly Rate (Time-Based)
  | 'project_fixed'       // Project-Based (Fixed Fee)
  | 'recurring_sub'       // Recurring Subscription
  | 'bundle_package'      // Bundled Packaging (Bundle)
  | 'membership'          // Membership Pricing
  | 'retainer'            // Retainer Fee
  | 'usage_based'         // Pay-As-You-Go (Usage-Based)
  | 'performance_based'   // Pay-per-Result (Performance-Based)
  | 'two_part_tariff'     // Two-Part Tariff
  | 'freemium'            // Freemium Model
  | 'tiered_pricing';     // Tiered Pricing

export type PricingStrategy =
  | 'anchor_pricing'
  | 'bundling'
  | 'volume_discrimination'
  | 'psychological_pricing'
  | 'loss_leader'
  | 'captive_pricing'
  | 'urgency_scarcity';

export interface CatalogItem {
  id: string;
  name: string;
  price: number;
  description: string;
  type: 'core' | 'addon';
  seasonality: string;
  promoBudget: number;
  isActive: boolean;
  demandCurve: number[];
  improvements: QualityImprovement[];
  promotions: Promotion[];
  // Value Proposition attributes
  targetAvatarId?: string;
  tangibleOutcome?: string;
  guaranteeType?: 'none' | 'guar_30day' | 'guar_performance' | 'guar_keep_bonuses' | 'guar_conditional_60';
  bonuses?: StackableBonus[];
  scarcityUrgency?: 'none' | 'cohort_cap' | 'fast_action_deadline' | 'limited_onboarding';
  // Advanced Pricing & Campaign Alignment
  pricingModel?: PricingModel;
  pricingStrategies?: PricingStrategy[];
  counterKeywords?: string[];
  campaignFlight?: '1_week_blitz' | '2_week_wave' | '4_week_month';
  campaignAdObjective?: 'AWARENESS' | 'CLICKS' | 'DOWNLOADS' | 'WHATSAPP_MESSAGE' | 'SUBSCRIPTION' | 'SELL' | 'REMARKETING';
}

export interface SimulationResults {
  execution_status: {
    success: boolean;
    error_message?: string;
  };
  cmo_briefing: {
    from: string;
    channel: string;
    subject_or_header: string;
    monthly_goal: string;
    target_priority: string;
    feedback_and_encouragement: string;
    strategic_insight: string;
    active_recall_challenge: string;
  };
  simulation_results: {
    metrics: {
      impressions: number;
      leads_generated: number;
      conversion_rate: number;
      total_revenue: number;
      customer_acquisition_cost: number;
    };
    resource_state: {
      remaining_budget: number;
      available_hours: number;
      stress_index: number;
    };
    gamification: {
      xp_earned: number;
      stat_points_available: number;
    };
    customer_feedback_samples: Array<{
      avatar: string;
      segment: string;
      action_taken: string;
      reasoning: string;
    }>;
  };
}

export interface GameState {
  budget: number;
  xp: number;
  turn: number;
  stress: number;
  victoryPoints: number;
  unlockedTools: string[];
  toolTiers: Record<string, number>;
  toolDiscounts: string[];
  hiredTeam: string[];
  freelanceHours: number;
  advancedActions: Array<{id: string, name: string, baseHours: number, cost: number, desc: string}>;
  insightLevels: Record<string, number>;
  unallocatedStats: number;
  goals: {
    oneMonth: { revenue: number; mqls: number; description: string } | null;
    threeMonth: { revenue: number; mqls: number; description: string } | null;
  };
  kpis: {
    revenue: number;
    mqls: number;
    satisfaction: number;
  };
}
