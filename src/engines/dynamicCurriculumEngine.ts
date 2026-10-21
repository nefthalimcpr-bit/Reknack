import { RoleSpecializationId, ROLE_SPECIALIZATIONS } from '../data/learningPathsData';

/**
 * ============================================================================
 * 1. BOUNDED INITIAL STATE GENERATOR (CurriculumConfigurator)
 * ============================================================================
 * Seeds the simulation for Marketing Manager (Demand Generation) with
 * randomized bounded parameters at Turn 1.
 */
export interface MarketingManagerSeedState {
  cashBudgetCeiling: number;        // $15,000 – $40,000 / month
  startingManagerStress: number;     // 10% – 30%
  baselineBlendedCAC: number;        // $85 – $160 / acquisition
  startingBrandAwareness: number;    // 0.05 – 0.18 (5% – 18%)
  adSaturationThreshold: number;     // 150 – 350 MQLs before diminishing returns
  orphanTacticPenaltyMultiplier: number; // 1.35x CAC inflation for unaligned tactics
  seededAtTurn: number;
}

export class CurriculumConfigurator {
  public static generateMarketingManagerSeed(): MarketingManagerSeedState {
    const cashBudgetCeiling = randomRange(15000, 40000);
    const startingManagerStress = randomRange(10, 30);
    const baselineBlendedCAC = randomRange(85, 160);
    const startingBrandAwareness = Number((Math.random() * (0.18 - 0.05) + 0.05).toFixed(3));
    const adSaturationThreshold = randomRange(150, 350);

    return {
      cashBudgetCeiling,
      startingManagerStress,
      baselineBlendedCAC,
      startingBrandAwareness,
      adSaturationThreshold,
      orphanTacticPenaltyMultiplier: 1.35,
      seededAtTurn: 1
    };
  }
}

/**
 * ============================================================================
 * 2. OBJECTIVES SCHEMA & PROTOCOL
 * ============================================================================
 */
export interface EvaluationContext {
  turn: number;
  currentBudgetCeiling: number;
  currentSpend: number;
  blendedCAC: number;
  revenue: number;
  mqls: number;
  teamStress: number;
  managerAllocatedFocus: number;
  managerMaxFocus: number;
  cohesionScore: number;          // 0.0 to 1.0 (proportion of spend aligned with campaign channel)
  orphanTacticsCount: number;
  activeTacticsCount: number;
  evergreenTacticsSpend: number;
  totalTacticalSpend: number;
  delegatedTasksCount: number;
  totalAssignedTasksCount: number;
  targetAvatarAwareness: number;  // 0.0 to 1.0
  activeCampaignsCount: number;
  activeCampaignChannelsCount: number;
  ltvCacRatio: number;
  averageAdFatigue: number;       // 0.0 to 1.0
  activeAutomationToolsCount: number;
  activeWorkflowsCount: number;
  hasAnchorPriceTier: boolean;
  activeOfferPrice: number;
  minimumPriceFloor: number;
  salesCapacityUtilization: number; // 0.0 to 1.0
  varianceAuditCompleted: boolean;
  unlockedToolsCount: number;
  mofuConversionLift: number;     // percentage lift e.g. 15%
}

export interface DynamicObjectiveTemplate {
  id: string; // e.g. 'OBJ-01'
  name: string;
  tabLabel: string;
  targetTab: 'Analytics' | 'Campaign' | 'Tactics' | 'Business' | 'Offers' | 'Target Market' | 'Review';
  coreLearningGoal: string;
  goalIndex: number; // 1 to 10
  descriptionTemplate: string;
  rangeMin: number;
  rangeMax: number;
  unit: string;
  comparison: 'LTE' | 'GTE';
  evaluate: (ctx: EvaluationContext, target: number) => {
    isMet: boolean;
    currentValue: number;
    formattedCurrent: string;
    formattedTarget: string;
  };
}

export interface DynamicObjectiveInstance {
  id: string;
  templateId: string;
  title: string;
  description: string;
  tabLabel: string;
  targetTab: 'Analytics' | 'Campaign' | 'Tactics' | 'Business' | 'Offers' | 'Target Market' | 'Review';
  coreLearningGoal: string;
  calculatedTarget: number;
  unit: string;
  comparison: 'LTE' | 'GTE';
  currentValue: number;
  formattedCurrent: string;
  formattedTarget: string;
  isCompleted: boolean;
}

/**
 * ============================================================================
 * 3. STANDARDIZED FOUNDATIONAL ONBOARDING PIPELINE (Turn 1 / Month 1)
 * ============================================================================
 */
export class ProgressiveOnboardingPipeline {
  public static getStandardOnboardingObjectives(seedState: MarketingManagerSeedState): DynamicObjectiveInstance[] {
    return [
      {
        id: 'onboard_funnel_audit',
        templateId: 'ONBOARD-01',
        title: 'Diagnostic Funnel Audit',
        description: 'Inspect Tab 3 (Campaigns) and Tab 5 (Analytics) to identify whether Top, Middle, or Bottom of Funnel has the lowest conversion efficiency.',
        tabLabel: 'Tab 3: Campaigns / Tab 5: Analytics',
        targetTab: 'Analytics',
        coreLearningGoal: 'Platform Navigation & Bottleneck Isolation',
        calculatedTarget: 1,
        unit: 'audit',
        comparison: 'GTE',
        currentValue: 0,
        formattedCurrent: 'Pending Audit',
        formattedTarget: '1 Funnel Audit',
        isCompleted: false
      },
      {
        id: 'onboard_strategy_cohesion',
        templateId: 'ONBOARD-02',
        title: '100% Strategy-Tactic Cohesion',
        description: 'Allocate 100% of spent Manager Focus Points (MFP) and budget exclusively to tactics matching active campaign channel tags (#CohesionScore = 1.0, 0 orphans).',
        tabLabel: 'Tab 4: Tactics',
        targetTab: 'Tactics',
        coreLearningGoal: 'Strategy-Tactic Alignment',
        calculatedTarget: 100,
        unit: '%',
        comparison: 'GTE',
        currentValue: 0,
        formattedCurrent: '0%',
        formattedTarget: '100% Cohesion',
        isCompleted: false
      },
      {
        id: 'onboard_budget_pacing',
        templateId: 'ONBOARD-03',
        title: 'Baseline Budget Deployment',
        description: 'Deploy between 80% and 100% of the allocated monthly cash budget without exceeding the 80% team fatigue cap.',
        tabLabel: 'Tab 6: Analytics & P&L',
        targetTab: 'Analytics',
        coreLearningGoal: 'Full-Funnel Budget Pacing',
        calculatedTarget: 80,
        unit: '%',
        comparison: 'GTE',
        currentValue: 0,
        formattedCurrent: '0%',
        formattedTarget: '80% - 100% Deployed',
        isCompleted: false
      }
    ];
  }
}

/**
 * ============================================================================
 * 4. DYNAMIC OBJECTIVES POOL (20 Objectives mapped to MM Goals)
 * ============================================================================
 */
export const DYNAMIC_OBJECTIVES_LIBRARY: DynamicObjectiveTemplate[] = [
  {
    id: 'OBJ-01',
    name: 'Blended CAC Ceiling',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    coreLearningGoal: 'Multi-Channel CAC Management',
    goalIndex: 6,
    descriptionTemplate: 'Maintain Blended CAC strictly below target ceiling of ${target}/lead.',
    rangeMin: 75,
    rangeMax: 120,
    unit: '$/lead',
    comparison: 'LTE',
    evaluate: (ctx, target) => {
      const val = ctx.blendedCAC;
      return {
        isMet: val > 0 && val <= target,
        currentValue: val,
        formattedCurrent: `$${Math.round(val)}`,
        formattedTarget: `< $${target}`
      };
    }
  },
  {
    id: 'OBJ-02',
    name: 'Evergreen Budget Allocation',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Tactics',
    coreLearningGoal: 'Sprint vs. Compound Asset Management',
    goalIndex: 3,
    descriptionTemplate: 'Allocate at least {target}% of total tactical budget to Evergreen assets (SEO, Content, Community).',
    rangeMin: 20,
    rangeMax: 45,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const pct = ctx.totalTacticalSpend > 0
        ? Math.round((ctx.evergreenTacticsSpend / ctx.totalTacticalSpend) * 100)
        : 0;
      return {
        isMet: pct >= target,
        currentValue: pct,
        formattedCurrent: `${pct}%`,
        formattedTarget: `≥ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-03',
    name: 'Focus Point Redistribution',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    coreLearningGoal: 'Operational Capacity Balancing',
    goalIndex: 1,
    descriptionTemplate: 'Allocate at least {target} Manager Focus Points (MFP) to high-leverage execution tasks.',
    rangeMin: 10,
    rangeMax: 22,
    unit: 'MFP',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const val = ctx.managerAllocatedFocus;
      return {
        isMet: val >= target,
        currentValue: val,
        formattedCurrent: `${val} MFP`,
        formattedTarget: `≥ ${target} MFP`
      };
    }
  },
  {
    id: 'OBJ-04',
    name: 'Strategy-Tactic Cohesion',
    tabLabel: 'Tab 3: Campaigns',
    targetTab: 'Campaign',
    coreLearningGoal: 'Strategy-Tactic Alignment',
    goalIndex: 2,
    descriptionTemplate: 'Achieve a campaign-to-tactic channel cohesion score of at least {target}%.',
    rangeMin: 85,
    rangeMax: 100,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const pct = Math.round(ctx.cohesionScore * 100);
      return {
        isMet: pct >= target,
        currentValue: pct,
        formattedCurrent: `${pct}%`,
        formattedTarget: `≥ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-05',
    name: 'Tech Stack Efficiency',
    tabLabel: 'Tab 7: Tools & Review',
    targetTab: 'Tactics',
    coreLearningGoal: 'Tech Stack Leverage',
    goalIndex: 1,
    descriptionTemplate: 'Configure active software tools to reduce operational MFP overhead by at least {target}%.',
    rangeMin: 15,
    rangeMax: 35,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const overheadReductionPct = Math.min(50, ctx.activeAutomationToolsCount * 12);
      return {
        isMet: overheadReductionPct >= target,
        currentValue: overheadReductionPct,
        formattedCurrent: `${overheadReductionPct}% saved`,
        formattedTarget: `≥ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-06',
    name: 'Break-Even Surplus',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    coreLearningGoal: 'Unit Economic Alignment',
    goalIndex: 4,
    descriptionTemplate: 'Exceed Break-Even Sales Volume (Q_BE) by at least +{target}% in sales revenue.',
    rangeMin: 15,
    rangeMax: 40,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const surplusPct = ctx.currentSpend > 0
        ? Math.max(0, Math.round(((ctx.revenue - ctx.currentSpend) / ctx.currentSpend) * 100))
        : 0;
      return {
        isMet: surplusPct >= target,
        currentValue: surplusPct,
        formattedCurrent: `+${surplusPct}%`,
        formattedTarget: `≥ +${target}%`
      };
    }
  },
  {
    id: 'OBJ-07',
    name: 'Price Floor Validation',
    tabLabel: 'Tab 2: Strategy & Offer',
    targetTab: 'Offers',
    coreLearningGoal: 'Value-Based Pricing Elasticity',
    goalIndex: 1,
    descriptionTemplate: 'Set offer pricing at least {target}% above the estimated Minimum Cost Delivery Floor.',
    rangeMin: 10,
    rangeMax: 25,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const marginAboveFloor = ctx.minimumPriceFloor > 0
        ? Math.round(((ctx.activeOfferPrice - ctx.minimumPriceFloor) / ctx.minimumPriceFloor) * 100)
        : 35;
      return {
        isMet: marginAboveFloor >= target,
        currentValue: marginAboveFloor,
        formattedCurrent: `${marginAboveFloor}% over floor`,
        formattedTarget: `≥ +${target}%`
      };
    }
  },
  {
    id: 'OBJ-08',
    name: 'Zero Orphan Tactics',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Tactics',
    coreLearningGoal: 'Strategy-Tactic Alignment',
    goalIndex: 2,
    descriptionTemplate: 'Execute at least {target} funded tactics with exactly 0 unaligned orphan tactics.',
    rangeMin: 2,
    rangeMax: 5,
    unit: 'tactics',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const isMet = ctx.activeTacticsCount >= target && ctx.orphanTacticsCount === 0;
      return {
        isMet,
        currentValue: ctx.activeTacticsCount,
        formattedCurrent: `${ctx.activeTacticsCount} active (${ctx.orphanTacticsCount} orphans)`,
        formattedTarget: `≥ ${target} active (0 orphans)`
      };
    }
  },
  {
    id: 'OBJ-09',
    name: 'Mid-Funnel Conversion Lift',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Business',
    coreLearningGoal: 'Funnel Bottleneck Isolation',
    goalIndex: 5,
    descriptionTemplate: 'Increase Middle-of-Funnel (MOFU) conversion rate by at least +{target}%.',
    rangeMin: 12,
    rangeMax: 30,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const lift = ctx.mofuConversionLift;
      return {
        isMet: lift >= target,
        currentValue: lift,
        formattedCurrent: `+${lift}%`,
        formattedTarget: `≥ +${target}%`
      };
    }
  },
  {
    id: 'OBJ-10',
    name: 'Delegation Mastery',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    coreLearningGoal: 'Workload & Burnout Mitigation',
    goalIndex: 1,
    descriptionTemplate: 'Delegate at least {target}% of execution tasks to marketing staff rather than solo founder hours.',
    rangeMin: 50,
    rangeMax: 80,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const pct = ctx.totalAssignedTasksCount > 0
        ? Math.round((ctx.delegatedTasksCount / ctx.totalAssignedTasksCount) * 100)
        : 0;
      return {
        isMet: pct >= target,
        currentValue: pct,
        formattedCurrent: `${pct}% delegated`,
        formattedTarget: `≥ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-11',
    name: 'Target Market Penetration',
    tabLabel: 'Tab 1: Market & Avatar',
    targetTab: 'Target Market',
    coreLearningGoal: 'Persona Alignment & Positioning',
    goalIndex: 2,
    descriptionTemplate: 'Reach target avatar brand awareness threshold of at least {target}%.',
    rangeMin: 25,
    rangeMax: 50,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const pct = Math.round(ctx.targetAvatarAwareness * 100);
      return {
        isMet: pct >= target,
        currentValue: pct,
        formattedCurrent: `${pct}% awareness`,
        formattedTarget: `≥ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-12',
    name: 'Multi-Channel Campaign Spread',
    tabLabel: 'Tab 3: Campaigns',
    targetTab: 'Campaign',
    coreLearningGoal: 'Full-Funnel Portfolio Pacing',
    goalIndex: 6,
    descriptionTemplate: 'Run active marketing campaigns or tactics across at least {target} distinct channels simultaneously.',
    rangeMin: 2,
    rangeMax: 4,
    unit: 'channels',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const channels = ctx.activeCampaignChannelsCount;
      return {
        isMet: channels >= target,
        currentValue: channels,
        formattedCurrent: `${channels} channels active`,
        formattedTarget: `≥ ${target} channels`
      };
    }
  },
  {
    id: 'OBJ-13',
    name: 'LTV:CAC Ratio Threshold',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    coreLearningGoal: 'Unit Economic Alignment',
    goalIndex: 4,
    descriptionTemplate: 'Achieve a calibrated blended LTV:CAC ratio of at least {target}x.',
    rangeMin: 30,
    rangeMax: 55, // 3.0x to 5.5x (scaled by 10)
    unit: 'x',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const targetRatio = target / 10;
      const isMet = ctx.ltvCacRatio >= targetRatio;
      return {
        isMet,
        currentValue: ctx.ltvCacRatio,
        formattedCurrent: `${ctx.ltvCacRatio.toFixed(1)}x`,
        formattedTarget: `≥ ${targetRatio.toFixed(1)}x`
      };
    }
  },
  {
    id: 'OBJ-14',
    name: 'Ad Fatigue Mitigation',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Target Market',
    coreLearningGoal: 'Ad Fatigue & Trust Recovery',
    goalIndex: 8,
    descriptionTemplate: 'Cycle channels to keep average audience ad fatigue strictly below {target}%.',
    rangeMin: 15,
    rangeMax: 35,
    unit: '%',
    comparison: 'LTE',
    evaluate: (ctx, target) => {
      const fatiguePct = Math.round(ctx.averageAdFatigue * 100);
      return {
        isMet: fatiguePct <= target,
        currentValue: fatiguePct,
        formattedCurrent: `${fatiguePct}% fatigue`,
        formattedTarget: `≤ ${target}%`
      };
    }
  },
  {
    id: 'OBJ-15',
    name: 'Workflow Automation Count',
    tabLabel: 'Tab 7: Tools & Review',
    targetTab: 'Business',
    coreLearningGoal: 'Automation Optimization',
    goalIndex: 1,
    descriptionTemplate: 'Automate at least {target} operational marketing or retention workflows.',
    rangeMin: 3,
    rangeMax: 7,
    unit: 'workflows',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const count = ctx.activeWorkflowsCount;
      return {
        isMet: count >= target,
        currentValue: count,
        formattedCurrent: `${count} workflows`,
        formattedTarget: `≥ ${target} workflows`
      };
    }
  },
  {
    id: 'OBJ-16',
    name: 'Anchor Tier Price Contrast',
    tabLabel: 'Tab 2: Strategy & Offer',
    targetTab: 'Offers',
    coreLearningGoal: 'Psychological Pricing Application',
    goalIndex: 1,
    descriptionTemplate: 'Offer an anchor or premium tier at least {target}% higher than standard core tier.',
    rangeMin: 50,
    rangeMax: 150, // +50% to +150% (1.5x to 2.5x)
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const isMet = ctx.hasAnchorPriceTier;
      return {
        isMet,
        currentValue: isMet ? target + 10 : 0,
        formattedCurrent: isMet ? `Anchor Tier Active` : `No Anchor Tier`,
        formattedTarget: `+${target}% Tier Configured`
      };
    }
  },
  {
    id: 'OBJ-17',
    name: 'Budget Pacing Precision',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    coreLearningGoal: 'Full-Funnel Budget Pacing',
    goalIndex: 1,
    descriptionTemplate: 'Keep monthly budget spend variance strictly within ±{target}% of target pacing.',
    rangeMin: 2,
    rangeMax: 8,
    unit: '%',
    comparison: 'LTE',
    evaluate: (ctx, target) => {
      const variancePct = ctx.currentBudgetCeiling > 0
        ? Math.abs(Math.round(((ctx.currentSpend - ctx.currentBudgetCeiling) / ctx.currentBudgetCeiling) * 100))
        : 0;
      return {
        isMet: variancePct <= target,
        currentValue: variancePct,
        formattedCurrent: `±${variancePct}% variance`,
        formattedTarget: `≤ ±${target}% variance`
      };
    }
  },
  {
    id: 'OBJ-18',
    name: 'Team Fatigue Safety Margin',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Review',
    coreLearningGoal: 'Workload & Burnout Mitigation',
    goalIndex: 1,
    descriptionTemplate: 'Maintain overall team stress and burnout index strictly below {target}%.',
    rangeMin: 15,
    rangeMax: 30,
    unit: '%',
    comparison: 'LTE',
    evaluate: (ctx, target) => {
      const stress = ctx.teamStress;
      return {
        isMet: stress <= target,
        currentValue: stress,
        formattedCurrent: `${stress}% stress`,
        formattedTarget: `≤ ${target}% stress`
      };
    }
  },
  {
    id: 'OBJ-19',
    name: 'Sales Capacity Utilization',
    tabLabel: 'Tab 4: Tactics (Pipeline)',
    targetTab: 'Campaign',
    coreLearningGoal: 'Sales Capacity Synchronization',
    goalIndex: 9,
    descriptionTemplate: 'Produce lead volume that fills at least {target}% of available sales meeting capacity.',
    rangeMin: 80,
    rangeMax: 95,
    unit: '%',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const utilPct = Math.round(ctx.salesCapacityUtilization * 100);
      return {
        isMet: utilPct >= target,
        currentValue: utilPct,
        formattedCurrent: `${utilPct}% capacity`,
        formattedTarget: `≥ ${target}% capacity`
      };
    }
  },
  {
    id: 'OBJ-20',
    name: 'Variance Root-Cause Audit',
    tabLabel: 'Tab 7: Tools & Review',
    targetTab: 'Review',
    coreLearningGoal: 'Causal Variance Decomposition',
    goalIndex: 10,
    descriptionTemplate: 'Complete end-of-turn causal variance diagnostic audit to isolate drivers of revenue movement.',
    rangeMin: 1,
    rangeMax: 3,
    unit: 'audits',
    comparison: 'GTE',
    evaluate: (ctx, target) => {
      const isMet = ctx.varianceAuditCompleted;
      return {
        isMet,
        currentValue: isMet ? target : 0,
        formattedCurrent: isMet ? `Audit Completed` : `Pending Turn Audit`,
        formattedTarget: `Diagnostic Verified`
      };
    }
  }
];

/**
 * ============================================================================
 * 5. DYNAMIC LIMITERS LIBRARY (20 Operational Constraints)
 * ============================================================================
 */
export interface LimiterTemplate {
  id: string; // e.g. 'LIM-01'
  name: string;
  tabLabel: string;
  targetTab: 'Analytics' | 'Campaign' | 'Tactics' | 'Business' | 'Offers' | 'Target Market' | 'Review';
  operationalRestriction: string;
  rangeMin: number;
  rangeMax: number;
  unit: string;
  durationRange: [number, number]; // in turns
  formatEffect: (val: number) => string;
}

export interface LimiterInstance {
  id: string;
  templateId: string;
  name: string;
  tabLabel: string;
  targetTab: 'Analytics' | 'Campaign' | 'Tactics' | 'Business' | 'Offers' | 'Target Market' | 'Review';
  operationalRestriction: string;
  activeValue: number;
  remainingTurns: number;
  formattedEffect: string;
}

export const DYNAMIC_LIMITERS_LIBRARY: LimiterTemplate[] = [
  {
    id: 'LIM-01',
    name: 'Manager Focus Cap',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    operationalRestriction: 'Player available Focus Points capped for current turn.',
    rangeMin: 8,
    rangeMax: 14,
    unit: 'MFP',
    durationRange: [1, 2],
    formatEffect: val => `Max Focus capped at ${val} MFP`
  },
  {
    id: 'LIM-02',
    name: 'Tactics Per Staff Limit',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    operationalRestriction: 'Maximum number of active tactics assigned to any single team member.',
    rangeMin: 2,
    rangeMax: 6,
    unit: 'tactics',
    durationRange: [1, 3],
    formatEffect: val => `Max ${val} tactics per staff member`
  },
  {
    id: 'LIM-03',
    name: 'Emergency Budget Slash',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    operationalRestriction: 'Sudden operational cutback reduces available cash spend.',
    rangeMin: 15,
    rangeMax: 40,
    unit: '%',
    durationRange: [1, 2],
    formatEffect: val => `Available spend reduced by ${val}%`
  },
  {
    id: 'LIM-04',
    name: 'Paid Channel Fatigue Freeze',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Campaign',
    operationalRestriction: 'Paid social channel conversion efficiency suffers from ad burnout.',
    rangeMin: 25,
    rangeMax: 50,
    unit: '%',
    durationRange: [1, 3],
    formatEffect: val => `Paid social efficiency penalized -${val}%`
  },
  {
    id: 'LIM-05',
    name: 'Tool Stack Outage',
    tabLabel: 'Tab 7: Tools & Review',
    targetTab: 'Tactics',
    operationalRestriction: 'CRM and marketing automation software integration disabled for maintenance.',
    rangeMin: 1,
    rangeMax: 3,
    unit: 'turns',
    durationRange: [1, 3],
    formatEffect: val => `Software tools offline for ${val} turn(s)`
  },
  {
    id: 'LIM-06',
    name: 'Price Ceiling Regulation',
    tabLabel: 'Tab 2: Strategy & Offer',
    targetTab: 'Offers',
    operationalRestriction: 'Market regulatory or client budget caps limit maximum offer price.',
    rangeMin: 150,
    rangeMax: 450,
    unit: '$',
    durationRange: [1, 3],
    formatEffect: val => `Maximum allowed price ceiling is $${val}`
  },
  {
    id: 'LIM-07',
    name: 'Key Staff Absence',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    operationalRestriction: 'Staff sick leave or turnover reduces overall available labor hours.',
    rangeMin: 20,
    rangeMax: 40,
    unit: '%',
    durationRange: [1, 2],
    formatEffect: val => `Labor capacity reduced by ${val}%`
  },
  {
    id: 'LIM-08',
    name: 'Channel Budget Ceiling',
    tabLabel: 'Tab 3: Campaigns',
    targetTab: 'Campaign',
    operationalRestriction: 'Maximum percentage of total budget allowed on any single marketing channel.',
    rangeMin: 25,
    rangeMax: 45,
    unit: '%',
    durationRange: [1, 3],
    formatEffect: val => `Max channel spend capped at ${val}% of budget`
  },
  {
    id: 'LIM-09',
    name: 'COGS Inflation Shock',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Offers',
    operationalRestriction: 'Direct delivery and fulfillment costs increase sharply.',
    rangeMin: 15,
    rangeMax: 35,
    unit: '%',
    durationRange: [1, 3],
    formatEffect: val => `Direct delivery COGS inflated +${val}%`
  },
  {
    id: 'LIM-10',
    name: 'Evergreen Channel Lag',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Tactics',
    operationalRestriction: 'SEO and organic content assets require extra time to build momentum.',
    rangeMin: 1,
    rangeMax: 2,
    unit: 'months',
    durationRange: [2, 3],
    formatEffect: val => `SEO & Content pipeline delayed +${val} turn(s)`
  },
  {
    id: 'LIM-11',
    name: 'Avatar Skepticism Spike',
    tabLabel: 'Tab 1: Market & Avatar',
    targetTab: 'Target Market',
    operationalRestriction: 'Target buyer persona brand trust baseline drops due to market noise.',
    rangeMin: 20,
    rangeMax: 50,
    unit: '%',
    durationRange: [1, 2],
    formatEffect: val => `Avatar baseline brand trust dropped -${val}%`
  },
  {
    id: 'LIM-12',
    name: 'Reallocation Task Tax',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    operationalRestriction: 'Shifting a Focus Point from one task to another incurs an admin penalty.',
    rangeMin: 1,
    rangeMax: 3,
    unit: 'MFP',
    durationRange: [1, 2],
    formatEffect: val => `+${val} MFP administrative penalty per task shift`
  },
  {
    id: 'LIM-13',
    name: 'Sales Rep Capacity Crunch',
    tabLabel: 'Tab 4: Tactics (Pipeline)',
    targetTab: 'Campaign',
    operationalRestriction: 'Sales team availability drops due to administrative tasks.',
    rangeMin: 25,
    rangeMax: 50,
    unit: '%',
    durationRange: [1, 3],
    formatEffect: val => `Sales rep call hours reduced by -${val}%`
  },
  {
    id: 'LIM-14',
    name: 'Mandatory Channel Mix',
    tabLabel: 'Tab 3: Campaigns',
    targetTab: 'Campaign',
    operationalRestriction: 'Executive mandate forces spend in an unproven secondary channel.',
    rangeMin: 15,
    rangeMax: 30,
    unit: '%',
    durationRange: [1, 2],
    formatEffect: val => `Mandatory ${val}% budget allocated to secondary channel`
  },
  {
    id: 'LIM-15',
    name: 'Tool Stack Maintenance Fee',
    tabLabel: 'Tab 7: Tools & Review',
    targetTab: 'Review',
    operationalRestriction: 'Unexpected software licensing audit increases monthly fixed overhead.',
    rangeMin: 500,
    rangeMax: 2500,
    unit: '$',
    durationRange: [1, 3],
    formatEffect: val => `+$${val}/mo fixed tool upkeep charge`
  },
  {
    id: 'LIM-16',
    name: 'Ad Spend Floor Penalty',
    tabLabel: 'Tab 4: Tactics',
    targetTab: 'Campaign',
    operationalRestriction: 'Paid channels require a minimum spend threshold to activate algorithm optimization.',
    rangeMin: 1000,
    rangeMax: 3500,
    unit: '$',
    durationRange: [1, 2],
    formatEffect: val => `Minimum $${val} spend floor required on active paid channel`
  },
  {
    id: 'LIM-17',
    name: 'Promotional Discount Freeze',
    tabLabel: 'Tab 2: Strategy & Offer',
    targetTab: 'Offers',
    operationalRestriction: 'Price cuts, loss leaders, and discount promotions banned by leadership.',
    rangeMin: 1,
    rangeMax: 3,
    unit: 'turns',
    durationRange: [1, 3],
    formatEffect: val => `Promotional discounting banned for ${val} turn(s)`
  },
  {
    id: 'LIM-18',
    name: 'ROAS Floor Mandate',
    tabLabel: 'Tab 6: Analytics & P&L',
    targetTab: 'Analytics',
    operationalRestriction: 'Any active campaign falling below target ROAS is automatically penalized.',
    rangeMin: 18,
    rangeMax: 32, // 1.8x to 3.2x (scaled by 10)
    unit: 'x',
    durationRange: [1, 3],
    formatEffect: val => `Minimum required ROAS is ${(val / 10).toFixed(1)}x`
  },
  {
    id: 'LIM-19',
    name: 'Overtime Fatigue Multiplier',
    tabLabel: 'Tab 5: Team & Focus',
    targetTab: 'Tactics',
    operationalRestriction: 'Assigning staff past 80% capacity accelerates burnout accumulation.',
    rangeMin: 15,
    rangeMax: 25, // 1.5x to 2.5x (scaled by 10)
    unit: 'x',
    durationRange: [1, 2],
    formatEffect: val => `Overtime stress builds ${(val / 10).toFixed(1)}x faster`
  },
  {
    id: 'LIM-20',
    name: 'Competitor Price War',
    tabLabel: 'Tab 1: Market & Avatar',
    targetTab: 'Target Market',
    operationalRestriction: 'Primary market competitor lowers prices, increasing audience price sensitivity.',
    rangeMin: 15,
    rangeMax: 30,
    unit: '%',
    durationRange: [1, 3],
    formatEffect: val => `Competitor price slashed -${val}%; buyers are more elastic`
  }
];

/**
 * ============================================================================
 * 6. PROCEDURAL GENERATION ENGINE (generateMonthlyCurriculum)
 * ============================================================================
 */
export interface TurnCurriculumConfig {
  turn: number;
  activeObjectives: DynamicObjectiveInstance[];
  activeLimiters: LimiterInstance[];
}

export class DynamicCurriculumEngine {
  /**
   * Generates or advances the curriculum config for the given turn.
   */
  public static generateMonthlyCurriculum(
    currentMonth: number,
    userRole: RoleSpecializationId,
    selectedLearningGoalIDs: string[],
    seedState: MarketingManagerSeedState,
    prevLimiters: LimiterInstance[] = []
  ): TurnCurriculumConfig {
    // 1. Month 1: Deterministic Standard Onboarding
    if (currentMonth <= 1) {
      return {
        turn: 1,
        activeObjectives: ProgressiveOnboardingPipeline.getStandardOnboardingObjectives(seedState),
        activeLimiters: []
      };
    }

    // 2. Turns 2–N: Procedural Objective Selection (2 to 3 objectives)
    // Filter templates matching user's selected learning goal IDs if provided
    let candidatePool = DYNAMIC_OBJECTIVES_LIBRARY;
    if (selectedLearningGoalIDs && selectedLearningGoalIDs.length > 0) {
      // Map goal IDs (e.g. 'dg_g1', 'dg_g2') to goal index (1..10)
      const targetIndices = selectedLearningGoalIDs.map(id => {
        const match = id.match(/\d+$/);
        return match ? parseInt(match[0], 10) : 1;
      });
      const matching = DYNAMIC_OBJECTIVES_LIBRARY.filter(t => targetIndices.includes(t.goalIndex));
      if (matching.length >= 2) {
        candidatePool = matching;
      }
    }

    // Sample 2-3 distinct objectives
    const countToPick = randomRange(2, 3);
    const shuffled = [...candidatePool].sort(() => 0.5 - Math.random());
    const pickedTemplates = shuffled.slice(0, countToPick);

    const activeObjectives: DynamicObjectiveInstance[] = pickedTemplates.map(tmpl => {
      const calculatedTarget = randomRange(tmpl.rangeMin, tmpl.rangeMax);
      const desc = tmpl.descriptionTemplate.replace('{target}', calculatedTarget.toString());

      return {
        id: `${tmpl.id}_t${currentMonth}`,
        templateId: tmpl.id,
        title: tmpl.name,
        description: desc,
        tabLabel: tmpl.tabLabel,
        targetTab: tmpl.targetTab,
        coreLearningGoal: tmpl.coreLearningGoal,
        calculatedTarget,
        unit: tmpl.unit,
        comparison: tmpl.comparison,
        currentValue: 0,
        formattedCurrent: 'In Progress',
        formattedTarget: `${tmpl.comparison === 'LTE' ? '≤' : '≥'} ${calculatedTarget}${tmpl.unit}`,
        isCompleted: false
      };
    });

    // 3. Limitation & Constraint Engine (60% probability from Month 2 onwards)
    // Decrement remaining turns of previous limiters
    const survivingLimiters: LimiterInstance[] = prevLimiters
      .map(lim => ({ ...lim, remainingTurns: lim.remainingTurns - 1 }))
      .filter(lim => lim.remainingTurns > 0);

    // If no limiter is currently active, roll a 60% probability check
    if (survivingLimiters.length === 0 && Math.random() <= 0.60) {
      const randomLimiterTemplate = DYNAMIC_LIMITERS_LIBRARY[Math.floor(Math.random() * DYNAMIC_LIMITERS_LIBRARY.length)];
      const activeValue = randomRange(randomLimiterTemplate.rangeMin, randomLimiterTemplate.rangeMax);
      const duration = randomRange(randomLimiterTemplate.durationRange[0], randomLimiterTemplate.durationRange[1]);

      survivingLimiters.push({
        id: `${randomLimiterTemplate.id}_t${currentMonth}`,
        templateId: randomLimiterTemplate.id,
        name: randomLimiterTemplate.name,
        tabLabel: randomLimiterTemplate.tabLabel,
        targetTab: randomLimiterTemplate.targetTab,
        operationalRestriction: randomLimiterTemplate.operationalRestriction,
        activeValue,
        remainingTurns: duration,
        formattedEffect: randomLimiterTemplate.formatEffect(activeValue)
      });
    }

    return {
      turn: currentMonth,
      activeObjectives,
      activeLimiters: survivingLimiters
    };
  }

  /**
   * Evaluates all active objectives against current live platform context.
   */
  public static evaluateObjectives(
    objectives: DynamicObjectiveInstance[],
    ctx: EvaluationContext
  ): DynamicObjectiveInstance[] {
    return objectives.map(obj => {
      // 1. Check Onboarding Objectives
      if (obj.templateId === 'ONBOARD-01') {
        const isMet = ctx.varianceAuditCompleted || ctx.turn >= 1; // Inspecting campaigns/analytics
        return {
          ...obj,
          currentValue: isMet ? 1 : 0,
          formattedCurrent: isMet ? 'Audit Completed' : 'Pending Review',
          isCompleted: isMet
        };
      }
      if (obj.templateId === 'ONBOARD-02') {
        const isMet = ctx.cohesionScore >= 0.99 && ctx.orphanTacticsCount === 0;
        return {
          ...obj,
          currentValue: Math.round(ctx.cohesionScore * 100),
          formattedCurrent: `${Math.round(ctx.cohesionScore * 100)}% Cohesion (${ctx.orphanTacticsCount} orphans)`,
          isCompleted: isMet
        };
      }
      if (obj.templateId === 'ONBOARD-03') {
        const deployedPct = ctx.currentBudgetCeiling > 0
          ? Math.round((ctx.currentSpend / ctx.currentBudgetCeiling) * 100)
          : 0;
        const isMet = deployedPct >= 80 && ctx.teamStress <= 80;
        return {
          ...obj,
          currentValue: deployedPct,
          formattedCurrent: `${deployedPct}% Deployed (${ctx.teamStress}% stress)`,
          isCompleted: isMet
        };
      }

      // 2. Check Standard 20 Objectives Library
      const template = DYNAMIC_OBJECTIVES_LIBRARY.find(t => t.id === obj.templateId);
      if (!template) return obj;

      const evalResult = template.evaluate(ctx, obj.calculatedTarget);
      return {
        ...obj,
        currentValue: evalResult.currentValue,
        formattedCurrent: evalResult.formattedCurrent,
        formattedTarget: evalResult.formattedTarget,
        isCompleted: evalResult.isMet
      };
    });
  }
}

function randomRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
