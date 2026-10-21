export interface MonthObjective {
  id: string;
  title: string;
  description: string;
  category: 'OFFER' | 'TARGET' | 'TOOL' | 'FOCUS' | 'TEAM' | 'CAMPAIGN';
  reward: {
    type: string;
    label: string;
    description: string;
    icon: string;
  };
}

export interface MonthlyGoalConfig {
  month: number;
  mainGoal: {
    title: string;
    description: string;
    targetRevenue: number;
    targetStressMax: number;
    rewards: {
      type: string;
      label: string;
      description: string;
      icon: string;
    }[];
  };
  objectives: MonthObjective[];
}

export interface MonthLimitation {
  id: string;
  title: string;
  category: 'BUDGET' | 'PAID_ADS' | 'TEAM' | 'TOOLS' | 'MARKET' | 'LEGAL';
  severity: 'MODERATE' | 'HIGH' | 'REGULATORY';
  shortDesc: string;
  detailedImpact: string;
  mitigationTip: string;
}

export const MONTHLY_GOALS: Record<number, MonthlyGoalConfig> = {
  1: {
    month: 1,
    mainGoal: {
      title: 'Initial Market Resonance & Positive Cashflow',
      description: 'Achieve at least $7,500 Gross Revenue and keep team stress index below 50% in the end-of-month simulation.',
      targetRevenue: 7500,
      targetStressMax: 50,
      rewards: [
        {
          type: 'budget',
          label: '+$1,500 Discretionary Budget',
          description: 'Bonus seed capital added to your runway for the following month.',
          icon: 'DollarSign'
        },
        {
          type: 'stress_relief',
          label: '-20% Team Stress Relief',
          description: 'Recharges founder and marketing team morale and stamina.',
          icon: 'Heart'
        },
        {
          type: 'stat_points',
          label: '+2 Stat Allocation Points',
          description: 'Permanently boost Strategy, Creativity, or Persuasion to improve tactic outcomes.',
          icon: 'Activity'
        },
        {
          type: 'major_perk',
          label: 'Major Perk: Growth Flywheel Blueprint',
          description: 'Can be equipped in your 3 Team Perk slots to set up marketing operations with lower friction.',
          icon: 'Sparkles'
        }
      ]
    },
    objectives: [
      {
        id: 'obj_delegate_elena',
        title: 'Delegate Elena Vance to a Tactic',
        description: 'Assign Elena Vance to a marketing tactic in the Tactics tab to unlock her +25% specialization bonus.',
        category: 'TEAM',
        reward: {
          type: 'basic_perk',
          label: 'Team Velocity Bonus',
          description: 'Enables staff to execute tactics with less fatigue and higher velocity.',
          icon: 'Users'
        }
      },
      {
        id: 'obj_tool_or_focus',
        title: 'Equip an Automation Tool or Commit 15+ Focus',
        description: 'Equip any tool in Tools or allocate at least 15 Manager Focus Points to active tactics.',
        category: 'TOOL',
        reward: {
          type: 'tool_discount',
          label: 'Operational Discount',
          description: 'Tool overhead and focus friction reduced by 25% this round.',
          icon: 'Wrench'
        }
      },
      {
        id: 'obj_prioritize_analytics',
        title: 'Prioritize an Opportunity in Analytics',
        description: 'Open the Analytics tab and click "Prioritize" on an identified opportunity to focus your growth strategy.',
        category: 'CAMPAIGN',
        reward: {
          type: 'market_insight',
          label: 'Strategic Clarity Perk',
          description: 'Highlights high-converting channel synergies and pins active KPIs to your Context dashboard.',
          icon: 'Target'
        }
      },
      {
        id: 'obj_foundations_discovery_audit',
        title: 'Foundations & Diagnostic 1-on-1 Audit',
        description: 'Inspect Elena Vance or Sofia Chen in your Core Team table and discover their diagnostic capacity or 1-on-1 insight.',
        category: 'TEAM',
        reward: {
          type: 'diagnostic_clarity',
          label: 'Diagnostic Clarity Bonus',
          description: 'Uncovers individual capacity ceilings and unlocks +15% tactic execution synergy.',
          icon: 'Users'
        }
      },
      {
        id: 'obj_baseline_fatigue_hygiene',
        title: 'Foundational Baseline Team Fatigue (<35%)',
        description: 'Keep baseline team fatigue index below 35% through balanced strategic workload allocation.',
        category: 'TEAM',
        reward: {
          type: 'stress_shield',
          label: 'Cognitive Load Shield',
          description: 'Prevents deliverable quality degradation and protects core team morale.',
          icon: 'Heart'
        }
      }
    ]
  },
  2: {
    month: 2,
    mainGoal: {
      title: 'Customer Acquisition Scaling & Retention',
      description: 'Scale Gross Revenue past $10,000 while maintaining a conversion rate above 3.5% in the simulation.',
      targetRevenue: 10000,
      targetStressMax: 55,
      rewards: [
        {
          type: 'budget',
          label: '+$2,200 Growth Capital',
          description: 'Expanded budget for scaling paid ad channels and sprint contractors.',
          icon: 'DollarSign'
        },
        {
          type: 'stress_relief',
          label: '-25% Burnout Recovery',
          description: 'Restores manager stamina and resets wellness cooldowns.',
          icon: 'Heart'
        },
        {
          type: 'stat_points',
          label: '+3 Stat Allocation Points',
          description: 'Reassign to Founder technical or persuasion trees.',
          icon: 'Activity'
        },
        {
          type: 'major_perk',
          label: 'Major Perk: Inbound Magnet Engine',
          description: 'Automates baseline lead capture and reduces initial setup friction.',
          icon: 'Sparkles'
        }
      ]
    },
    objectives: [
      {
        id: 'obj_resolve_opportunity',
        title: 'Resolve an Identified Opportunity',
        description: 'Align tactics with your active campaign to minimize an identified channel bottleneck.',
        category: 'TARGET',
        reward: {
          type: 'freelancer_discount',
          label: 'Contractor Cost Reduction',
          description: 'Hourly fee for on-demand freelancers discounted by 20% this round.',
          icon: 'Users'
        }
      },
      {
        id: 'obj_campaign_adjustment',
        title: 'Align Campaign Channel & Tactics',
        description: 'Allocate at least 30 Focus Points directly matching your active campaign channel.',
        category: 'FOCUS',
        reward: {
          type: 'tactic_efficiency',
          label: 'Effortless Execution',
          description: 'Delegated team members execute tactics with 15% less focus effort.',
          icon: 'Zap'
        }
      },
      {
        id: 'obj_recurrent_stress',
        title: 'Maintain Team Stress Index Below 50%',
        description: 'Recurrent Objective: Keep team burnout below 50% through wellness and balanced delegation.',
        category: 'TEAM',
        reward: {
          type: 'stress_relief',
          label: 'Stamina Reserve Bonus',
          description: 'Grants +10 available focus hours to the founder next round.',
          icon: 'Heart'
        }
      },
      {
        id: 'obj_workload_hygiene_balancing',
        title: 'Workload Hygiene & Cognitive Balance',
        description: 'Ensure core team members maintain at least 35% strategic task focus without exceeding fatigue thresholds.',
        category: 'TEAM',
        reward: {
          type: 'workload_hygiene',
          label: 'Cognitive Efficiency Bonus',
          description: 'Prevents motivation decay and maintains high deliverable quality.',
          icon: 'BatteryCharging'
        }
      }
    ]
  },
  3: {
    month: 3,
    mainGoal: {
      title: 'Full Engine Optimization & LTV Compounding',
      description: 'Achieve $15,000+ Gross Revenue with healthy MQL velocity and low ad fatigue across active avatars.',
      targetRevenue: 15000,
      targetStressMax: 60,
      rewards: [
        {
          type: 'budget',
          label: '+$3,500 Series A / Profit Runway',
          description: 'Substantial expansion budget for enterprise operations.',
          icon: 'DollarSign'
        },
        {
          type: 'major_perk',
          label: 'Major Perk: Market Authority Engine',
          description: 'Multiplies organic brand awareness across all revealed buyer personas.',
          icon: 'Sparkles'
        }
      ]
    },
    objectives: [
      {
        id: 'obj_counter_keywords',
        title: 'Equip Counter-Keyword Bonuses in Offer',
        description: 'Add opposing counter-keywords (e.g., UX Friendly, Setup in Seconds) in your Value Proposition bonuses.',
        category: 'OFFER',
        reward: {
          type: 'offer_addon',
          label: 'Friction Elimination Bonus',
          description: 'Counter-matched bonuses lower buyer time delay by 25%.',
          icon: 'Package'
        }
      },
      {
        id: 'obj_multi_tactic_velocity',
        title: 'Achieve 100+ Total Simulated MQLs',
        description: 'Deploy high-velocity marketing and sales tactics to exceed 100 generated MQLs.',
        category: 'FOCUS',
        reward: {
          type: 'campaign_boost',
          label: 'Viral Coefficient Boost',
          description: '+20% cross-avatar word-of-mouth referral cascade.',
          icon: 'Flame'
        }
      },
      {
        id: 'obj_recurrent_growth',
        title: 'Maintain Positive Cash Flow & Runway',
        description: 'Recurrent Objective: End the month with positive revenue exceeding all tool, team, and promo costs.',
        category: 'CAMPAIGN',
        reward: {
          type: 'budget',
          label: 'Founder Dividend',
          description: '+$1,000 discretionary cash added to your runway.',
          icon: 'DollarSign'
        }
      },
      {
        id: 'obj_intrinsic_discovery_unlock',
        title: '1-on-1 Discovery & Intrinsic Drivers',
        description: 'Conduct a 1-on-1 discovery interview to unlock hidden career drivers and intrinsic motivators.',
        category: 'TEAM',
        reward: {
          type: 'intrinsic_synergy',
          label: 'Intrinsic Alignment Perk',
          description: 'Reduces operational friction and elevates individual output quality.',
          icon: 'Users'
        }
      }
    ]
  },
  4: {
    month: 4,
    mainGoal: {
      title: 'Autonomous Marketing Flywheel & Omnichannel Scaling',
      description: 'Scale Gross Revenue past $25,000 with autonomous workflow triggers, team delegation, and an LTV:CAC ratio above 3.5x.',
      targetRevenue: 25000,
      targetStressMax: 65,
      rewards: [
        {
          type: 'budget',
          label: '+$5,000 Scaling Capital',
          description: 'Large growth budget allocation to expand autonomous team ops.',
          icon: 'DollarSign'
        },
        {
          type: 'major_perk',
          label: 'Major Perk: Autonomous Scale Engine',
          description: 'Multiplies team execution velocity by 1.35x and cuts focus friction across all 9 framework blocks.',
          icon: 'Sparkles'
        },
        {
          type: 'stat_points',
          label: '+4 Stat Allocation Points',
          description: 'Permanently boost founder leadership, technical integration, and growth strategy stats.',
          icon: 'Activity'
        }
      ]
    },
    objectives: [
      {
        id: 'obj_automation_flywheel',
        title: 'Activate 2+ Marketing Automation Workflows',
        description: 'Deploy automated lead enrichment, dynamic retargeting, or win-back loops in Phase 4 (Scale).',
        category: 'TOOL',
        reward: {
          type: 'workflow_efficiency',
          label: 'Frictionless Automations Perk',
          description: 'Autonomous workflows run with 30% lower monthly upkeep costs.',
          icon: 'Zap'
        }
      },
      {
        id: 'obj_team_delegation_scale',
        title: 'Reclaim 30+ Focus Hours via Delegation',
        description: 'Assign specialized team leads (Elena, Growth Eng, CSM) to Cards across the 9-block framework.',
        category: 'TEAM',
        reward: {
          type: 'focus_reserve',
          label: 'Founder Autonomy Bonus',
          description: '+25 discretionary focus hours added to founder monthly stamina.',
          icon: 'Users'
        }
      },
      {
        id: 'obj_ltv_cac_mastery',
        title: 'Achieve Healthy LTV:CAC Ratio (≥ 3.5x)',
        description: 'Balance back-end ascension and referral virality to exceed 3.5x lifetime customer value over acquisition cost.',
        category: 'OFFER',
        reward: {
          type: 'profit_expansion',
          label: 'Unit Economics Mastery',
          description: '+15% gross profit margin bonus on all core product transactions.',
          icon: 'TrendingUp'
        }
      }
    ]
  }
};

export const MONTH_TWO_LIMITATIONS: MonthLimitation[] = [
  {
    id: 'lim_budget_cut',
    title: 'Discretionary Budget Cut',
    category: 'BUDGET',
    severity: 'MODERATE',
    shortDesc: 'Operating runway audit cuts discretionary capital by 15% this round.',
    detailedImpact: 'Forces leaner resource allocation, requiring founders to rely on zero-cost tactics or high-ROI organic loops.',
    mitigationTip: 'Prioritize Zero-Cost Manager Focus tactics over heavy paid subscriptions.'
  },
  {
    id: 'lim_paid_ads',
    title: 'Paid Ad Assignment Cap',
    category: 'PAID_ADS',
    severity: 'HIGH',
    shortDesc: 'Ad platform tracking updates cap maximum paid channel budget allocation.',
    detailedImpact: 'Ad platforms enforce privacy thresholds, limiting scaling velocity on cold social advertising.',
    mitigationTip: 'Shift budget into Content Engine, UGC Creator outreach, or Community referral funnels.'
  },
  {
    id: 'lim_team_fatigue',
    title: 'Team Performance & Focus Drop',
    category: 'TEAM',
    severity: 'MODERATE',
    shortDesc: 'Post-launch fatigue temporarily reduces team available focus by 20 hours.',
    detailedImpact: 'Core team members produce fewer output hours before entering high stress territory.',
    mitigationTip: 'Delegate selectively to Elena Vance or utilize on-demand sprint freelancers.'
  },
  {
    id: 'lim_tool_outage',
    title: 'Software Tool Malfunction / API Outage',
    category: 'TOOLS',
    severity: 'HIGH',
    shortDesc: 'Cloud CRM & analytics API webhook downtime requires manual lead routing.',
    detailedImpact: 'Automation tools provide 30% less passive efficiency until server patches deploy.',
    mitigationTip: 'Lean into high-touch personal outreach and founder persuasion tactics.'
  },
  {
    id: 'lim_market_shift',
    title: 'Target Market Shift in Buying Behavior',
    category: 'MARKET',
    severity: 'MODERATE',
    shortDesc: 'Demographic macroeconomic caution lengthens buyer decision cycles.',
    detailedImpact: 'Prospects require stronger risk-reversals, trial guarantees, and clear social proof before converting.',
    mitigationTip: 'Configure irresistible risk-free guarantees and clear customer proof assets in your offer.'
  },
  {
    id: 'lim_new_regulation',
    title: 'Regulatory & Privacy Law Passed',
    category: 'LEGAL',
    severity: 'REGULATORY',
    shortDesc: 'New data privacy regulations restrict cold outreach and unverified email capture.',
    detailedImpact: 'Cold scraping and unconsented outbound tactics face strict compliance penalties.',
    mitigationTip: 'Double down on inbound lead magnets and opted-in community ecosystems.'
  }
];

export function getActiveMonthlyLimitation(month: number): MonthLimitation {
  const index = Math.max(0, (month - 1)) % MONTH_TWO_LIMITATIONS.length;
  return MONTH_TWO_LIMITATIONS[index];
}

export interface PerkSlot {
  id: string;
  name: string;
  type: 'MAJOR' | 'BASIC';
  isEquipped: boolean;
  perkName?: string;
  perkDesc?: string;
  iconName?: string;
}

export const INITIAL_PERK_SLOTS: PerkSlot[] = [
  {
    id: 'slot_1',
    name: 'Slot 1: Major Perk',
    type: 'MAJOR',
    isEquipped: true,
    perkName: 'Growth Flywheel Blueprint',
    perkDesc: 'Sets up core marketing channels with 20% lower initial setup friction and higher organic retention.',
    iconName: 'Sparkles'
  },
  {
    id: 'slot_2',
    name: 'Slot 2: Basic Perk',
    type: 'BASIC',
    isEquipped: true,
    perkName: 'Agile Sprint Stride',
    perkDesc: 'Allows Elena Vance and delegated marketers to execute campaign tactics with reduced fatigue.',
    iconName: 'Zap'
  },
  {
    id: 'slot_3',
    name: 'Slot 3: Basic Perk',
    type: 'BASIC',
    isEquipped: false,
    perkName: undefined,
    perkDesc: undefined,
    iconName: undefined
  }
];
