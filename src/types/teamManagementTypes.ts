export type LocationModality = 'ON_SITE' | 'HYBRID' | 'REMOTE';

export interface EmployeeInsight {
  id: string;
  monthDiscovered?: number;
  text: string;
  effect: string;
  category: 'MOTIVATION' | 'CAREER' | 'ENVIRONMENT' | 'SKILL';
}

export interface SkillTrainingPath {
  id: string;
  name: string;
  description: string;
  currentProgress: number; // 0 to 100
  targetMastery: number; // 100
  benefitDescription: string;
  focusPointReduction: number; // e.g. 2 MFP
}

export interface EmployeePerk {
  id: string;
  name: string;
  category: 'WELLNESS' | 'EQUIPMENT' | 'LEARNING' | 'FLEXIBILITY';
  description: string;
  monthlyCost: number;
  stressShieldPercent: number; // e.g. 15% reduction in monthly stress
  moraleBoostPercent: number;
}

export interface TeamMemberDossier {
  id: string;
  name: string;
  role: string;
  department: 'MARKETING' | 'OPERATIONS' | 'COMMUNITY' | 'ADMINISTRATION';
  avatarInitials: string;
  avatarBg: string;
  avatarImage?: string;
  
  // Capacity & Focus
  maxCapacityHours: number; // e.g., 40
  assignedHours: number; // Total active assigned hours (e.g., 32)
  stressLevel: number; // 0 - 100
  burnoutThreshold: number; // typically 80%
  
  // Workload Health Split
  strategicHours: number;
  repetitiveHours: number;
  activeFocusTactic: string;
  
  // Core Attributes (1-100)
  coreStats: {
    strategy: number;
    creativity: number;
    organization: number;
    interpersonal: number;
  };
  
  // Location & Schedule Modality
  modality: LocationModality;
  modalitySynergyBonus: string;
  
  // Obscurity Model: Insights
  discoveredInsights: EmployeeInsight[];
  undiscoveredInsights: EmployeeInsight[];
  
  // Learning & Development
  activeSkill: SkillTrainingPath;
  lifeEventNotes: string[];
  
  // Tool Access
  assignedToolIds: string[];
  toolProficiencies: Record<string, 'BEGINNER' | 'PROFICIENT' | 'EXPERT'>;
  
  // Perks & Benefits
  assignedPerkIds: string[];
  
  // Performance history
  lastDeliverableQuality: number; // 1 - 10
  breakthroughCount: number;
}

export interface BreakthroughEvent {
  turn: number;
  employeeId: string;
  employeeName: string;
  tacticName: string;
  message: string;
  qualityScore: number; // 10.0
  bonusMultiplier: number; // e.g. 1.35
}

export interface CurriculumMonthSpec {
  month: number;
  title: string;
  theme: string;
  primaryFocus: string;
  pedagogicalObjective: string;
  recommendedAction: string;
  kpiToWatch: string;
}

export interface PotentialCandidate {
  id: string;
  name: string;
  role: string;
  department: 'ENGINEERING' | 'CREATIVE' | 'SALES' | 'PRODUCT';
  salary: number; // monthly salary e.g. 6500
  capacityHours: number; // e.g. 160
  fitScore: number; // e.g. 94%
  stats: Record<string, number>;
  specialtyFocus: string;
  stage: 'SCOUTED' | 'SCREENED' | 'INTERVIEW' | 'OFFER' | 'HIRED';
  bio: string;
}
