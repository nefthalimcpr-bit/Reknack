import { 
  CurriculumMonthSpec, 
  EmployeePerk, 
  PotentialCandidate, 
  TeamMemberDossier 
} from '../types/teamManagementTypes';

// ==========================================
// 1. 8-MONTH PROGRESSIVE LEARNING CURRICULUM
// ==========================================
export const TEAM_MANAGEMENT_CURRICULUM: CurriculumMonthSpec[] = [
  {
    month: 1,
    title: 'Foundations & Diagnostic Audit',
    theme: 'Diagnostic Baseline',
    primaryFocus: 'Audit individual capacity ceilings, stress levels, and baseline tactic alignments.',
    pedagogicalObjective: 'Understand your core team’s operational strengths and identify immediate bottlenecks before delegating high-stakes campaigns.',
    recommendedAction: 'Inspect Elena’s capacity and conduct Turn 1 diagnostic 1-on-1 discovery.',
    kpiToWatch: 'Baseline Team Fatigue (<30%)'
  },
  {
    month: 2,
    title: 'Workload Balancing & Fatigue Caps',
    theme: 'Cognitive Load Hygiene',
    primaryFocus: 'Maintain healthy strategic vs. repetitive work ratios to prevent motivation decay.',
    pedagogicalObjective: 'Learn that repetitive/administrative tasks exceeding 70% rapidly inflate team stress and degrade deliverable quality.',
    recommendedAction: 'Rebalance tasks so no employee has >60% repetitive load.',
    kpiToWatch: 'Workload Health Ratio (>40% Strategic)'
  },
  {
    month: 3,
    title: '1-on-1 Discovery & Intrinsic Drivers',
    theme: 'Obscurity Model Unlocking',
    primaryFocus: 'Uncover hidden career ambitions, personal motivators, and burnout triggers.',
    pedagogicalObjective: 'Realize that management is interpersonal: discovering team motivations unlocks targeted perks and reduces friction.',
    recommendedAction: 'Conduct a 1-on-1 Discovery session with Elena Vance or Sofia Chen.',
    kpiToWatch: 'Discovered Insights Count'
  },
  {
    month: 4,
    title: 'Tool Leverage & Automation Enablement',
    theme: 'Leverage Multipliers',
    primaryFocus: 'Equip employees with specialized software tools matching their proficiency to save focus points.',
    pedagogicalObjective: 'Software tools eliminate repetitive toil and raise deliverable quality when paired with skilled team members.',
    recommendedAction: 'Grant AI Creative Suite access to Elena Vance to save 4 Focus Points/month.',
    kpiToWatch: 'Focus Hours Saved via Tools'
  },
  {
    month: 5,
    title: 'Location Modality & Deep Work Synergies',
    theme: 'Spatial Synergy',
    primaryFocus: 'Configure On-Site, Hybrid, and Remote schedules to optimize task types.',
    pedagogicalObjective: 'Creative and strategic tasks excel in Remote deep work; cross-functional alignment thrives in Hybrid/On-Site.',
    recommendedAction: 'Set creative specialists to Hybrid or Remote to capture +10% quality synergy.',
    kpiToWatch: 'Modality Synergy Score'
  },
  {
    month: 6,
    title: 'Cross-Functional Delegation & Skill Growth',
    theme: 'Talent Up-skilling',
    primaryFocus: 'Enroll employees in skill tracks to reduce future task effort from 5 MFP to 3 MFP.',
    pedagogicalObjective: 'Up-skilling existing staff yields higher long-term ROI than continuously hiring contract replacements.',
    recommendedAction: 'Advance Elena’s Short-Form Video mastery to achieve task effort reduction.',
    kpiToWatch: 'Skill Mastery Progress (%)'
  },
  {
    month: 7,
    title: 'Burnout Recovery & Executive Retention',
    theme: 'Burnout Intervention',
    primaryFocus: 'Use calendar interventions (Offsite Retreats, PTO, Wellness Gifts) to preserve high performers.',
    pedagogicalObjective: 'Prevent high-cost turnover and catastrophic failure by catching elevated stress before it breaches 80%.',
    recommendedAction: 'Trigger an Offsite Retreat or PTO for any employee whose stress exceeds 60%.',
    kpiToWatch: 'Peak Individual Stress (<60%)'
  },
  {
    month: 8,
    title: 'Autonomous High-Performance Squad',
    theme: 'Strategic Autonomy',
    primaryFocus: 'Orchestrate a fully equipped, well-rested team executing complex full-funnel GTM campaigns.',
    pedagogicalObjective: 'Observe how balanced workload, unlocked tools, and high morale trigger frequent breakthrough outcomes.',
    recommendedAction: 'Run multi-channel campaign with 100% staff alignment and monitor critical breakthroughs.',
    kpiToWatch: 'Critical Breakthrough Rate (Up to 15%)'
  }
];

// ==========================================
// 2. LIFESTYLE & WORKPLACE PERKS
// ==========================================
export const AVAILABLE_EMPLOYEE_PERKS: EmployeePerk[] = [
  {
    id: 'perk_ergo_station',
    name: 'Ergonomic Workstation & 4K Setup',
    category: 'EQUIPMENT',
    description: 'Custom standing desk, Herman Miller chair, and dual color-calibrated monitors.',
    monthlyCost: 120,
    stressShieldPercent: 15,
    moraleBoostPercent: 10
  },
  {
    id: 'perk_learning_stipend',
    name: 'Learning & Conference Stipend',
    category: 'LEARNING',
    description: '$1,500 annual budget for industry workshops, masterclasses, and certified courses.',
    monthlyCost: 150,
    stressShieldPercent: 10,
    moraleBoostPercent: 20
  },
  {
    id: 'perk_wellness_mental',
    name: 'Mental Wellness & Gym Membership',
    category: 'WELLNESS',
    description: 'Full subscription to fitness clubs, meditation apps, and monthly counseling credits.',
    monthlyCost: 90,
    stressShieldPercent: 25,
    moraleBoostPercent: 15
  },
  {
    id: 'perk_flex_hours',
    name: 'Flexible Core Hours & Summer Fridays',
    category: 'FLEXIBILITY',
    description: 'Autonomous schedule design around natural circadian rhythms and peak focus windows.',
    monthlyCost: 50,
    stressShieldPercent: 20,
    moraleBoostPercent: 25
  }
];

// ==========================================
// 3. CORE ACTIVE TEAM INITIAL DOSSIERS
// ==========================================
export const INITIAL_TEAM_DOSSIERS: Record<string, TeamMemberDossier> = {
  emp_elena: {
    id: 'emp_elena',
    name: 'Elena Vance',
    role: 'Growth Marketing & Campaigns Lead',
    department: 'MARKETING',
    avatarInitials: 'EV',
    avatarBg: 'from-blue-600 to-indigo-700',
    maxCapacityHours: 40,
    assignedHours: 28,
    stressLevel: 34,
    burnoutThreshold: 80,
    strategicHours: 18,
    repetitiveHours: 10,
    activeFocusTactic: 'Short-Form Video Hooks & Organic Social Loops',
    coreStats: {
      strategy: 82,
      creativity: 89,
      organization: 74,
      interpersonal: 80
    },
    modality: 'HYBRID',
    modalitySynergyBonus: '+10% Creative Velocity (Hybrid 3/2)',
    discoveredInsights: [
      {
        id: 'ins_elena_1',
        monthDiscovered: 1,
        text: 'Thrives when given autonomy over creative copy and visual storytelling angles.',
        effect: '+15% Output Quality on Short-Form Video & Copywriting',
        category: 'MOTIVATION'
      }
    ],
    undiscoveredInsights: [
      {
        id: 'ins_elena_2',
        text: 'Aspires to lead full omnichannel Go-To-Market strategy within 12 months.',
        effect: 'Unlocks +10 Strategy stat bonus when assigned to multi-channel campaigns',
        category: 'CAREER'
      },
      {
        id: 'ins_elena_3',
        text: 'Recently adopted a rescue puppy; values remote afternoon deep-work blocks.',
        effect: 'Removes all stress penalties when working Remote or Hybrid',
        category: 'ENVIRONMENT'
      }
    ],
    activeSkill: {
      id: 'skill_video_mastery',
      name: 'Omnichannel Video Storytelling & Attribution',
      description: 'Mastery of rapid viral hook testing and automated multi-format rendering.',
      currentProgress: 60,
      targetMastery: 100,
      benefitDescription: 'Reduces video tactic effort from 5 MFP to 3 MFP upon mastery.',
      focusPointReduction: 2
    },
    lifeEventNotes: [
      'Adopted a new rescue dog — Benefits from 1 extra remote day/week',
      'Training for a half-marathon on weekends'
    ],
    assignedToolIds: ['tool_ai_creative'],
    toolProficiencies: {
      tool_ai_creative: 'EXPERT',
      tool_marketing_crm: 'PROFICIENT',
      tool_programmatic_ad_ai: 'BEGINNER',
      tool_enterprise_seo: 'PROFICIENT'
    },
    assignedPerkIds: ['perk_ergo_station'],
    lastDeliverableQuality: 9.1,
    breakthroughCount: 0
  },
  emp_marcus: {
    id: 'emp_marcus',
    name: 'Marcus Sterling',
    role: 'Full-Stack Operations & Systems Lead',
    department: 'OPERATIONS',
    avatarInitials: 'MS',
    avatarBg: 'from-amber-600 to-orange-700',
    maxCapacityHours: 40,
    assignedHours: 24,
    stressLevel: 42,
    burnoutThreshold: 80,
    strategicHours: 12,
    repetitiveHours: 12,
    activeFocusTactic: 'Multi-Touch Attribution Pipelines & CRM Webhooks',
    coreStats: {
      strategy: 85,
      creativity: 62,
      organization: 94,
      interpersonal: 70
    },
    modality: 'REMOTE',
    modalitySynergyBonus: '+15% Technical Precision (Deep Work Remote)',
    discoveredInsights: [
      {
        id: 'ins_marcus_1',
        monthDiscovered: 1,
        text: 'Zero patience for manual spreadsheet updates; strongly advocates for automated pipelines.',
        effect: '+25% speed when equipped with Advanced Automation CRM',
        category: 'SKILL'
      }
    ],
    undiscoveredInsights: [
      {
        id: 'ins_marcus_2',
        text: 'Enjoys mentoring junior staff when workload is under 60% capacity.',
        effect: 'Boosts team-wide productivity by +10% when assigned as co-pilot',
        category: 'CAREER'
      }
    ],
    activeSkill: {
      id: 'skill_realtime_analytics',
      name: 'Real-Time Event Stream Processing',
      description: 'Automating high-throughput lead qualification triggers without manual delays.',
      currentProgress: 40,
      targetMastery: 100,
      benefitDescription: 'Saves 3 hours per turn on CRM and lead scoring actions.',
      focusPointReduction: 3
    },
    lifeEventNotes: [
      'Passionate about home automation and mechanical keyboards',
      'Prefers async communication over synchronous daily standups'
    ],
    assignedToolIds: ['tool_marketing_crm'],
    toolProficiencies: {
      tool_ai_creative: 'BEGINNER',
      tool_marketing_crm: 'EXPERT',
      tool_programmatic_ad_ai: 'EXPERT',
      tool_enterprise_seo: 'BEGINNER'
    },
    assignedPerkIds: ['perk_learning_stipend'],
    lastDeliverableQuality: 8.9,
    breakthroughCount: 0
  },
  emp_sofia: {
    id: 'emp_sofia',
    name: 'Sofia Chen',
    role: 'Community & Advocacy Specialist',
    department: 'COMMUNITY',
    avatarInitials: 'SC',
    avatarBg: 'from-purple-600 to-pink-700',
    maxCapacityHours: 40,
    assignedHours: 20,
    stressLevel: 26,
    burnoutThreshold: 80,
    strategicHours: 14,
    repetitiveHours: 6,
    activeFocusTactic: 'VIP Founder Roundtables & Brand Ambassador Network',
    coreStats: {
      strategy: 78,
      creativity: 84,
      organization: 76,
      interpersonal: 95
    },
    modality: 'HYBRID',
    modalitySynergyBonus: '+15% Advocacy Resonance (Hybrid Engagement)',
    discoveredInsights: [
      {
        id: 'ins_sofia_1',
        monthDiscovered: 1,
        text: 'Natural community builder; energizes the company through active dialogue with top clients.',
        effect: '+20% Brand Trust accretion during community roundtables',
        category: 'MOTIVATION'
      }
    ],
    undiscoveredInsights: [
      {
        id: 'ins_sofia_2',
        text: 'Wants to launch a flagship customer podcast with Tier-1 industry executives.',
        effect: 'Doubles reach of podcast actions when unlocked',
        category: 'CAREER'
      }
    ],
    activeSkill: {
      id: 'skill_customer_advocacy',
      name: 'Executive Community Stewardship',
      description: 'Deep relationship building with enterprise sponsors and early adopters.',
      currentProgress: 50,
      targetMastery: 100,
      benefitDescription: 'Accelerates referral loops and reduces churn by 12%.',
      focusPointReduction: 2
    },
    lifeEventNotes: [
      'Volunteers at weekend startup incubators',
      'Recently moved to a hybrid co-working hub'
    ],
    assignedToolIds: [],
    toolProficiencies: {
      tool_ai_creative: 'PROFICIENT',
      tool_marketing_crm: 'PROFICIENT',
      tool_programmatic_ad_ai: 'BEGINNER',
      tool_enterprise_seo: 'BEGINNER'
    },
    assignedPerkIds: ['perk_flex_hours'],
    lastDeliverableQuality: 9.3,
    breakthroughCount: 0
  },
  emp_david: {
    id: 'emp_david',
    name: 'David Kim',
    role: 'Talent & Culture Coordinator',
    department: 'ADMINISTRATION',
    avatarInitials: 'DK',
    avatarBg: 'from-emerald-600 to-teal-700',
    maxCapacityHours: 40,
    assignedHours: 18,
    stressLevel: 22,
    burnoutThreshold: 80,
    strategicHours: 10,
    repetitiveHours: 8,
    activeFocusTactic: 'Executive Talent Scouting & Employee Experience',
    coreStats: {
      strategy: 75,
      creativity: 70,
      organization: 90,
      interpersonal: 88
    },
    modality: 'ON_SITE',
    modalitySynergyBonus: '+10% Culture Cohesion (On-Site Alignment)',
    discoveredInsights: [
      {
        id: 'ins_david_1',
        monthDiscovered: 1,
        text: 'Keeps team morale buoyant through proactive check-ins and empathetic listening.',
        effect: 'Passive 10% stress accumulation buffer across the entire team',
        category: 'MOTIVATION'
      }
    ],
    undiscoveredInsights: [
      {
        id: 'ins_david_2',
        text: 'Extensive personal network with Tier-1 growth engineers and creative directors.',
        effect: 'Reduces permanent talent acquisition hiring costs by 30%',
        category: 'SKILL'
      }
    ],
    activeSkill: {
      id: 'skill_talent_retention',
      name: 'High-Retention Organizational Design',
      description: 'Building sustainable workload guardrails and compensation transparency.',
      currentProgress: 35,
      targetMastery: 100,
      benefitDescription: 'Prevents burnout spikes during high-intensity growth sprints.',
      focusPointReduction: 2
    },
    lifeEventNotes: [
      'Avid cyclist and wellness advocate',
      'Organizes monthly team board game tournaments'
    ],
    assignedToolIds: [],
    toolProficiencies: {
      tool_ai_creative: 'BEGINNER',
      tool_marketing_crm: 'BEGINNER',
      tool_programmatic_ad_ai: 'BEGINNER',
      tool_enterprise_seo: 'BEGINNER'
    },
    assignedPerkIds: ['perk_wellness_mental'],
    lastDeliverableQuality: 8.7,
    breakthroughCount: 0
  }
};

// ==========================================
// 4. POTENTIAL RECRUITMENT CANDIDATES
// ==========================================
export const EXPANSION_CANDIDATES: PotentialCandidate[] = [
  {
    id: 'perm_growth_eng',
    name: 'Devon Taylor',
    role: 'Lead Growth & Data Engineer',
    department: 'ENGINEERING',
    salary: 6500,
    capacityHours: 160,
    fitScore: 96,
    stats: { technical: 92, strategy: 84, organization: 90 },
    specialtyFocus: 'Attribution Pipelines, Data Warehousing & Behavioral Webhooks',
    stage: 'SCOUTED',
    bio: 'Former Staff Analytics Engineer at high-growth SaaS. Builds ironclad attribution schemas and automated cohort data lakes.'
  },
  {
    id: 'perm_creative_dir',
    name: 'Claire Monet',
    role: 'Head of Content & Creative Direction',
    department: 'CREATIVE',
    salary: 5800,
    capacityHours: 160,
    fitScore: 94,
    stats: { creativity: 95, persuasion: 88, strategy: 80 },
    specialtyFocus: 'Multi-Angle High-Conversion Video Loops & Visual Branding',
    stage: 'SCOUTED',
    bio: 'Direct-response creative director who has produced 400+ viral video hooks generating over $15M in tracked direct-to-consumer sales.'
  },
  {
    id: 'perm_enterprise_closer',
    name: 'Siddharth Rao',
    role: 'Enterprise Sales & Partnerships Director',
    department: 'SALES',
    salary: 7200,
    capacityHours: 160,
    fitScore: 91,
    stats: { persuasion: 94, strategy: 86, interpersonal: 92 },
    specialtyFocus: 'Mid-Market & Enterprise Roundtables, Custom ROI Models',
    stage: 'SCOUTED',
    bio: 'Ex-Enterprise Account Executive who scaled ARR from $1M to $10M through consultative deal architecture and boardroom closing.'
  }
];

// ==========================================
// 5. HIDDEN CRITICAL CHANCE & QUALITY ENGINE
// ==========================================
export interface CriticalChanceBreakdown {
  baseChance: number; // 0.05
  workloadBonus: number; // up to 0.03
  stressBonus: number; // up to 0.03
  toolSynergyBonus: number; // up to 0.02
  modalityBonus: number; // up to 0.02
  totalChance: number; // strictly capped at 0.15 (15%)
  qualitativeBadge: 'Peak Potential' | 'High Synergy' | 'Steady Momentum' | 'Constrained';
  predictedQuality: number; // 1.0 - 10.0
  riskLevel: 'LOW_RISK' | 'MODERATE_RISK' | 'HIGH_BURNOUT_RISK';
}

export function calculateEmployeePerformanceMetrics(
  employee: TeamMemberDossier
): CriticalChanceBreakdown {
  const baseChance = 0.05; // 5% base

  // 1. Workload ratio bonus: if strategic >= 60% of total assigned hours
  const totalHours = Math.max(1, employee.assignedHours);
  const strategicRatio = employee.strategicHours / totalHours;
  const workloadBonus = strategicRatio >= 0.60 ? 0.03 : (strategicRatio >= 0.45 ? 0.015 : 0.0);

  // 2. Stress bonus: if stress <= 35%
  const stressBonus = employee.stressLevel <= 35 ? 0.03 : (employee.stressLevel <= 50 ? 0.01 : 0.0);

  // 3. Tool synergy: at least 1 tool assigned with PROFICIENT or EXPERT
  let toolSynergyBonus = 0;
  for (const toolId of employee.assignedToolIds) {
    const prof = employee.toolProficiencies[toolId];
    if (prof === 'EXPERT') {
      toolSynergyBonus = 0.02;
      break;
    } else if (prof === 'PROFICIENT') {
      toolSynergyBonus = Math.max(toolSynergyBonus, 0.01);
    }
  }

  // 4. Modality synergy bonus
  let modalityBonus = 0;
  if (employee.modality === 'REMOTE' && employee.department === 'OPERATIONS') {
    modalityBonus = 0.02;
  } else if (employee.modality === 'HYBRID' && employee.department === 'MARKETING') {
    modalityBonus = 0.02;
  } else if (employee.modality === 'HYBRID' && employee.department === 'COMMUNITY') {
    modalityBonus = 0.02;
  } else if (employee.modality === 'ON_SITE' && employee.department === 'ADMINISTRATION') {
    modalityBonus = 0.02;
  } else {
    modalityBonus = 0.01;
  }

  // Total critical chance strictly capped at 15% (0.15)
  const rawSum = baseChance + workloadBonus + stressBonus + toolSynergyBonus + modalityBonus;
  const totalChance = Math.min(0.15, Math.max(0.05, Number(rawSum.toFixed(3))));

  // Qualitative badge (Hiding raw dice math from user)
  let qualitativeBadge: CriticalChanceBreakdown['qualitativeBadge'] = 'Steady Momentum';
  if (totalChance >= 0.13) {
    qualitativeBadge = 'Peak Potential';
  } else if (totalChance >= 0.10) {
    qualitativeBadge = 'High Synergy';
  } else if (employee.stressLevel >= 70 || (employee.repetitiveHours / totalHours) > 0.70) {
    qualitativeBadge = 'Constrained';
  }

  // Quality Predictor (1.0 to 10.0)
  const avgStat = (
    employee.coreStats.strategy + 
    employee.coreStats.creativity + 
    employee.coreStats.organization + 
    employee.coreStats.interpersonal
  ) / 4; // roughly 70 - 90
  
  let baseQuality = (avgStat / 10); // roughly 7.0 - 9.0
  if (toolSynergyBonus > 0) baseQuality += 0.4;
  if (workloadBonus > 0) baseQuality += 0.3;
  if (modalityBonus > 0) baseQuality += 0.2;

  // Repetitive penalty if repetitive hours > 70%
  const repetitiveRatio = employee.repetitiveHours / totalHours;
  if (repetitiveRatio > 0.70) {
    baseQuality -= 1.2;
  }

  // Stress penalty
  if (employee.stressLevel > 75) {
    baseQuality -= 1.8;
  } else if (employee.stressLevel > 55) {
    baseQuality -= 0.7;
  }

  const predictedQuality = Math.min(9.9, Math.max(4.5, Number(baseQuality.toFixed(1))));

  let riskLevel: CriticalChanceBreakdown['riskLevel'] = 'LOW_RISK';
  if (employee.stressLevel >= 75 || repetitiveRatio > 0.70) {
    riskLevel = 'HIGH_BURNOUT_RISK';
  } else if (employee.stressLevel >= 55) {
    riskLevel = 'MODERATE_RISK';
  }

  return {
    baseChance,
    workloadBonus,
    stressBonus,
    toolSynergyBonus,
    modalityBonus,
    totalChance,
    qualitativeBadge,
    predictedQuality,
    riskLevel
  };
}
