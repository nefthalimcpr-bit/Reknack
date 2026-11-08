import React, { useState, useMemo, useEffect } from 'react';
import { 
  Brain, CircleDollarSign, Clock, TrendingUp, Zap, Target, Lock, Unlock, 
  Heart, AlertCircle, Briefcase, Users, UserPlus, Wrench, Activity, 
  CheckCircle2, Sparkles, Shield, Award, Flame, Sliders, Check, 
  AlertTriangle, ArrowRight, Package, Gift, ChevronRight, Layers, Plus,
  Trash2, Edit3, ArrowLeft, X, Tag, BookOpen, ExternalLink, HelpCircle,
  Settings
} from 'lucide-react';
import { TARGET_AVATARS } from './data/frameworkData';
import { SimulationResults, GameState, CatalogItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { ACTIONS, TOOLS, SEGMENTS, TEAM_MEMBERS } from './data';
import { getFeedbackResolution } from './utils';
import { ComposedChart, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import cmoAvatarUrl from './assets/images/cmo_avatar.jpg';
import teammate1Url from './assets/images/teammate_1.jpg';
import teammate2Url from './assets/images/teammate_2.jpg';
import advertisingIconUrl from './assets/images/advertising_icon.jpg';
import { GrowthAnalyticsEngine } from './components/GrowthAnalyticsEngine';
import { OnePageMarketingFramework } from './components/OnePageMarketingFramework';
import { GrandSlamOfferCard } from './components/GrandSlamOfferCard';
import { MonthlyMetricSnapshot, ActionAuditLog } from './reviewTypes';
import { AnalyticsEngine } from './analyticsEngine';
import { ReviewDashboard } from './components/ReviewDashboard';
import { ActionAllocationDashboard } from './components/ActionAllocationDashboard';
import { PersonaDeepDiveModal } from './components/PersonaDeepDiveModal';
import { 
  ROLE_SPECIALIZATIONS, 
  RoleSpecializationId,
  LearningGoal
} from './data/learningPathsData';
import { LearningPathModal } from './components/LearningPathModal';
import { MarketingConceptBanner } from './components/MarketingConceptBanner';
import { 
  SimulationSettingsModal, 
  GoalProgressInfo 
} from './components/SimulationSettingsModal';
import { 
  UNIFIED_ACTION_CATALOG, 
  INITIAL_ALL_EMPLOYEES, 
  SYSTEM_TOOLS, 
  DEFAULT_MANAGER_PROFILE, 
  CORE_ACTIVE_TEAM, 
  FREELANCER_TEAM 
} from './data/actionCatalog';
import { 
  MONTHLY_GOALS, 
  MONTH_TWO_LIMITATIONS, 
  getActiveMonthlyLimitation,
  INITIAL_PERK_SLOTS, 
  PerkSlot, 
  MonthLimitation, 
  MonthObjective 
} from './data/goalsData';
import { BusinessAction, Employee, ManagerProfile, SystemTool, CampaignRecord, StatefulAvatarProfile } from './types/zeroBasedTypes';
import { 
  ActionExecutionEngine, 
  calculateCampaignProjections, 
  verifyGoalCompletion,
  INITIAL_STATEFUL_AVATARS,
  AvatarReactionEngine,
  processCrossAvatarNetworkEffects
} from './engines/actionExecutionEngine';
import { 
  TeamMemberDossier, 
  PotentialCandidate, 
  BreakthroughEvent 
} from './types/teamManagementTypes';
import { 
  INITIAL_TEAM_DOSSIERS, 
  EXPANSION_CANDIDATES, 
  calculateEmployeePerformanceMetrics 
} from './data/teamCurriculumData';
import { FreelancerGlanceCard } from './components/team/FreelancerGlanceCard';
import { CandidateTableList } from './components/team/CandidateTableList';
import { PermanentHiresTable } from './components/team/PermanentHiresTable';
import { EmployeeDossierModal } from './components/team/EmployeeDossierModal';
import { ResponsiveHeader } from './components/navigation/ResponsiveHeader';
import { MobileBottomNav } from './components/navigation/MobileBottomNav';
import { TabletNavDrawer } from './components/navigation/TabletNavDrawer';
import { MobileKpiDrawer } from './components/navigation/MobileKpiDrawer';

export type { CampaignRecord };

const TABS = ['Analytics', 'Business', 'Target Market', 'Offers', 'Campaign', 'Tactics', 'Team', 'Tools', 'Review'];
const MAX_HOURS = 160;

const INITIAL_CAMPAIGNS: CampaignRecord[] = [
  {
    id: 'camp_inbound_magnet',
    name: 'Remote Founder Inbound Magnet',
    channel: 'Organic SEO & Substack',
    targetSegmentId: 'millennials',
    offerId: '1',
    budget: 250,
    expectedLeads: '50 - 75 MQLs',
    expectedConversion: '+3.8% Boost',
    description: 'High-value asynchronous workflow checklist and email nurture drip targeting remote tech leads.',
    objective: 'Acquire 50 MQLs & 15 Customers via Automated Inbound Lead Magnet',
    tacticTags: ['SEO & Organic', 'Email Nurture', 'Lead Magnet'],
    status: 'ACTIVE'
  },
  {
    id: 'camp_ugc_sprint',
    name: 'Short-Form UGC Creator Sprint',
    channel: 'TikTok & IG Reels',
    targetSegmentId: 'gen_z',
    offerId: '1',
    budget: 350,
    expectedLeads: '65 - 90 MQLs',
    expectedConversion: '+4.2% Boost',
    description: 'Seed micro-influencer content and viral challenge hooks directly tailored to younger demographic resonance.',
    objective: 'Generate 80 Viral Leads & Boost Social Engagement >4%',
    tacticTags: ['Social Media Blast', 'Video Creative', 'Community Referral'],
    status: 'STANDBY'
  },
  {
    id: 'camp_enterprise_accelerator',
    name: 'Enterprise Procurement Roundtables',
    channel: 'LinkedIn Inbound & Webinars',
    targetSegmentId: 'b2b',
    offerId: '2',
    budget: 600,
    expectedLeads: '20 - 35 MQLs',
    expectedConversion: '+7.5% Boost',
    description: 'Target director-level decision makers with compliance whitepapers and private demos.',
    objective: 'Secure 5 Enterprise Demos & 2 Closed Contract Pilots',
    tacticTags: ['Direct Outreach', 'Webinars', 'High-Ticket Inbound'],
    status: 'STANDBY'
  },
  {
    id: 'camp_retention_loop',
    name: 'VIP Superfan & Referral Engine',
    channel: 'Private Community & Discord',
    targetSegmentId: 'gen_x',
    offerId: '1',
    budget: 200,
    expectedLeads: '35 - 50 MQLs',
    expectedConversion: '+5.2% Boost',
    description: 'Reward existing power-users with two-sided referral perks and exclusive early product betas.',
    objective: 'Activate 30 Client Referrals with >25% Viral Conversion Loop',
    tacticTags: ['Community Hub', 'Customer Referral', 'Zero-Cost Loop'],
    status: 'STANDBY'
  }
];

export interface BuyerPersona {
  id: string;
  label: string;
  size: string;
  priority: string;
  corePain: string;
  searchPains: string[];
  buyingTriggers: string;
}

const SEGMENT_BUYER_PERSONAS: Record<string, BuyerPersona[]> = {
  millennials: [
    {
      id: 'persona_millennials_0',
      label: 'Remote Tech Team Lead & Engineering Director',
      size: '40% of segment',
      priority: 'Primary Solo Focus',
      corePain: 'Context switching and disjointed tools dragging down sprint velocity and team morale.',
      searchPains: ['remote team sprint tracking', 'reduce dev context switching', 'engineering workflow automation', 'async standup software'],
      buyingTriggers: 'Self-serve 14-day free trial, transparent pricing, seamless Slack/GitHub integrations.'
    },
    {
      id: 'persona_millennials_1',
      label: 'Mid-Career Creative Operator & Agency PM',
      size: '34% of segment',
      priority: 'High Retention',
      corePain: 'Manual revision ping-pong and endless email approval chains eating into profit margins.',
      searchPains: ['client review cycle approval tool', 'creative revision portal', 'lower agency churn', 'automated proofing tool'],
      buyingTriggers: 'Case studies showing 48-hour delivery SLA, plug-and-play client templates.'
    },
    {
      id: 'persona_millennials_2',
      label: 'Solo Growth Consultant & Freelancer',
      size: '26% of segment',
      priority: 'Viral Advocacy',
      corePain: 'Feast-or-famine income swings, manual lead prospecting fatigue, lack of predictable retainer deals.',
      searchPains: ['b2b lead generation software', 'predictable consulting retainer offer', 'automated cold outbound playbook', 'client onboarding checklist'],
      buyingTriggers: 'Low upfront cost, performance-based guarantees, done-for-you swipe files.'
    }
  ],
  gen_z: [
    {
      id: 'persona_gen_z_0',
      label: 'UGC Content Creator & Social Streamer',
      size: '35% of demographic',
      priority: 'High Affinity',
      corePain: 'Algorithm volatility, burnout from daily content creation, low brand sponsorship payouts.',
      searchPains: ['ugc creator sponsorship rate card', 'short form video batching template', 'viral hook swipe file', 'creator monetization tool'],
      buyingTriggers: 'Instant mobile checkout, creator community access, zero-contract monthly subscription.'
    },
    {
      id: 'persona_gen_z_1',
      label: 'Mobile-First Student Founder',
      size: '42% of demographic',
      priority: 'High Velocity',
      corePain: 'Zero initial capital, lack of technical co-founder, confusion on launching first MVP.',
      searchPains: ['no code mvp builder', 'launch saas without coding', 'student founder grants', 'free tier marketing tools'],
      buyingTriggers: 'Generous freemium tier, student discount, TikTok & Discord tutorials.'
    },
    {
      id: 'persona_gen_z_2',
      label: 'Indie Web3 & Digital Native Operator',
      size: '23% of demographic',
      priority: 'Niche Tech',
      corePain: 'High gas/transaction fees, user onboarding friction, skepticism of corporate brands.',
      searchPains: ['frictionless web3 onboarding', 'decentralized community engagement', 'token gating platform', 'crypto checkout integration'],
      buyingTriggers: 'Transparent open-source ethos, developer API access, crypto wallet payments.'
    }
  ],
  gen_x: [
    {
      id: 'persona_gen_x_0',
      label: 'Operations & Engineering VP',
      size: '45% of demographic',
      priority: 'High LTV',
      corePain: 'Legacy software bloat, tech debt, ballooning cloud infrastructure and security compliance costs.',
      searchPains: ['soc2 compliance automation', 'legacy software migration strategy', 'reduce enterprise cloud spend', 'it vendor consolidation'],
      buyingTriggers: 'Proven ROI calculator, dedicated account manager, strict enterprise SLA.'
    },
    {
      id: 'persona_gen_x_1',
      label: 'Boutique Firm Managing Partner',
      size: '32% of demographic',
      priority: 'Decision Maker',
      corePain: 'Billable hour ceilings, junior associate attrition, inability to productize high-ticket services.',
      searchPains: ['productize consulting services', 'fixed fee project pricing framework', 'partner compensation model', 'client advisory retainer'],
      buyingTriggers: 'Executive peer referrals, 100% money-back satisfaction guarantee, concierge onboarding.'
    },
    {
      id: 'persona_gen_x_2',
      label: 'Senior Technical Consultant',
      size: '23% of demographic',
      priority: 'Trusted Advisor',
      corePain: 'Scope creep on deliverables, unpaid invoice chasing, lack of automated contracts.',
      searchPains: ['scope creep contract clause', 'retainer billing software', 'expert witness hourly billing', 'high ticket proposal template'],
      buyingTriggers: 'White-label reporting, enforceable contract templates, bank wire / ACH support.'
    }
  ],
  boomers: [
    {
      id: 'persona_boomers_0',
      label: 'Executive Board Advisor & Angel Investor',
      size: '52% of demographic',
      priority: 'Sponsorship',
      corePain: 'Lack of verified board-level reporting, risk exposure, difficulty tracking multi-company KPIs.',
      searchPains: ['executive board dashboard template', 'portfolio company kpi reporting', 'governance compliance checklist', 'angel syndicate management'],
      buyingTriggers: 'High-touch personal phone consultation, pristine white-paper audits, annual retainer pricing.'
    },
    {
      id: 'persona_boomers_1',
      label: 'Legacy Enterprise Transition Lead',
      size: '31% of demographic',
      priority: 'Enterprise Bridge',
      corePain: 'Employee resistance to digital change, training deficits, multi-million dollar software rollout failures.',
      searchPains: ['change management framework', 'enterprise software adoption training', 'cut it migration downtime', 'executive stakeholder buy-in'],
      buyingTriggers: 'Dedicated change management advisors, risk-reversal guarantees, phased pilot trials.'
    },
    {
      id: 'persona_boomers_2',
      label: 'Consulting Practice Head',
      size: '17% of demographic',
      priority: 'High Ticket',
      corePain: 'Declining inbound RFP invitations, difficulty competing with younger digital-native boutiques.',
      searchPains: ['modernize b2b consulting brand', 'digital thought leadership strategy', 'rfp win rate optimization', 'institutional client acquisition'],
      buyingTriggers: 'Prestige positioning, proven institutional client roster, bespoke advisory scopes.'
    }
  ],
  b2b: [
    {
      id: 'persona_b2b_0',
      label: 'B2B SaaS Founder & Chief Revenue Officer',
      size: '38% of accounts',
      priority: 'Urgent Pain',
      corePain: 'High customer acquisition cost (CAC), lead pipeline dry spells, reliance on low-converting cold DMs.',
      searchPains: ['lower customer acquisition cost', 'b2b lead generation software', 'inbound pipeline flywheel', 'cold email deliverability fixes'],
      buyingTriggers: 'Measurable pipeline ROI within 30 days, Hormozi $100M guarantee, CRM sync.'
    },
    {
      id: 'persona_b2b_1',
      label: 'Enterprise Security & Compliance Director',
      size: '35% of accounts',
      priority: 'High Ticket',
      corePain: 'Audit failure risks, shadow IT proliferation, vendor security questionnaire delays.',
      searchPains: ['soc2 type 2 fast track', 'vendor risk assessment portal', 'data privacy compliance platform', 'gdpr audit readiness'],
      buyingTriggers: 'Formal security attestation, dedicated compliance engineer, annual enterprise license.'
    },
    {
      id: 'persona_b2b_2',
      label: 'Procurement & Operations Lead',
      size: '27% of accounts',
      priority: 'Annual Contract',
      corePain: 'Budget overruns, unorganized renewal cycles, messy software vendor invoicing.',
      searchPains: ['saas procurement negotiation', 'contract renewal management tool', 'vendor consolidation savings', 'two-part tariff billing tool'],
      buyingTriggers: 'Net-30/60 billing terms, master service agreement (MSA) approval, guaranteed cost savings.'
    }
  ]
};

const SEGMENT_SUB_MARKETS = SEGMENT_BUYER_PERSONAS;

function getSeasonalityInfo(month: number) {
  const m = ((month - 1) % 12) + 1; // 1-12
  if (m >= 1 && m <= 3) return { q: "Q1", label: "New Year, New Start" };
  if (m >= 4 && m <= 6) return { q: "Q2", label: "Steady Momentum & Pre-Summer" };
  if (m >= 7 && m <= 9) return { q: "Q3", label: "Summer Slowdown & Back-to-School" };
  return { q: "Q4", label: "Golden Quarter / Holiday Surge" };
}

interface MonthlyMetricsTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
    color?: string;
    payload: {
      name: string;
      revenue: number;
      conversionRate: number;
      [key: string]: any;
    };
  }>;
  label?: string | number;
}

function MonthlyMetricsTooltip({ active, payload, label }: MonthlyMetricsTooltipProps) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const rowData = (payload[0]?.payload || {}) as { name?: string; revenue?: number; conversionRate?: number };
  const monthName = label ?? rowData.name;
  const revenue = rowData.revenue ?? payload.find(p => p.dataKey === 'revenue')?.value ?? 0;
  const conversionRate = rowData.conversionRate ?? payload.find(p => p.dataKey === 'conversionRate')?.value ?? 0;

  return (
    <div className="bg-[var(--surface)] p-3.5 rounded-2xl border-2 border-[var(--border)] shadow-[0_12px_24px_rgba(24,58,39,0.15)] min-w-[210px] pointer-events-none z-50">
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[var(--border)]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] font-poppins">
          Monthly Data Point
        </span>
        <span className="font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--ink)]">
          {monthName}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#429E69] ring-2 ring-[#429E69]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Revenue</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#183A27]">
            ${Number(revenue).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-[#2563EB]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Conversion Rate</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#2563EB]">
            {Number(conversionRate).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="mt-2.5 pt-2 border-t border-[var(--border)] flex items-center justify-between text-[9px] text-[var(--ink-muted)]">
        <span>Timeline Milestone</span>
        <span className="font-bold text-[var(--accent)]">● Verified</span>
      </div>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({ 
    budget: 15000, xp: 0, turn: 1, stress: 15, unlockedTools: [],
    insightLevels: { gen_z: 1, millennials: 1, gen_x: 1, boomers: 1, b2b: 1 },
    goals: { oneMonth: null, threeMonth: null },
    kpis: { revenue: 0, mqls: 0, satisfaction: 0 },
    victoryPoints: 0,
    toolTiers: {},
    toolDiscounts: [],
    hiredTeam: [],
    freelanceHours: 0,
    advancedActions: [],
    unallocatedStats: 0
  });
  const [activeTab, setActiveTab] = useState('Analytics');
  const [loading, setLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<SimulationResults | null>(null);

  const [trendData, setTrendData] = useState([
    { name: 'M-4', revenue: 4200, conversionRate: 1.8 },
    { name: 'M-3', revenue: 5100, conversionRate: 2.1 },
    { name: 'M-2', revenue: 7800, conversionRate: 3.2 },
    { name: 'M-1', revenue: 9500, conversionRate: 3.8 },
    { name: 'M0', revenue: 12000, conversionRate: 4.5 },
  ]);

  // Form States
  const [businessPrompt, setBusinessPrompt] = useState('A B2B SaaS platform designed to help remote teams collaborate on design projects seamlessly.');
  const [stats, setStats] = useState({ strategy: 2, technical: 1, creativity: 1, persuasion: 1 });
  const [catalog, setCatalog] = useState<CatalogItem[]>([
    { 
      id: '1', name: 'Pro Subscription', price: 49, description: 'All-in-one workspace with unlimited projects.', type: 'core', seasonality: 'Steady year-round', promoBudget: 0, isActive: true,
      targetAvatarId: 'millennials',
      tangibleOutcome: 'Cut client revision turnaround from 14 days down to 48 hours with automated collaborative sprints.',
      guaranteeType: 'guar_30day',
      bonuses: [
        { id: 'b1', name: 'Plug-and-Play Design Sprint Templates', perceivedValue: 297, active: true, desc: 'Ready-to-use Figma & Miro sprint blueprints' },
        { id: 'b2', name: '1-on-1 Workflow Audit Session', perceivedValue: 497, active: false, desc: 'Private 30-min strategy review with our lead operator' }
      ],
      scarcityUrgency: 'cohort_cap',
      demandCurve: [70, 75, 80, 85, 80, 75, 70, 75, 80, 90, 95, 85],
      improvements: [
        { id: 'q1', name: 'UI/UX Overhaul', cost: 1000, isUnlocked: false, desc: 'Increases base conversion rate.' },
        { id: 'q2', name: 'Faster Onboarding', cost: 500, isUnlocked: false, desc: 'Reduces early churn.' }
      ],
      promotions: [
        { id: 'p1', type: 'discount', name: '20% Off Annual', cost: 0, isActive: false, desc: 'Converts monthly users to annual.' }
      ]
    },
    { 
      id: '2', name: 'Enterprise Setup', price: 999, description: 'Done-for-you migration, SOC-2 compliance, and dedicated team training.', type: 'core', seasonality: 'High in Q1 & Q3', promoBudget: 0, isActive: false,
      targetAvatarId: 'b2b',
      tangibleOutcome: 'Fully migrated workspace with custom SOC-2 SSO in under 72 hours or 100% refunded.',
      guaranteeType: 'guar_performance',
      bonuses: [
        { id: 'b3', name: 'Custom Security & SSO Integration Suite', perceivedValue: 997, active: true, desc: 'Turnkey Okta/Google Workspace enterprise configuration' },
        { id: 'b4', name: 'Executive Team Workshop & Certification', perceivedValue: 1200, active: true, desc: 'Live hands-on training for department leads' }
      ],
      scarcityUrgency: 'limited_onboarding',
      demandCurve: [95, 90, 80, 60, 50, 60, 85, 95, 100, 70, 60, 80],
      improvements: [],
      promotions: [
        { id: 'p2', type: 'event', name: 'Free Live Demo', cost: 200, isActive: false, desc: 'Boosts B2B leads.' }
      ]
    },
    { 
      id: '3', name: 'Priority Support', price: 19, description: '24/7 dedicated Slack connect and instant response SLA.', type: 'addon', seasonality: 'Steady year-round', promoBudget: 0, isActive: false,
      targetAvatarId: 'boomers',
      tangibleOutcome: 'Guaranteed under 15-minute response time from senior engineers 24/7.',
      guaranteeType: 'guar_keep_bonuses',
      bonuses: [
        { id: 'b5', name: 'Dedicated VIP Direct Phone Hotline', perceivedValue: 197, active: true, desc: 'Direct line to senior support engineer' }
      ],
      scarcityUrgency: 'none',
      demandCurve: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
      improvements: [],
      promotions: []
    }
  ]);
  
  const [newOffer, setNewOffer] = useState<Partial<CatalogItem>>({
    name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0, demandCurve: [50,50,50,50,50,50,50,50,50,50,50,50], improvements: [], promotions: []
  });
  
  // Selection States
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_target_segment');
      if (saved) return [saved];
    } catch {}
    return ['millennials'];
  });
  const [wellnessLevel, setWellnessLevel] = useState<number>(0);

  // Simplified Mode State & Campaign Management
  const [isSimplifiedMode, setIsSimplifiedMode] = useState<boolean>(true);
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>(INITIAL_CAMPAIGNS);
  const [statefulAvatars, setStatefulAvatars] = useState<StatefulAvatarProfile[]>(INITIAL_STATEFUL_AVATARS);
  const [campaignViewMode, setCampaignViewMode] = useState<'table' | 'canvas'>('table');
  const [campaignInitialPhase, setCampaignInitialPhase] = useState<'before' | 'during' | 'after' | 'scale' | 'all'>('during');
  const [focusedCampaignId, setFocusedCampaignId] = useState<string>('camp_inbound_magnet');

  // Phase 2: DURING state (Lead Capture, Nurture & Conversion Mechanics)
  const [phase2State, setPhase2State] = useState<{
    activeLeadMagnets: string[];
    activePainPointIds: string[];
    activeValueFormats: string[];
    contentTopics: Record<string, string>;
    prioritySupportActive: boolean;
    activeConversionTactics: string[];
    activeGuaranteeId: string;
    nurtureResonanceScore: number;
    totalConversionBoostPct: number;
  }>(() => {
    try {
      const magnets = JSON.parse(localStorage.getItem('lead_engine_phase2_magnets') || '[]');
      const pains = JSON.parse(localStorage.getItem('lead_engine_phase2_pain_points') || '["pp_mil_1"]');
      const formats = JSON.parse(localStorage.getItem('lead_engine_phase2_value_formats') || '["short_video"]');
      const tactics = JSON.parse(localStorage.getItem('lead_engine_phase2_conversion_tactics') || '["ct_free_trial"]');
      const guarantee = localStorage.getItem('lead_engine_phase2_guarantee') || 'guar_30day';
      return {
        activeLeadMagnets: magnets,
        activePainPointIds: pains,
        activeValueFormats: formats,
        contentTopics: {},
        prioritySupportActive: false,
        activeConversionTactics: tactics,
        activeGuaranteeId: guarantee,
        nurtureResonanceScore: 85,
        totalConversionBoostPct: 18.5
      };
    } catch {
      return {
        activeLeadMagnets: [],
        activePainPointIds: ['pp_mil_1'],
        activeValueFormats: ['short_video'],
        contentTopics: {},
        prioritySupportActive: false,
        activeConversionTactics: ['ct_free_trial'],
        activeGuaranteeId: 'guar_30day',
        nurtureResonanceScore: 85,
        totalConversionBoostPct: 18.5
      };
    }
  });

  const phase2Config = useMemo(() => ({
    leadMagnets: phase2State.activeLeadMagnets,
    nurtureResonance: phase2State.nurtureResonanceScore,
    conversionTactics: phase2State.activeConversionTactics,
    guaranteeId: phase2State.activeGuaranteeId
  }), [phase2State]);

  // Phase 3: AFTER state (World-Class Experience, Repeat Business & Referral Engine)
  const [phase3State, setPhase3State] = useState<{
    activeExperienceTactics: string[];
    activeRepeatTactics: string[];
    activeReferralTactics: string[];
    activeTriggers: string[];
    totalLtvBoostPct: number;
    totalCacReductionPct: number;
    churnReductionPct: number;
    monthlyOverhead: number;
    marginErosionPct: number;
    hasFatigueWarning: boolean;
  }>(() => {
    try {
      const exp = JSON.parse(localStorage.getItem('lead_engine_phase3_experience') || '["cx_tribal_onboarding"]');
      const rep = JSON.parse(localStorage.getItem('lead_engine_phase3_repeat') || '["rb_cross_sell"]');
      const ref = JSON.parse(localStorage.getItem('lead_engine_phase3_referrals') || '["ref_affiliate_marketing"]');
      const trig = JSON.parse(localStorage.getItem('lead_engine_phase3_triggers') || '["ret_post_purchase_drips", "adv_two_sided_referrals"]');
      return {
        activeExperienceTactics: exp,
        activeRepeatTactics: rep,
        activeReferralTactics: ref,
        activeTriggers: trig,
        totalLtvBoostPct: 37.0,
        totalCacReductionPct: 42.0,
        churnReductionPct: 25.0,
        monthlyOverhead: 380,
        marginErosionPct: 3.5,
        hasFatigueWarning: false
      };
    } catch {
      return {
        activeExperienceTactics: ['cx_tribal_onboarding'],
        activeRepeatTactics: ['rb_cross_sell'],
        activeReferralTactics: ['ref_affiliate_marketing'],
        activeTriggers: ['ret_post_purchase_drips', 'adv_two_sided_referrals'],
        totalLtvBoostPct: 37.0,
        totalCacReductionPct: 42.0,
        churnReductionPct: 25.0,
        monthlyOverhead: 380,
        marginErosionPct: 3.5,
        hasFatigueWarning: false
      };
    }
  });

  const phase3Config = useMemo(() => ({
    experienceTactics: phase3State.activeExperienceTactics,
    repeatTactics: phase3State.activeRepeatTactics,
    referralTactics: phase3State.activeReferralTactics,
    activeTriggers: phase3State.activeTriggers,
    totalLtvBoostPct: phase3State.totalLtvBoostPct,
    totalCacReductionPct: phase3State.totalCacReductionPct,
    churnReductionPct: phase3State.churnReductionPct,
    monthlyOverhead: phase3State.monthlyOverhead,
    marginErosionPct: phase3State.marginErosionPct,
    hasFatigueWarning: phase3State.hasFatigueWarning
  }), [phase3State]);

  // Phase 4: SCALE state (Marketing Machine, Delegated Leadership & Unit Economics Flywheel)
  const [phase4State, setPhase4State] = useState<{
    activeWorkflows: string[];
    delegatedRoles: string[];
    activeGrowthLevers: string[];
    reclaimedHours: number;
    executionVelocityMultiplier: number;
    ltvCacRatio: number;
    paybackDays: number;
    monthlyOverhead: number;
    grossMarginBoostPct: number;
  }>(() => {
    try {
      const wfs = JSON.parse(localStorage.getItem('lead_engine_phase4_workflows') || '["wf_instant_routing", "wf_dynamic_retargeting"]');
      const del = JSON.parse(localStorage.getItem('lead_engine_phase4_delegation') || '["del_strategist"]');
      const lev = JSON.parse(localStorage.getItem('lead_engine_phase4_levers') || '["lev_annual_prepaid", "lev_usage_expansion"]');
      return {
        activeWorkflows: wfs,
        delegatedRoles: del,
        activeGrowthLevers: lev,
        reclaimedHours: 58,
        executionVelocityMultiplier: 1.55,
        ltvCacRatio: 4.2,
        paybackDays: 24,
        monthlyOverhead: 450,
        grossMarginBoostPct: 15.0
      };
    } catch {
      return {
        activeWorkflows: ['wf_instant_routing', 'wf_dynamic_retargeting'],
        delegatedRoles: ['del_strategist'],
        activeGrowthLevers: ['lev_annual_prepaid', 'lev_usage_expansion'],
        reclaimedHours: 58,
        executionVelocityMultiplier: 1.55,
        ltvCacRatio: 4.2,
        paybackDays: 24,
        monthlyOverhead: 450,
        grossMarginBoostPct: 15.0
      };
    }
  });

  const phase4Config = useMemo(() => ({
    activeWorkflows: phase4State.activeWorkflows,
    delegatedRoles: phase4State.delegatedRoles,
    activeGrowthLevers: phase4State.activeGrowthLevers,
    reclaimedHours: phase4State.reclaimedHours,
    executionVelocityMultiplier: phase4State.executionVelocityMultiplier,
    ltvCacRatio: phase4State.ltvCacRatio,
    paybackDays: phase4State.paybackDays,
    monthlyOverhead: phase4State.monthlyOverhead,
    grossMarginBoostPct: phase4State.grossMarginBoostPct
  }), [phase4State]);

  // Career Specialization Role State & Configurations Modal
  const [playerRole, setPlayerRole] = useState<RoleSpecializationId>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_player_role');
      return (saved as RoleSpecializationId) || 'pmm';
    } catch {
      return 'pmm';
    }
  });
  const [isCurriculumModalOpen, setIsCurriculumModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);

  // Active Learning Goal State (Phase 1 Initial Skills: 1 goal pursued at a time in simplified mode)
  const [activeLearningGoalId, setActiveLearningGoalId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('applet_active_learning_goal_id');
      if (saved) return saved;
    } catch {}
    return 'pmm_g1';
  });

  const [goalProgressMap, setGoalProgressMap] = useState<Record<string, GoalProgressInfo>>(() => {
    try {
      const saved = localStorage.getItem('applet_goal_progress_map');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      pmm_g1: { simulationsCompleted: 0, requiredSimulations: 8, isCompleted: false, conditionMet: false },
      pmm_g2: { simulationsCompleted: 0, requiredSimulations: 6, isCompleted: false, conditionMet: false },
      pmm_g3: { simulationsCompleted: 0, requiredSimulations: 10, isCompleted: false, conditionMet: false },
      pmm_g4: { simulationsCompleted: 0, requiredSimulations: 7, isCompleted: false, conditionMet: false },
      pmm_g6: { simulationsCompleted: 0, requiredSimulations: 8, isCompleted: false, conditionMet: false },
      pmm_g9: { simulationsCompleted: 0, requiredSimulations: 12, isCompleted: false, conditionMet: false },
      dg_g1: { simulationsCompleted: 0, requiredSimulations: 8, isCompleted: false, conditionMet: false },
      dg_g2: { simulationsCompleted: 0, requiredSimulations: 6, isCompleted: false, conditionMet: false },
      dg_g3: { simulationsCompleted: 0, requiredSimulations: 10, isCompleted: false, conditionMet: false },
      dg_g4: { simulationsCompleted: 0, requiredSimulations: 8, isCompleted: false, conditionMet: false },
      dg_g5: { simulationsCompleted: 0, requiredSimulations: 7, isCompleted: false, conditionMet: false },
      dg_g6: { simulationsCompleted: 0, requiredSimulations: 9, isCompleted: false, conditionMet: false },
      dg_g10: { simulationsCompleted: 0, requiredSimulations: 12, isCompleted: false, conditionMet: false },
      gw_g1: { simulationsCompleted: 0, requiredSimulations: 8, isCompleted: false, conditionMet: false },
      gw_g3: { simulationsCompleted: 0, requiredSimulations: 10, isCompleted: false, conditionMet: false },
      gw_g5: { simulationsCompleted: 0, requiredSimulations: 7, isCompleted: false, conditionMet: false },
      gw_g7: { simulationsCompleted: 0, requiredSimulations: 9, isCompleted: false, conditionMet: false },
      gw_g8: { simulationsCompleted: 0, requiredSimulations: 11, isCompleted: false, conditionMet: false }
    };
  });

  const handleSelectRole = (newRole: RoleSpecializationId) => {
    setPlayerRole(newRole);
    try {
      localStorage.setItem('lead_engine_player_role', newRole);
    } catch {
      // ignore
    }

    // Ensure active learning goal aligns with the new role's Phase 1 foundation goals
    const newRolePhase1Goals = ROLE_SPECIALIZATIONS[newRole]?.goals.filter(g => g.phase === 1 && g.isPhase1Ready) || [];
    const isCurrentGoalInRole = newRolePhase1Goals.some(g => g.id === activeLearningGoalId);
    if (!isCurrentGoalInRole && newRolePhase1Goals.length > 0) {
      const defaultGoalId = newRolePhase1Goals[0].id;
      setActiveLearningGoalId(defaultGoalId);
      try {
        localStorage.setItem('applet_active_learning_goal_id', defaultGoalId);
      } catch {}
    }
  };

  const handleSelectActiveGoal = (goalId: string) => {
    const currentProgress = goalProgressMap[activeLearningGoalId] || {
      simulationsCompleted: 0,
      requiredSimulations: 8,
      isCompleted: false,
      conditionMet: false
    };

    // In Simplified Mode, only allow switching if active goal is completed or selecting current
    if (isSimplifiedMode && !currentProgress.isCompleted && goalId !== activeLearningGoalId) {
      return;
    }

    setActiveLearningGoalId(goalId);
    try {
      localStorage.setItem('applet_active_learning_goal_id', goalId);
    } catch {}
  };

  // Diagnostics for Phase 1 Learning Paths
  const catalogGrossMarginPct = useMemo(() => {
    const activeOffer = catalog.find(c => c.isActive) || catalog[0];
    if (!activeOffer || activeOffer.price <= 0) return 70.0;
    const directDeliveryEstimate = activeOffer.type === 'core' ? activeOffer.price * 0.18 : activeOffer.price * 0.25;
    const netGross = activeOffer.price - directDeliveryEstimate;
    return Math.max(15, Math.min(95, (netGross / activeOffer.price) * 100));
  }, [catalog]);

  const activeCampaignChannels = useMemo(() => {
    return campaigns.filter(c => c.status === 'ACTIVE').map(c => c.channel.toLowerCase());
  }, [campaigns]);

  const maxAdFatigue = useMemo(() => {
    if (!statefulAvatars || statefulAvatars.length === 0) return 20;
    return Math.max(...statefulAvatars.map(a => Math.round(a.state.adFatigue * 100)));
  }, [statefulAvatars]);

  const [isNewCampaignModalOpen, setIsNewCampaignModalOpen] = useState<boolean>(false);
  const [editingObjectiveCampaignId, setEditingObjectiveCampaignId] = useState<string | null>(null);
  const [campaignObjectiveInput, setCampaignObjectiveInput] = useState<string>('');
  const [newCampaignForm, setNewCampaignForm] = useState({
    name: '',
    channel: 'Organic SEO & Substack',
    targetSegmentId: 'millennials',
    offerId: '1',
    budget: 250,
    expectedLeads: '45 - 70 MQLs',
    expectedConversion: '+3.5% Lift',
    description: '',
    objective: '',
    tacticTags: 'SEO, Lead Magnet, Inbound'
  });
  const [perkSlots, setPerkSlots] = useState<PerkSlot[]>(INITIAL_PERK_SLOTS);

  const activeCampaignIds = useMemo(() => campaigns.filter(c => c.status === 'ACTIVE').map(c => c.id), [campaigns]);

  const handleToggleCampaignStatus = (campaignId: string) => {
    setCampaigns(prev => {
      const target = prev.find(c => c.id === campaignId);
      if (!target) return prev;
      const willBeActive = target.status !== 'ACTIVE';

      if (isSimplifiedMode) {
        if (willBeActive) {
          // In simplified mode, only this campaign can be active
          // Sync target segment & active offer
          setSelectedSegments([target.targetSegmentId]);
          try {
            localStorage.setItem('lead_engine_target_segment', target.targetSegmentId);
          } catch {}
          return prev.map(c => ({
            ...c,
            status: c.id === campaignId ? 'ACTIVE' : 'STANDBY'
          }));
        } else {
          return prev.map(c => c.id === campaignId ? { ...c, status: 'STANDBY' } : c);
        }
      } else {
        return prev.map(c => c.id === campaignId ? { ...c, status: willBeActive ? 'ACTIVE' : 'STANDBY' } : c);
      }
    });
  };

  const handleUpdateCampaignObjective = (campaignId: string, newObjective: string) => {
    if (!newObjective.trim()) return;
    setCampaigns(prev => prev.map(c => c.id === campaignId ? { ...c, objective: newObjective.trim() } : c));
    setEditingObjectiveCampaignId(null);
    setCampaignObjectiveInput('');
  };

  const handleCreateNewCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignForm.name.trim() || !newCampaignForm.objective.trim()) return;

    const newId = `camp_${Date.now()}`;
    const newRecord: CampaignRecord = {
      id: newId,
      name: newCampaignForm.name.trim(),
      channel: newCampaignForm.channel,
      targetSegmentId: newCampaignForm.targetSegmentId,
      offerId: newCampaignForm.offerId,
      budget: Number(newCampaignForm.budget) || 200,
      expectedLeads: newCampaignForm.expectedLeads || '35 - 55 MQLs',
      expectedConversion: newCampaignForm.expectedConversion || '+3.2% Lift',
      description: newCampaignForm.description || 'Targeted customer acquisition sprint.',
      objective: newCampaignForm.objective.trim(),
      tacticTags: newCampaignForm.tacticTags.split(',').map(t => t.trim()).filter(Boolean),
      status: isSimplifiedMode ? 'STANDBY' : 'ACTIVE'
    };

    setCampaigns(prev => [newRecord, ...prev]);
    setIsNewCampaignModalOpen(false);
    setNewCampaignForm({
      name: '',
      channel: 'Organic SEO & Substack',
      targetSegmentId: 'millennials',
      offerId: '1',
      budget: 250,
      expectedLeads: '45 - 70 MQLs',
      expectedConversion: '+3.5% Lift',
      description: '',
      objective: '',
      tacticTags: 'SEO, Lead Magnet, Inbound'
    });
  };

  const handleDeleteCampaign = (campaignId: string) => {
    if (campaigns.length <= 1) return;
    setCampaigns(prev => prev.filter(c => c.id !== campaignId));
    if (focusedCampaignId === campaignId) {
      const remaining = campaigns.filter(c => c.id !== campaignId);
      if (remaining.length > 0) setFocusedCampaignId(remaining[0].id);
    }
  };

  const handleSelectSegment = (id: string) => {
    if (isSimplifiedMode) {
      setSelectedSegments([id]);
    } else {
      setSelectedSegments(prev => prev.includes(id) ? (prev.length > 1 ? prev.filter(x => x !== id) : prev) : [...prev, id]);
    }
    try {
      localStorage.setItem('lead_engine_target_segment', id);
    } catch {}
  };

  // Month-by-Month Analytics & Review Engine State
  const [reviewSnapshots, setReviewSnapshots] = useState<MonthlyMetricSnapshot[]>([
    {
      month: 1,
      grossRevenue: 2400,
      revenueBreakdown: {
        baselineOrganic: 1700,
        marketingCampaigns: 500,
        upsellCrossSell: 200,
        oneTimeInjections: 0
      },
      startingBudget: 5000,
      budgetAddedByCompany: 1000,
      budgetGeneratedByRevenue: 1500,
      endingBudget: 5000,
      budgetAllocationRatio: {
        MARKETING: 0.45,
        OPERATIONS: 0.25,
        HR: 0.2,
        FINANCE: 0.05,
        STRATEGY: 0.05
      },
      teamBurnout: 35,
      cac: 42,
      csat: 88
    }
  ]);

  const [reviewActionLogs, setReviewActionLogs] = useState<ActionAuditLog[]>([
    {
      month: 1,
      actionId: 'act_short_form',
      category: 'MARKETING',
      label: 'Organic Short-Form Hooks',
      cost: 0,
      intendedGoal: 'Generate top-of-funnel organic audience with zero direct ad spend.',
      actualImpactSummary: 'Created initial reach spikes; established subscriber baseline.',
      tradeOffObserved: 'Required 5 team hours/mo; slow conversion incubation timeline.'
    },
    {
      month: 1,
      actionId: 'act_email_broadcast',
      category: 'MARKETING',
      label: 'Simple Email Broadcast',
      cost: 0,
      intendedGoal: 'Engage existing audience and test offer hooks.',
      actualImpactSummary: 'Consistent 24% open rate and predictable early sales conversions.',
      tradeOffObserved: 'Limited audience scale without concurrent top-of-funnel acquisition.'
    }
  ]);

  // Focus-Based Action Engine State (Unified with Classic Actions, System Tools & Freelancers)
  const [businessActions, setBusinessActions] = useState<BusinessAction[]>(UNIFIED_ACTION_CATALOG);
  const [actionEmployees, setActionEmployees] = useState<Employee[]>(INITIAL_ALL_EMPLOYEES);
  const [systemTools, setSystemTools] = useState<SystemTool[]>(SYSTEM_TOOLS);
  const [permanentPipelineStatus, setPermanentPipelineStatus] = useState<Record<string, string>>({});
  const [managerProfile, setManagerProfile] = useState<ManagerProfile>(DEFAULT_MANAGER_PROFILE);
  const [actionsSubTab, setActionsSubTab] = useState<'focus_engine' | 'classic_actions'>('focus_engine');

  // Executive Team Dossier & Talent State
  const [teamDossiers, setTeamDossiers] = useState<Record<string, TeamMemberDossier>>(() => {
    try {
      const saved = localStorage.getItem('applet_team_dossiers_v2');
      if (saved) return JSON.parse(saved) as Record<string, TeamMemberDossier>;
    } catch {}
    return INITIAL_TEAM_DOSSIERS;
  });
  const [selectedDossierEmployeeId, setSelectedDossierEmployeeId] = useState<string | null>(null);
  const [hasInspectedDossier, setHasInspectedDossier] = useState<boolean>(false);
  const [breakthroughToasts, setBreakthroughToasts] = useState<BreakthroughEvent[]>([]);
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState<boolean>(false);
  const [isKpiDrawerOpen, setIsKpiDrawerOpen] = useState<boolean>(false);

  const [recruitmentCandidates, setRecruitmentCandidates] = useState<PotentialCandidate[]>(() => {
    try {
      const saved = localStorage.getItem('applet_recruitment_candidates_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return EXPANSION_CANDIDATES;
  });

  const handleUpdateTeamMember = (updated: TeamMemberDossier) => {
    setTeamDossiers(prev => {
      const next = { ...prev, [updated.id]: updated };
      try {
        localStorage.setItem('applet_team_dossiers_v2', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleAdvanceCandidateStage = (candidateId: string) => {
    const candidate = recruitmentCandidates.find(c => c.id === candidateId);
    if (!candidate) return;

    let nextStage: PotentialCandidate['stage'] = 'SCOUTED';
    let nextStatus = 'Candidate Scouted';

    if (candidate.stage === 'SCOUTED') {
      nextStage = 'SCREENED';
      nextStatus = 'Candidate Scouted & Screened';
    } else if (candidate.stage === 'SCREENED') {
      nextStage = 'INTERVIEW';
      nextStatus = 'Interview Round Scheduled';
    } else if (candidate.stage === 'INTERVIEW') {
      nextStage = 'OFFER';
      nextStatus = 'Offer Extended';
    } else if (candidate.stage === 'OFFER') {
      nextStage = 'HIRED';
      nextStatus = 'Hired & Active Staff';
    } else if (candidate.stage === 'HIRED') {
      nextStage = 'SCOUTED';
      nextStatus = 'Candidate Scouted';
    }

    setPermanentPipelineStatus(prev => ({
      ...prev,
      [candidateId]: nextStatus
    }));

    setRecruitmentCandidates(prev => {
      const updated = prev.map(c => c.id === candidateId ? { ...c, stage: nextStage } : c);
      try {
        localStorage.setItem('applet_recruitment_candidates_v2', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleDeductTeamBudget = (amount: number, memo: string) => {
    setGameState(prev => ({
      ...prev,
      budget: Math.max(0, prev.budget - amount)
    }));
  };

  // Prioritized KPIs & Opportunities synced from GrowthAnalyticsEngine
  const [prioritizedKpis, setPrioritizedKpis] = useState<Record<string, { kpiName: string; kpiValue: string; channelName: string; deltaPercent?: number }>>(() => {
    try {
      const saved = localStorage.getItem('applet_prioritized_kpis');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      social_awareness: { kpiName: 'Engagement Rate', kpiValue: '4.8%', channelName: 'Social Awareness' },
      web_lead_capture: { kpiName: 'Lead Captures', kpiValue: '342', channelName: 'Organic Web' },
      paid_advertising: { kpiName: 'Cost per Acquisition', kpiValue: '$42.50', channelName: 'Paid Media' },
      email_nurture: { kpiName: 'Open Rate', kpiValue: '34.2%', channelName: 'Email Nurture' },
      direct_sales_pipeline: { kpiName: 'Consultations', kpiValue: '28', channelName: 'Sales Pipeline' }
    };
  });

  const [prioritizedOpportunity, setPrioritizedOpportunity] = useState<{ actionName: string; leverType: string; channelName: string } | null>(null);
  const [targetAnalyticsChannelId, setTargetAnalyticsChannelId] = useState<string | null>(null);

  const handleAnalyzeChannel = (channelKey: string) => {
    setTargetAnalyticsChannelId(channelKey);
    setActiveTab('Analytics');
    setTimeout(() => {
      const el = document.getElementById(`channel-card-${channelKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
        }, 2000);
      }
    }, 150);
  };
  const [archivedObjectives, setArchivedObjectives] = useState<MonthObjective[]>([]);
  const [uncoveredPersonaIds, setUncoveredPersonaIds] = useState<Record<string, boolean>>({
    'persona_millennials_0': true,
    'persona_gen_z_0': true,
    'persona_gen_x_0': true,
    'persona_boomers_0': true,
    'persona_b2b_0': true
  });
  const [selectedPersonaForModal, setSelectedPersonaForModal] = useState<{ persona: BuyerPersona; segmentName: string } | null>(null);

  const isObjectiveCompleted = (obj: MonthObjective | { id: string }): boolean => {
    if (obj.id === 'obj_automation_flywheel') {
      return phase4State.activeWorkflows.length >= 2;
    }
    if (obj.id === 'obj_team_delegation_scale') {
      return phase4State.reclaimedHours >= 30 || phase4State.delegatedRoles.length >= 2;
    }
    if (obj.id === 'obj_ltv_cac_mastery') {
      return phase4State.ltvCacRatio >= 3.5;
    }
    if (obj.id === 'obj_delegate_elena') {
      return businessActions.some(a => (a.assignedEmployeeIds || []).includes('emp_elena'));
    }
    if (obj.id === 'obj_tool_or_focus') {
      const totalFocus = businessActions.reduce((s, a) => s + (a.allocatedManagerFocus || 0), 0);
      const hasTool = systemTools.some(t => t.unlocked) || selectedTools.length > 0;
      return hasTool || totalFocus >= 15;
    }
    if (obj.id === 'obj_prioritize_analytics') {
      return Boolean(prioritizedOpportunity || Object.keys(prioritizedKpis).length > 0);
    }
    if (obj.id === 'obj_foundations_discovery_audit') {
      const hasDiscoveredInsight = (Object.values(teamDossiers) as TeamMemberDossier[]).some(m => m.discoveredInsights.length >= 2);
      const hasViewed = hasInspectedDossier || selectedDossierEmployeeId !== null;
      return hasDiscoveredInsight || hasViewed;
    }
    if (obj.id === 'obj_baseline_fatigue_hygiene') {
      const allUnder35 = (Object.values(teamDossiers) as TeamMemberDossier[]).every(m => m.stressLevel <= 35);
      return allUnder35 && gameState.stress <= 35;
    }
    if (obj.id === 'obj_workload_hygiene_balancing') {
      return (Object.values(teamDossiers) as TeamMemberDossier[]).some(m => m.strategicHours >= 10 || m.stressLevel <= 35);
    }
    if (obj.id === 'obj_intrinsic_discovery_unlock') {
      return (Object.values(teamDossiers) as TeamMemberDossier[]).some(m => m.discoveredInsights.length >= 2);
    }
    if (obj.id === 'obj_resolve_opportunity') {
      return Boolean(prioritizedOpportunity);
    }
    if (obj.id === 'obj_campaign_adjustment' || obj.id === 'obj_focus') {
      const totalFocus = businessActions.reduce((s, a) => s + (a.allocatedManagerFocus || 0), 0);
      return totalFocus >= 30;
    }
    if (obj.id === 'obj_recurrent_stress') {
      return gameState.stress < 50;
    }
    if (obj.id === 'obj_counter_keywords') {
      return catalog.some(c => (c.counterKeywords || []).length >= 2);
    }
    if (obj.id === 'obj_multi_tactic_velocity') {
      return gameState.kpis.mqls >= 100;
    }
    if (obj.id === 'obj_recurrent_growth') {
      return gameState.kpis.revenue > 7500;
    }
    if (obj.id === 'obj_offer') return catalog.some(c => c.isActive);
    if (obj.id === 'obj_target') return selectedSegments.length > 0;
    if (obj.id === 'obj_tool') return selectedTools.length > 0 || systemTools.some(t => t.unlocked);
    if (obj.id === 'obj_team') {
      return businessActions.some(t => (t.assignedEmployeeIds && t.assignedEmployeeIds.length > 0));
    }
    if (obj.id === 'obj_campaign') {
      return campaigns.some(c => c.status === 'ACTIVE');
    }
    // Role Learning Path Goal Evaluators
    if (obj.id.startsWith('pmm_') || obj.id.startsWith('dg_') || obj.id.startsWith('gw_')) {
      if (obj.id === 'pmm_g1') return catalog.some(c => c.isActive && c.price > 0);
      if (obj.id === 'pmm_g2') return selectedSegments.length > 0;
      if (obj.id === 'pmm_g3') return catalog.some(c => c.isActive);
      if (obj.id === 'pmm_g4') return campaigns.some(c => c.status === 'ACTIVE');
      if (obj.id === 'pmm_g6') return catalog.some(c => c.guaranteeType && c.guaranteeType !== 'none');
      if (obj.id === 'pmm_g9') return Boolean(phase4State && phase4State.activeWorkflows.length > 0);
      if (obj.id === 'dg_g1') return campaigns.some(c => c.status === 'ACTIVE');
      if (obj.id === 'dg_g2') return orphanTacticsList.length === 0 && campaigns.some(c => c.status === 'ACTIVE');
      if (obj.id === 'dg_g3') return businessActions.some(a => a.allocatedManagerFocus >= 10);
      if (obj.id === 'dg_g4') return blendedRoasMetric >= 3.0;
      if (obj.id === 'dg_g5') return true;
      if (obj.id === 'dg_g6') return campaigns.some(c => c.status === 'ACTIVE');
      if (obj.id === 'dg_g10') return Boolean(lastResult);
      if (obj.id === 'gw_g1') return maxAdFatigue < 30;
      if (obj.id === 'gw_g3') return phase3State.activeReferralTactics.length > 0;
      if (obj.id === 'gw_g5') return campaigns.some(c => c.status === 'ACTIVE');
      if (obj.id === 'gw_g7') return phase3State.activeExperienceTactics.length > 0;
      if (obj.id === 'gw_g8') return phase4State.ltvCacRatio >= 3.0;
    }
    return false;
  };

  const handleAddKeywordsToActiveOffer = (newKeywords: string[]) => {
    const active = catalog.find(c => c.isActive) || catalog[0];
    if (!active) return;
    const existing = active.counterKeywords || [];
    const combined = Array.from(new Set([...existing, ...newKeywords]));
    setCatalog(prev => prev.map(c => c.id === active.id ? { ...c, counterKeywords: combined } : c));
  };

  const handleUpdateBusinessAction = (updated: BusinessAction) => {
    setBusinessActions(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const handleUpdateTool = (updated: SystemTool) => {
    setSystemTools(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const handleHireFreelancer = (employeeId: string) => {
    const target = actionEmployees.find(e => e.id === employeeId);
    if (!target) return;

    const isCurrentlyActive = !!target.isContractActive;
    const nextState = !isCurrentlyActive;

    if (nextState && target.monthlyContractCost) {
      if (gameState.budget < target.monthlyContractCost) {
        return;
      }
      setGameState(prev => ({
        ...prev,
        budget: Math.max(0, prev.budget - (target.monthlyContractCost || 0)),
        hiredTeam: prev.hiredTeam.includes(employeeId) ? prev.hiredTeam : [...prev.hiredTeam, employeeId]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        hiredTeam: prev.hiredTeam.filter(id => id !== employeeId)
      }));
    }

    setActionEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return {
          ...e,
          isContractActive: nextState
        };
      }
      return e;
    }));
  };

  // Synchronize gameState.hiredTeam with actionEmployees
  React.useEffect(() => {
    setActionEmployees(prev => prev.map(e => {
      if (e.isFreelancer) {
        return {
          ...e,
          isContractActive: gameState.hiredTeam.includes(e.id)
        };
      }
      return e;
    }));
  }, [gameState.hiredTeam]);

  const handleUpdateManagerProfile = (updated: ManagerProfile) => {
    setManagerProfile(updated);
  };

  const handleExecuteFocusCycle = (summary: { totalRevenue: number; totalLeads: number; totalToolCost: number }) => {
    setGameState(prev => ({
      ...prev,
      budget: Math.max(0, prev.budget + summary.totalRevenue - summary.totalToolCost),
      kpis: {
        ...prev.kpis,
        revenue: prev.kpis.revenue + summary.totalRevenue,
        mqls: prev.kpis.mqls + summary.totalLeads
      },
      xp: prev.xp + 80
    }));

    setTrendData(prev => [
      ...prev.slice(1),
      {
        name: `M${prev.length}`,
        revenue: (prev[prev.length - 1]?.revenue || 12000) + summary.totalRevenue,
        conversionRate: Math.min(10, (prev[prev.length - 1]?.conversionRate || 4.5) + 0.3)
      }
    ]);
  };

  const teamSize = 1 + gameState.hiredTeam.length;
  const wellnessCost = wellnessLevel * 10 * teamSize;

  // Calculated Resources
  const effectiveStats = useMemo(() => {
    const base = { ...stats };
    gameState.hiredTeam.forEach(tId => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      if (member && member.stats) {
        Object.entries(member.stats).forEach(([k, v]) => {
          base[k as keyof typeof base] += v;
        });
      }
    });
    return base;
  }, [stats, gameState.hiredTeam]);

  // Comprehensive Capital Cost Breakdown:
  // 1. Investment in Tools (Multi-action system suites + classic workflow tools)
  // 2. Hiring & Talent (Permanent salaried team + active sprint freelancers + hired recruitment candidates)
  // 3. Promotional Ads & Offers (Active offer promo budgets & promotions + tactics upfront ad budgets + classic actions)
  const capitalBreakdown = useMemo(() => {
    // 1. Tools Investment
    const systemToolsCost = systemTools
      .filter(t => t.unlocked)
      .reduce((sum, t) => sum + t.monthlyCost, 0);

    const classicToolsCost = selectedTools.reduce((sum, tId) => {
      const tool = TOOLS.find(x => x.id === tId);
      if (!tool) return sum;
      const isDiscounted = gameState.toolDiscounts.includes(tId);
      return sum + (isDiscounted ? Math.floor(tool.cost * 0.5) : tool.cost);
    }, 0);

    const toolsCost = systemToolsCost + classicToolsCost;

    // 2. Team & Talent (Salaried Core, Freelancers & Permanent Pipeline Hires)
    const coreTeamCost = gameState.hiredTeam.reduce((sum, tId) => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      return sum + (member ? member.cost : 0);
    }, 0);

    const freelancerCost = actionEmployees
      .filter(e => e.isFreelancer && e.isContractActive)
      .reduce((sum, e) => sum + (e.monthlyContractCost || 0), 0);

    const permPipelineCost = Object.entries(permanentPipelineStatus).reduce((sum, [id, status]) => {
      if (status === 'Hired & Active Staff') {
        const salaries: Record<string, number> = {
          perm_growth_eng: 6500,
          perm_creative_dir: 5800,
          perm_enterprise_closer: 7200
        };
        return sum + (salaries[id] || 0);
      }
      return sum;
    }, 0);

    const talentCost = coreTeamCost + freelancerCost + permPipelineCost;

    // 3. Promotional Ads & Marketing Spend (from Offers & Tactics/Actions)
    let offersPromoCost = 0;
    catalog.filter(c => c.isActive).forEach(c => {
      offersPromoCost += (c.promoBudget || 0);
      if (c.promotions && c.promotions.length > 0) {
        c.promotions.filter(p => p.isActive).forEach(p => {
          offersPromoCost += p.cost;
        });
      }
    });

    const tacticsAdSpend = businessActions
      .filter(a => (a.allocatedManagerFocus > 0 || a.assignedEmployeeIds.length > 0) && a.upfrontCost > 0)
      .reduce((sum, a) => sum + a.upfrontCost, 0);

    const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
    const classicActionsCost = selectedActions.reduce((sum, aId) => {
      const action = allAvailableActions.find(x => x.id === aId);
      return sum + (action ? action.cost : 0);
    }, 0);

    const promoAdsCost = offersPromoCost + tacticsAdSpend + classicActionsCost;
    const totalCapitalCost = toolsCost + talentCost + promoAdsCost;

    return {
      toolsCost,
      systemToolsCost,
      classicToolsCost,
      talentCost,
      coreTeamCost,
      freelancerCost,
      permPipelineCost,
      promoAdsCost,
      offersPromoCost,
      tacticsAdSpend,
      classicActionsCost,
      totalCapitalCost
    };
  }, [
    systemTools, 
    selectedTools, 
    gameState.toolDiscounts, 
    gameState.hiredTeam, 
    actionEmployees, 
    permanentPipelineStatus, 
    catalog, 
    businessActions, 
    selectedActions, 
    gameState.advancedActions
  ]);

  const currentCosts = capitalBreakdown.totalCapitalCost;

  const orphanTacticsList = useMemo(() => {
    return businessActions.filter(a => {
      const isFunded = (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds && a.assignedEmployeeIds.length > 0);
      if (!isFunded) return false;
      if (activeCampaignChannels.length === 0) return true;
      const supp = (a.supportedChannels || []).map(sc => sc.toLowerCase());
      const hasMatch = supp.some(s => activeCampaignChannels.some(ac => ac.includes(s) || s.includes(ac)));
      return !hasMatch;
    });
  }, [businessActions, activeCampaignChannels]);

  const diminishingTacticNames = useMemo(() => {
    return businessActions
      .filter(a => ((a.allocatedManagerFocus || 0) * 45) > 1200)
      .map(a => a.name);
  }, [businessActions]);

  const blendedRoasMetric = useMemo(() => {
    const totalSpent = Math.max(1, currentCosts);
    const estRev = gameState.kpis.revenue || 8500;
    return Math.round((estRev / totalSpent) * 10) / 10;
  }, [gameState.kpis.revenue, currentCosts]);

  // Synchronize live condition status for active learning goal
  const isCurrentGoalConditionMet = useMemo(() => {
    return isObjectiveCompleted({ id: activeLearningGoalId });
  }, [activeLearningGoalId, catalog, selectedSegments, campaigns, phase4State, orphanTacticsList, businessActions, blendedRoasMetric, lastResult, maxAdFatigue, phase3State]);

  useEffect(() => {
    setGoalProgressMap(prev => {
      const prevInfo = prev[activeLearningGoalId];
      if (!prevInfo || prevInfo.conditionMet === isCurrentGoalConditionMet) return prev;
      const isFinished = prevInfo.simulationsCompleted >= prevInfo.requiredSimulations && isCurrentGoalConditionMet;
      const updated = {
        ...prev,
        [activeLearningGoalId]: {
          ...prevInfo,
          conditionMet: isCurrentGoalConditionMet,
          isCompleted: isFinished || prevInfo.isCompleted
        }
      };
      try {
        localStorage.setItem('applet_goal_progress_map', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, [activeLearningGoalId, isCurrentGoalConditionMet]);

  // Manager Focus Hours (Turn Resource Allocation is driven by Manager Focus Hours)
  const managerTotalFocusHours = managerProfile.maxMonthlyFocusPoints || 40;
  const managerAllocatedFocusHours = useMemo(() => {
    // Focus allocated in Zero-Based Tactics Engine
    const focusFromTactics = businessActions.reduce((acc, a) => acc + (a.allocatedManagerFocus || 0), 0);
    const focusFromWellness = wellnessLevel * 2;
    return focusFromTactics + focusFromWellness;
  }, [businessActions, wellnessLevel]);

  // Derived active tactics informing the 5-pillar analytics engine
  const activeTacticIds = useMemo(() => {
    const fromTactics = businessActions
      .filter(a => (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds && a.assignedEmployeeIds.length > 0) || (a.upfrontCost || 0) > 0)
      .map(a => a.id);
    return Array.from(new Set([...selectedActions, ...fromTactics]));
  }, [selectedActions, businessActions]);

  const isUsingFocusHours = managerAllocatedFocusHours > 0;
  const focusUtilizationPct = Math.min(100, Math.round((managerAllocatedFocusHours / managerTotalFocusHours) * 100));

  const currentHours = managerAllocatedFocusHours;
  const maxAvailableHours = managerTotalFocusHours;

  const canSimulate = businessPrompt.length > 10 && managerAllocatedFocusHours <= managerTotalFocusHours && gameState.budget >= currentCosts;

  const skillGaps = useMemo(() => {
    return AnalyticsEngine.analyzeSkillGaps({
      snapshots: reviewSnapshots,
      logs: reviewActionLogs,
      currentTurn: gameState.turn,
      budget: gameState.budget,
      currentCosts,
      businessActions,
      teamDossiers,
      systemTools,
      selectedTools,
      prioritizedKpis,
      prioritizedOpportunity,
      campaigns,
      catalog,
      wellnessLevel
    });
  }, [
    reviewSnapshots,
    reviewActionLogs,
    gameState.turn,
    gameState.budget,
    currentCosts,
    businessActions,
    teamDossiers,
    systemTools,
    selectedTools,
    prioritizedKpis,
    prioritizedOpportunity,
    campaigns,
    catalog,
    wellnessLevel
  ]);

  const updateStat = (key: keyof typeof stats) => {
    if (gameState.unallocatedStats <= 0) return;
    if (stats[key] >= 20) return;
    setStats(prev => ({ ...prev, [key]: prev[key] + 1 }));
    setGameState(prev => ({ ...prev, unallocatedStats: prev.unallocatedStats - 1 }));
  };

  const handleSimulate = async () => {
    setLoading(true);
    setSimError(null);
    try {
      const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
      const payload = {
        turn: gameState.turn,
        victoryPoints: gameState.victoryPoints,
        stress: gameState.stress,
        businessPrompt,
        stats: effectiveStats,
        team: gameState.hiredTeam.map(id => TEAM_MEMBERS.find(t => t.id === id)?.name),
        activeOffers: catalog.filter(c => c.isActive),
        goals: gameState.goals,
        actions: selectedActions.map(id => allAvailableActions.find(a => a.id === id)?.name),
        tools: selectedTools.map(id => TOOLS.find(t => t.id === id)?.name),
        segments: selectedSegments.map(id => SEGMENTS.find(s => s.id === id)?.name),
        wellnessLevel,
        wellnessCost,
        resources: { hours: currentHours, budget: currentCosts },
        phase2: phase2Config,
        phase3: phase3Config,
        phase4: phase4Config,
        playerRole
      };

      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) throw new Error('Simulation failed');
      const data: import('./types').SimulationResults = await response.json();
      
      if (data.execution_status && !data.execution_status.success) {
        setSimError(data.execution_status.error_message || 'Execution rejected.');
        setLoading(false);
        return;
      }

      setLastResult(data);
      setWellnessLevel(0);
      
      setTrendData(prev => {
        const newData = [...prev, {
          name: `M${gameState.turn}`,
          revenue: data.simulation_results.metrics.total_revenue,
          conversionRate: Number((data.simulation_results.metrics.conversion_rate * 100).toFixed(1))
        }];
        return newData.slice(-5);
      });

      // Track Month-by-Month Analytics Snapshot & Action Audit Logs
      const completedTurn = gameState.turn;
      const simMetrics = data.simulation_results.metrics;
      const simResource = data.simulation_results.resource_state;
      const grossRev = simMetrics.total_revenue;
      const leads = simMetrics.leads_generated;
      const remainingBudget = simResource.remaining_budget;
      const teamStress = Math.max(0, Math.min(100, simResource.stress_index));

      const campaignRev = Math.round(grossRev * 0.45);
      const baselineOrg = Math.round(grossRev * 0.35);
      const upsellRev = Math.max(0, grossRev - campaignRev - baselineOrg);
      const companyInjection = completedTurn % 3 === 0 ? 1200 : 0;
      const reinvestedBudget = Math.round(grossRev * 0.28);

      const totalSpent = Math.max(1, currentCosts);
      const toolsCost = selectedTools.reduce((acc, tid) => acc + (TOOLS.find(t => t.id === tid)?.cost || 0), 0);
      const hrCost = wellnessCost + gameState.hiredTeam.reduce((acc, tid) => acc + (TEAM_MEMBERS.find(t => t.id === tid)?.cost || 0), 0);
      const actionsCost = Math.max(0, currentCosts - toolsCost - hrCost);

      const mktRatio = Math.max(0.1, Number((actionsCost / totalSpent).toFixed(2)));
      const opsRatio = Math.max(0.1, Number((toolsCost / totalSpent).toFixed(2)));
      const hrRatio = Math.max(0.05, Number((hrCost / totalSpent).toFixed(2)));
      const remainingRatio = Math.max(0.05, Number((1 - mktRatio - opsRatio - hrRatio).toFixed(2)));

      const nextSnapshot: MonthlyMetricSnapshot = {
        month: completedTurn + 1,
        grossRevenue: grossRev,
        revenueBreakdown: {
          baselineOrganic: baselineOrg,
          marketingCampaigns: campaignRev,
          upsellCrossSell: upsellRev,
          oneTimeInjections: companyInjection
        },
        startingBudget: gameState.budget,
        budgetAddedByCompany: companyInjection,
        budgetGeneratedByRevenue: reinvestedBudget,
        endingBudget: remainingBudget,
        budgetAllocationRatio: {
          MARKETING: mktRatio,
          OPERATIONS: opsRatio,
          HR: hrRatio,
          FINANCE: Number((remainingRatio / 2).toFixed(2)),
          STRATEGY: Number((remainingRatio / 2).toFixed(2))
        },
        teamBurnout: teamStress,
        cac: Math.round(currentCosts / Math.max(1, leads)),
        csat: Math.min(96, Math.max(70, Math.round(84 + (simMetrics.conversion_rate * 100) - (teamStress * 0.12))))
      };

      setReviewSnapshots(prev => {
        const filtered = prev.filter(s => s.month !== nextSnapshot.month);
        return [...filtered, nextSnapshot];
      });

      // Audit logs for actions & tools selected this turn
      const newAuditEntries: ActionAuditLog[] = selectedActions.map(aId => {
        const action = allAvailableActions.find(a => a.id === aId);
        const category = AnalyticsEngine.categorizeAction(aId);
        return {
          month: completedTurn + 1,
          actionId: aId,
          category,
          label: action?.name || aId,
          cost: action?.cost || 0,
          intendedGoal: `Deploy ${action?.name || 'action'} to capture target audience demand and lift conversions.`,
          actualImpactSummary: `Contributed to ${leads} qualified leads and $${grossRev.toLocaleString()} gross revenue.`,
          tradeOffObserved: (action?.cost && action.cost > 0)
            ? `Allocated $${action.cost}/mo from reserves, requiring high conversion velocity.`
            : `Consumed ${action?.baseHours || 5} focus hours, constraining alternative channel tests.`
        };
      });

      selectedTools.forEach(tId => {
        const tool = TOOLS.find(t => t.id === tId);
        newAuditEntries.push({
          month: completedTurn + 1,
          actionId: tId,
          category: 'OPERATIONS',
          label: tool?.name || tId,
          cost: tool?.cost || 0,
          intendedGoal: `Improve workflow leverage via ${tool?.name || tId}.`,
          actualImpactSummary: `Reduced focus hour requirements by ${Math.round((tool?.hoursReduction || 0.3) * 100)}% on matched actions.`,
          tradeOffObserved: `Incurred $${tool?.cost || 0}/mo fixed operational overhead against liquid balance.`
        });
      });

      // Phase 5: Granular per-tactic audit entries from ActionExecutionEngine with Avatar Reaction
      const primaryActiveCampaign = campaigns.find(c => c.status === 'ACTIVE') || campaigns[0];
      const tacticalSimResults = ActionExecutionEngine.executeMonthlyActions({
        actions: businessActions,
        campaign: primaryActiveCampaign,
        campaigns: campaigns,
        team: actionEmployees,
        tools: systemTools,
        manager: managerProfile,
        avatars: statefulAvatars,
        offers: catalog
      });

      if (tacticalSimResults.updatedAvatars && tacticalSimResults.updatedAvatars.length > 0) {
        setStatefulAvatars(tacticalSimResults.updatedAvatars);
      }

      const targetAvatar = statefulAvatars.find(a => 
        a.id === primaryActiveCampaign?.targetSegmentId ||
        (primaryActiveCampaign?.targetSegmentId === 'b2b' && a.id === 'ENTERPRISE_CFO') ||
        (primaryActiveCampaign?.targetSegmentId === 'gen_z' && a.id === 'DEV_EARLY_ADOPTER')
      );
      const avatarReaction = targetAvatar ? tacticalSimResults.avatarReactions?.[targetAvatar.id] : undefined;

      const tacticAuditEntries: ActionAuditLog[] = tacticalSimResults.actionResults
        .filter(res => res.focusSpent > 0 || res.employeeCount > 0 || (res.cost && res.cost > 0))
        .map(res => {
          const avatarDiagnostic = avatarReaction 
            ? ` | Audience: Trust ${(avatarReaction.updatedState.brandTrust * 100).toFixed(0)}%, Fatigue ${(avatarReaction.updatedState.adFatigue * 100).toFixed(0)}% (${avatarReaction.effectiveConversionMultiplier.toFixed(2)}x elasticity)`
            : '';

          return {
            month: completedTurn + 1,
            actionId: res.actionId,
            category: (res.category as any) || 'MARKETING',
            label: res.actionName,
            cost: res.cost || 0,
            tacticId: res.actionId,
            tacticName: res.actionName,
            intendedGoal: `Drive ${res.targetChannel} growth for ${primaryActiveCampaign?.name || 'Active Campaign'}`,
            actualImpact: `${res.generatedLeads} MQLs generated ($${res.generatedRevenue.toLocaleString()} revenue)`,
            actualImpactSummary: `${res.generatedLeads} MQLs generated ($${res.generatedRevenue.toLocaleString()} revenue)`,
            efficiencyDiagnostic: (res.staffBonusApplied
              ? `${res.staffName || 'Elena Vance'} provided +25% specialization velocity. Tool ${res.toolName || 'Automation'} saved ${res.savedFocusHours} MFP.`
              : `Standard output. No specialized staff assigned.`) + avatarDiagnostic,
            tradeOffObserved: res.staffBonusApplied
              ? `${res.staffName || 'Elena Vance'} provided +25% specialization velocity. Tool ${res.toolName || 'Automation'} saved ${res.savedFocusHours} MFP.`
              : `Standard output. No specialized staff assigned.`,
            alignmentScore: res.isAlignedWithCampaign ? '100% Aligned (+20% Output Multiplier)' : 'Unaligned (Base Rate)'
          };
        });

      const allNewAuditLogs = [...newAuditEntries, ...tacticAuditEntries];
      if (allNewAuditLogs.length > 0) {
        setReviewActionLogs(prev => [...prev, ...allNewAuditLogs]);
      }

      // Archive completed in-platform objectives upon advancing the simulation turn
      const currentConfig = MONTHLY_GOALS[completedTurn] || MONTHLY_GOALS[1];
      const justCompleted = currentConfig.objectives.filter(isObjectiveCompleted);
      if (justCompleted.length > 0) {
        setArchivedObjectives(prev => {
          const existingIds = new Set(prev.map(o => o.id));
          const newItems = justCompleted.filter(o => !existingIds.has(o.id));
          return [...prev, ...newItems];
        });
      }

      // Progressively uncover next buyer personas in Segmentation
      const activeSegKey = selectedSegments[0] || 'millennials';
      setUncoveredPersonaIds(prev => ({
        ...prev,
        [`persona_${activeSegKey}_1`]: true,
        [`persona_${activeSegKey}_2`]: completedTurn >= 2
      }));

      // Advance Active Learning Goal progress (simulations cycle counter & tied condition verification)
      setGoalProgressMap(prev => {
        const goalId = activeLearningGoalId;
        const currentRoleGoals = ROLE_SPECIALIZATIONS[playerRole]?.goals || [];
        const goalDef = currentRoleGoals.find(g => g.id === goalId);
        const reqSims = goalDef?.requiredSimulations || 8;
        const prevProgress = prev[goalId] || {
          simulationsCompleted: 0,
          requiredSimulations: reqSims,
          isCompleted: false,
          conditionMet: false
        };

        const nextCount = prevProgress.simulationsCompleted + 1;
        const conditionSatisfied = isObjectiveCompleted({ id: goalId });
        const nowCompleted = nextCount >= reqSims && conditionSatisfied;

        const updated = {
          ...prev,
          [goalId]: {
            simulationsCompleted: nextCount,
            requiredSimulations: reqSims,
            conditionMet: conditionSatisfied,
            isCompleted: nowCompleted || prevProgress.isCompleted
          }
        };

        try {
          localStorage.setItem('applet_goal_progress_map', JSON.stringify(updated));
        } catch {}

        return updated;
      });

      // Hidden Critical Chance Engine Dice Roll for Active Core Team Members
      const turnBreakthroughs: BreakthroughEvent[] = [];
      (Object.values(teamDossiers) as TeamMemberDossier[]).forEach(member => {
        const perf = calculateEmployeePerformanceMetrics(member);
        const roll = Math.random();
        if (roll < perf.totalChance) {
          turnBreakthroughs.push({
            turn: completedTurn + 1,
            employeeId: member.id,
            employeeName: member.name,
            tacticName: member.activeFocusTactic,
            message: `CRITICAL BREAKTHROUGH: ${member.name} scored an exceptional 10/10 deliverable breakthrough on "${member.activeFocusTactic}"! Output velocity boosted with +35% bonus conversions.`,
            qualityScore: 10.0,
            bonusMultiplier: 1.35
          });
        }
      });
      if (turnBreakthroughs.length > 0) {
        setBreakthroughToasts(prev => [...turnBreakthroughs, ...prev].slice(0, 5));
      }
      
      setGameState(prev => {
        const statPointsEarned = data.simulation_results.gamification.stat_points_available || 0;
        
        return {
          ...prev,
          budget: data.simulation_results.resource_state.remaining_budget,
          stress: Math.max(0, Math.min(100, data.simulation_results.resource_state.stress_index)),
          xp: prev.xp + data.simulation_results.gamification.xp_earned,
          turn: prev.turn + 1,
          unallocatedStats: prev.unallocatedStats + statPointsEarned,
          kpis: {
            ...prev.kpis,
            revenue: data.simulation_results.metrics.total_revenue,
            mqls: data.simulation_results.metrics.leads_generated,
          }
        };
      });
    } catch (error) {
      console.error(error);
      setSimError('Simulation failed: AI Rate Limit or Backend Error. Please try again in 30 seconds.');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (id: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter(x => x !== id));
    } else {
      setList([...list, id]);
    }
  };

  const handleToggleSimplifiedMode = () => {
    setIsSimplifiedMode(prev => {
      const nextVal = !prev;
      if (nextVal) {
        // Enforce single active offer
        const activeOffers = catalog.filter(c => c.isActive);
        if (activeOffers.length > 1) {
          setCatalog(catalog.map(c => ({ ...c, isActive: c.id === activeOffers[0].id })));
        } else if (activeOffers.length === 0 && catalog.length > 0) {
          setCatalog(catalog.map((c, idx) => ({ ...c, isActive: idx === 0 })));
        }
        // Enforce single target generation
        if (selectedSegments.length > 1) {
          setSelectedSegments([selectedSegments[0] || 'millennials']);
        }
        // Enforce single active campaign
        setCampaigns(cList => {
          let hasFoundActive = false;
          return cList.map(c => {
            if (c.status === 'ACTIVE') {
              if (!hasFoundActive) {
                hasFoundActive = true;
                return c;
              }
              return { ...c, status: 'STANDBY' as const };
            }
            return c;
          });
        });
      }
      return nextVal;
    });
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[240px_1fr_320px] h-screen w-full bg-[var(--bg)] text-[var(--ink)] font-sans overflow-hidden">
      
      {/* Mobile/Tablet Top Responsive Header */}
      <ResponsiveHeader
        onOpenNavDrawer={() => setIsNavDrawerOpen(true)}
        onOpenKpiDrawer={() => setIsKpiDrawerOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        gameState={gameState}
        onSimulate={handleSimulate}
        canSimulate={canSimulate}
        loading={loading}
      />

      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex bg-[var(--surface)] border-r-2 border-[var(--border)] flex-col justify-between p-6 overflow-y-auto">
        <div className="flex flex-col">
          <div className="pb-4 flex items-center justify-between">
            <div>
              <div className="bg-[var(--ink)] text-white px-2 py-1 rounded-md font-poppins font-extrabold italic text-xl inline-block">REKNACK</div>
              <p className="text-[0.65rem] font-extrabold opacity-60 mt-1 tracking-wider uppercase">MARKETING SIM V2.4</p>
            </div>
            {/* Gear Icon button to open Simulation Settings Modal */}
            <button
              onClick={() => setIsSettingsModalOpen(true)}
              title="Simulation Configurations & Career Specialization"
              className="p-2.5 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--accent-soft)] hover:border-[var(--accent)] text-[var(--ink)] transition-all shadow-2xs group flex items-center gap-1.5"
            >
              <Settings size={18} className="text-[var(--accent)] group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </div>

          {/* Compact Simulation Config Quick Chip (Clickable to open settings modal without taking tab space) */}
          <button
            onClick={() => setIsSettingsModalOpen(true)}
            className="mb-4 w-full py-2 px-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 transition-all flex items-center justify-between text-left group shadow-2xs"
            title="Open Simulation Base Configurations & Mode Settings"
          >
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isSimplifiedMode ? 'bg-[#429E69] animate-pulse' : 'bg-[#183A27]'}`} />
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-[var(--ink)] leading-none">
                  {isSimplifiedMode ? 'Simplified' : 'Standard'} · {ROLE_SPECIALIZATIONS[playerRole].shortTitle}
                </span>
                <span className="text-[9px] text-[var(--ink-muted)] font-mono mt-0.5">
                  Base Configurations ⚙
                </span>
              </div>
            </div>
            <Settings size={14} className="text-[var(--accent)] group-hover:rotate-45 transition-transform" />
          </button>

          <nav className="flex flex-col gap-2">
            {TABS.map(tab => {
              const isActive = activeTab === tab;
              const hasWarning = tab === 'Review' && (!isUsingFocusHours || gameState.budget < currentCosts);
              return (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-[0.85rem] transition-all relative ${
                    isActive 
                      ? 'bg-[var(--accent)] text-white shadow-[0_4px_12px_rgba(66,158,105,0.3)]' 
                      : 'text-[var(--ink)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {tab}
                  {hasWarning && <span className="w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse ml-auto"></span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="pt-4">
          <div className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Experience Level {Math.floor(gameState.xp / 1000) + 1}</div>
          <div className="h-2.5 bg-[var(--border)] rounded-full mt-3 relative overflow-hidden">
            <div className="absolute h-full bg-[var(--accent-vivid)] left-0 top-0 transition-all duration-500" style={{ width: `${Math.min(100, ((gameState.xp % 1000) / 1000) * 100)}%` }}></div>
          </div>
          <div className="text-[0.6rem] mt-1 font-bold">{gameState.xp % 1000} / 1000 XP</div>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 pb-28 lg:pb-10 bg-[radial-gradient(circle_at_top_right,var(--accent-soft)_0%,transparent_40%)] relative">
        {/* GROWTH ANALYTICS ENGINE (FIVE-PILLAR MATRIX & ATTRIBUTION) */}
        {activeTab === 'Analytics' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <GrowthAnalyticsEngine
              businessActions={businessActions}
              selectedActions={activeTacticIds}
              selectedTools={selectedTools}
              gameState={gameState}
              activeTargetSegment={selectedSegments[0] || 'millennials'}
              prioritizedKpis={prioritizedKpis}
              targetChannelId={targetAnalyticsChannelId}
              onPrioritizeKpi={(channelId, _kpiId, kpiName, kpiValue, channelName) => {
                setPrioritizedKpis(prev => {
                  const updated = {
                    ...prev,
                    [channelId]: { kpiName, kpiValue, channelName }
                  };
                  try {
                    localStorage.setItem('applet_prioritized_kpis', JSON.stringify(updated));
                  } catch {}
                  return updated;
                });
              }}
              onPrioritizeOpportunity={(actionName, leverType, channelName) => {
                setPrioritizedOpportunity({ actionName, leverType, channelName });
              }}
              onNavigateTab={(tabName) => {
                setActiveTab(tabName);
              }}
            />
          </div>
        )}

        {/* BUSINESS TAB */}
        {activeTab === 'Business' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Learning Path Concept Diagnostic Banner */}
            <MarketingConceptBanner
              role={playerRole}
              tab="Business"
              onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
              metrics={{
                grossMarginPct: catalogGrossMarginPct,
                blendedRoas: blendedRoasMetric,
                adFatigueMax: maxAdFatigue
              }}
            />

            {/* Business Header Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl">
              <div>
                <h2 className="text-base font-extrabold text-[var(--ink)] font-poppins flex items-center gap-2">
                  <Briefcase size={18} className="text-[var(--accent)]" />
                  <span>Business Overview & Financial Strategy</span>
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Analyze company context, monthly financial performance, simulation goals, and holistic campaign objectives for the business as a whole.
                </p>
              </div>

              <button
                onClick={() => setActiveTab('Campaign')}
                className="px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-2 shrink-0"
              >
                <Target size={14} />
                <span>Go to Campaign & Lead Engine Canvas</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Business Context & Description */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                  <Target size={16} /> Business Context
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">Define the core business you are running in this simulation. The AI engine will adjust market responses based on this product/service.</p>
                <textarea 
                  className="w-full h-32 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] text-[var(--ink)] text-sm p-4 focus:outline-none focus:border-[#429E69] transition-colors resize-none"
                  value={businessPrompt}
                  onChange={e => setBusinessPrompt(e.target.value)}
                  placeholder="e.g. A B2B SaaS platform for remote teams..."
                />
              </div>
                </div>

                  {/* KPIs & Goals - Full Width Stacked Architecture */}
                  <div className="space-y-6">
                    {/* 1. Current Executive KPIs (Full Width Card Above Goals) */}
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                        <div>
                          <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                            <Activity size={16} className="text-[var(--accent)]" />
                            <span>Current Executive KPIs (Month {gameState.turn - 1})</span>
                          </h4>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                            Holistic financial metrics and real-time prioritized channel KPIs synced directly from Analytics.
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                          Month {gameState.turn} Operations
                        </span>
                      </div>

                      {/* Primary Executive Stats Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        <div className="p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                          <span className="text-xs text-[var(--ink-muted)] uppercase font-bold block">Gross Revenue</span>
                          <span className="text-base sm:text-lg font-mono font-black text-[var(--accent-vivid)] block mt-0.5">
                            ${gameState.kpis.revenue.toLocaleString()}
                          </span>
                          <span className="text-xs text-[#183A27] font-bold block mt-0.5">+18% MoM Target</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                          <span className="text-xs text-[var(--ink-muted)] uppercase font-bold block">MQLs Generated</span>
                          <span className="text-base sm:text-lg font-mono font-black text-[#429E69] block mt-0.5">
                            {gameState.kpis.mqls} Leads
                          </span>
                          <span className="text-xs text-[#183A27] font-bold block mt-0.5">Qualified Inbound</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                          <span className="text-xs text-[var(--ink-muted)] uppercase font-bold block">Team Satisfaction</span>
                          <span className="text-base sm:text-lg font-mono font-black text-[#183A27] block mt-0.5">
                            {gameState.kpis.satisfaction}/100
                          </span>
                          <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Workforce Morale</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                          <span className="text-xs text-[var(--ink-muted)] uppercase font-bold block">Team Stress Index</span>
                          <span className={`text-base sm:text-lg font-mono font-black block mt-0.5 ${gameState.stress > 60 ? 'text-[#183A27] underline decoration-2' : 'text-[#2D6A4F]'}`}>
                            {gameState.stress}%
                          </span>
                          <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Fatigue Ceiling &lt;50%</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                          <span className="text-xs text-[var(--ink-muted)] uppercase font-bold block">Discretionary Runway</span>
                          <span className="text-base sm:text-lg font-mono font-black text-[#2D6A4F] block mt-0.5">
                            ${gameState.budget.toLocaleString()}
                          </span>
                          <span className="text-xs text-[var(--ink-muted)] block mt-0.5">Available Cash</span>
                        </div>
                      </div>

                      {/* Prioritized Channel KPIs from Analytics Section */}
                      <div className="pt-2 border-t border-[var(--border)] space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
                            <Target size={14} className="text-[#429E69]" />
                            <span className="uppercase tracking-wider text-xs font-mono">Main Prioritized KPIs (from Analytics Section)</span>
                          </div>
                          <button
                            onClick={() => setActiveTab('Analytics')}
                            className="text-xs font-bold text-[#429E69] hover:text-[#183A27] flex items-center gap-1 self-start sm:self-auto"
                          >
                            <span>Manage in Analytics Matrix</span>
                            <ArrowRight size={11} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                          {Object.entries(prioritizedKpis).map(([channelKey, kpi]: [string, any]) => (
                            <div
                              key={channelKey}
                              className="p-3 rounded-xl bg-[var(--surface-muted)] hover:bg-[#E0F4ED]/40 border border-[#429E69]/30 hover:border-[#429E69] transition-all duration-200 flex flex-col justify-between group/kpicard shadow-xs"
                            >
                              <div>
                                {/* Channel Category Tag & Prioritized Badge */}
                                <div className="flex items-center justify-between gap-1 mb-1.5">
                                  <span className="text-xs font-mono font-bold uppercase text-[var(--ink-muted)] truncate" title={kpi.channelName}>
                                    {kpi.channelName}
                                  </span>
                                  <span className="px-1.5 py-0.5 rounded text-xs font-black bg-[#429E69] text-white shrink-0">
                                    Prioritized
                                  </span>
                                </div>

                                {/* Title of the Prioritized KPI Prominently Presented */}
                                <h5 className="text-xs sm:text-sm font-black text-[var(--ink)] leading-snug line-clamp-2 min-h-[2.5rem]" title={kpi.kpiName}>
                                  {kpi.kpiName}
                                </h5>

                                {/* Hover Details Tab for Number & Metric Details */}
                                <div className="relative mt-2 group/tab">
                                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[var(--canvas)] border border-[#429E69]/30 text-xs font-bold text-[#183A27] cursor-pointer hover:bg-[#E0F4ED] hover:border-[#429E69] transition-colors">
                                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">Benchmark</span>
                                    <span className="font-mono font-black text-xs text-[#183A27] ml-1">
                                      {kpi.kpiValue}
                                    </span>
                                  </div>

                                  {/* Floating Hover Details Tab Popover */}
                                  <div className="absolute left-0 bottom-full mb-1.5 hidden group-hover/tab:block z-30 w-56 p-3 rounded-xl bg-[#183A27] text-white text-xs shadow-xl border border-[#429E69]/40 pointer-events-none animate-in fade-in zoom-in-95">
                                    <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-2">
                                      <span className="text-[11px] font-mono text-[#A3E3C8] uppercase font-bold">Prioritized KPI Details</span>
                                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#429E69] text-white">Active</span>
                                    </div>
                                    <div className="space-y-1.5">
                                      <div>
                                        <span className="text-[11px] text-white/70 block uppercase font-mono">Current Target Benchmark:</span>
                                        <span className="text-base font-mono font-black text-white">{kpi.kpiValue}</span>
                                      </div>
                                      <div>
                                        <span className="text-[11px] text-white/70 block uppercase font-mono">Prioritized Metric:</span>
                                        <span className="text-xs font-medium text-white/95 leading-tight block">{kpi.kpiName}</span>
                                      </div>
                                      <div className="pt-1.5 border-t border-white/10">
                                        <span className="text-[11px] text-[#A3E3C8] block font-mono">Channel: {kpi.channelName}</span>
                                      </div>
                                    </div>
                                    <div className="absolute top-full left-6 -mt-1 border-4 border-transparent border-t-[#183A27]"></div>
                                  </div>
                                </div>
                              </div>

                              {/* Button to Analyze Channel that navigates to specific channel analytics */}
                              <button
                                type="button"
                                onClick={() => handleAnalyzeChannel(channelKey)}
                                className="mt-3 text-xs font-bold uppercase tracking-wider text-[#429E69] hover:text-[#183A27] flex items-center gap-1 group-hover/kpicard:underline transition-colors"
                                title={`Analyze ${kpi.channelName} in Analytics`}
                              >
                                <span>Analyze Channel</span>
                                <ArrowRight size={12} className="transition-transform group-hover/kpicard:translate-x-0.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Prioritized Bottleneck / Opportunity Alert Banner */}
                        {prioritizedOpportunity && (
                          <div className="p-3 rounded-xl bg-[#E0F4ED] border-2 border-[#429E69]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 animate-in fade-in">
                            <div className="flex items-center gap-2">
                              <AlertTriangle size={15} className="text-[#183A27] shrink-0" />
                              <div className="text-xs">
                                <span className="font-extrabold text-[#183A27]">
                                  Prioritized Opportunity to Resolve: {prioritizedOpportunity.actionName}
                                </span>
                                <span className="text-xs text-[#183A27]/80 block">
                                  Channel: <strong>{prioritizedOpportunity.channelName}</strong> • Lever: <em>{prioritizedOpportunity.leverType}</em>. Adjust value prop in Offers, align tactics, or equip tools to eliminate this bottleneck.
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => setActiveTab('Offers')}
                                className="px-2.5 py-1 rounded-lg bg-[#429E69] text-white font-bold text-xs hover:bg-[#2D6A4F] transition-colors"
                              >
                                Adjust Offer
                              </button>
                              <button
                                onClick={() => setActiveTab('Tactics')}
                                className="px-2.5 py-1 rounded-lg bg-[#183A27] text-white font-bold text-xs hover:opacity-90 transition-colors"
                              >
                                Adjust Tactics
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 2. MONTHLY MAIN GOAL & IN-PLATFORM OBJECTIVES (Full Width Card Below Current KPIs) */}
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5 space-y-4">
                      {(() => {
                        const currentGoalConfig = MONTHLY_GOALS[gameState.turn] || MONTHLY_GOALS[1];
                        const primaryActiveCampaign = campaigns.find(c => c.status === 'ACTIVE') || campaigns[0];

                        return (
                          <div className="space-y-4">
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                              <div>
                                <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-1.5">
                                  <Award size={15} className="text-[#429E69]" />
                                  <span>Month {gameState.turn} Goals & Objectives</span>
                                </h4>
                                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                                  Main goals unlock post-simulation rewards; in-platform objectives grant instant operational discounts and perks.
                                </p>
                              </div>
                              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                                {currentGoalConfig.objectives.filter(isObjectiveCompleted).length} / {currentGoalConfig.objectives.length} Objectives Done
                              </span>
                            </div>

                            {/* Section 1: Main Simulation Goal */}
                            <div className="p-4 rounded-xl border-2 border-[#429E69]/30 bg-[#E0F4ED]/50 space-y-3">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#183A27] text-white uppercase">
                                      Simulation Result Goal
                                    </span>
                                    <h5 className="text-xs font-extrabold text-[var(--ink)]">
                                      {currentGoalConfig.mainGoal.title}
                                    </h5>
                                  </div>
                                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                                    {currentGoalConfig.mainGoal.description}
                                  </p>
                                </div>
                                <div className="shrink-0 text-right">
                                  <div className="text-xs font-mono font-bold text-[#183A27]">
                                    Target: ${currentGoalConfig.mainGoal.targetRevenue.toLocaleString()} Rev • &lt;{currentGoalConfig.mainGoal.targetStressMax}% Stress
                                  </div>
                                  <span className="text-xs text-[var(--ink-muted)] font-mono block">
                                    Evaluated in Simulation Run
                                  </span>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-[#429E69]/20">
                                <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                                  <Gift size={12} className="text-[#183A27]" />
                                  <span>Goal Completion Rewards:</span>
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                  {currentGoalConfig.mainGoal.rewards.map((rew, rIdx) => (
                                    <div key={rIdx} className="p-2 rounded-lg bg-[var(--surface)] border border-[#429E69]/20 space-y-0.5">
                                      <span className="text-xs font-bold text-[var(--ink)] block">
                                        {rew.label}
                                      </span>
                                      <p className="text-xs text-[var(--ink-muted)] line-clamp-2">
                                        {rew.description}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Section 2: In-Platform Monthly Objectives (All General & Team Objectives) */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
                                  In-Platform Monthly Action Objectives (Complete inside workspace)
                                </span>
                                <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                                  General & Diagnostic Objectives
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                {currentGoalConfig.objectives.map(obj => {
                                  const done = isObjectiveCompleted(obj);
                                  return (
                                    <div
                                      key={obj.id}
                                      className={`p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between space-y-2.5 ${
                                        done
                                          ? 'bg-emerald-500/10 border-emerald-500/50 shadow-xs'
                                          : 'bg-[var(--surface)] border-[var(--border)]'
                                      }`}
                                    >
                                      <div className="space-y-1.5">
                                        <div className="flex items-center justify-between gap-1">
                                          <div className="flex items-center gap-1.5 min-w-0">
                                            <span className="text-xs font-mono uppercase font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30 shrink-0">
                                              {obj.category}
                                            </span>
                                            <span className="text-xs font-bold text-[var(--ink)] truncate">
                                              {obj.title}
                                            </span>
                                          </div>
                                          <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold flex items-center gap-1 shrink-0 ${
                                            done ? 'bg-[#429E69] text-white' : 'bg-slate-200 text-slate-700'
                                          }`}>
                                            {done ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                            {done ? 'Completed' : 'In Progress'}
                                          </span>
                                        </div>
                                        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                                          {obj.description}
                                        </p>
                                      </div>

                                      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px]">
                                        <span className="text-[9px] text-[var(--ink-muted)] font-mono">
                                          Reward: <strong className="text-emerald-800 font-bold">{obj.reward.label}</strong>
                                        </span>
                                        <span className="text-[9px] text-[var(--ink-muted)] text-right">
                                          {obj.reward.description}
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Section 3: Archived & Mastered Objectives */}
                            {archivedObjectives.length > 0 && (
                              <div className="p-3 bg-[var(--surface-muted)] border border-[var(--border)] rounded-xl space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1.5">
                                    <CheckCircle2 size={13} className="text-emerald-600" />
                                    <span>Archived & Mastered Objectives ({archivedObjectives.length})</span>
                                  </span>
                                  <span className="text-[9px] font-mono text-emerald-700 font-bold">
                                    Saved in Progression History
                                  </span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  {archivedObjectives.map((archObj, aIdx) => (
                                    <div key={aIdx} className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs flex items-center justify-between gap-2">
                                      <span className="font-semibold text-[var(--ink)] truncate">{archObj.title}</span>
                                      <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-emerald-100 text-emerald-800 shrink-0">
                                        Archived
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Campaign Strategic Objectives (Integrated to Business Section as a Whole) */}
                            <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                  <Target size={14} className="text-emerald-600" />
                                  <span className="text-[10px] font-bold text-[var(--ink)] uppercase tracking-wider">
                                    Campaign Strategic Objectives (Business Section as a Whole)
                                  </span>
                                </div>
                                <button
                                  onClick={() => setActiveTab('Campaign')}
                                  className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 underline flex items-center gap-1"
                                >
                                  <span>Manage in Campaign Tab</span>
                                  <ArrowRight size={10} />
                                </button>
                              </div>
                              <p className="text-[10px] text-[var(--ink-muted)]">
                                Objectives established in your active campaigns roll up directly into overall business revenue, MQL pipelines, and customer acquisition.
                              </p>

                              <div className="space-y-2">
                                {campaigns.filter(c => c.status === 'ACTIVE').map(camp => {
                                  const campProj = calculateCampaignProjections(camp, businessActions, actionEmployees, systemTools, campaigns, statefulAvatars, catalog, phase2Config, phase3Config, phase4Config);
                                  return (
                                    <div
                                      key={camp.id}
                                      className="p-3 bg-[var(--surface-muted)] border-2 border-emerald-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                                    >
                                      <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                          <span className="text-xs font-bold text-[var(--ink)]">{camp.name}</span>
                                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] font-bold uppercase">
                                            {camp.channel}
                                          </span>
                                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/30">
                                            ACTIVE CAMPAIGN
                                          </span>
                                        </div>
                                        <p className="text-xs text-[var(--ink)] font-medium flex items-center gap-1.5">
                                          <Award size={12} className="text-[#429E69] shrink-0" />
                                          <span>{camp.objective}</span>
                                        </p>
                                      </div>

                                      <div className="text-right shrink-0">
                                        <span className="text-[10px] font-mono font-bold text-emerald-700 block">
                                          {campProj.expectedLeads} MQLs
                                        </span>
                                        <span className="text-[9px] text-[var(--ink-muted)] block">
                                          Budget: ${camp.budget}/mo
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })}

                                {campaigns.filter(c => c.status === 'ACTIVE').length === 0 && (
                                  <div className="p-3 text-center bg-[var(--surface-muted)] border border-dashed border-[var(--border)] rounded-xl text-xs text-[var(--ink-muted)]">
                                    No active campaign objectives set. Activate a campaign in the Campaign tab to add objectives to the business as a whole.
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Revenue & Conversion Rate Line Chart */}
                  <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">Revenue & Conversion Trajectory</h4>
                        <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">Hover over any point along the line to inspect specific monthly figures</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#429E69]"></span> Revenue ($)
                        </span>
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span> Conversion Rate (%)
                        </span>
                      </div>
                    </div>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 10, right: 15, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                          <XAxis 
                            dataKey="name" 
                            tickLine={false} 
                            axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                            tick={{ fontSize: 11, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                          />
                          <YAxis 
                            yAxisId="revenue"
                            orientation="left"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                          />
                          <YAxis 
                            yAxisId="conversionRate"
                            orientation="right"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: '#2563EB', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip 
                            content={<MonthlyMetricsTooltip />} 
                            cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                          />
                          <Line 
                            yAxisId="revenue"
                            type="monotone" 
                            dataKey="revenue" 
                            name="Revenue"
                            stroke="#429E69" 
                            strokeWidth={3} 
                            dot={{ r: 4, fill: '#429E69', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                          <Line 
                            yAxisId="conversionRate"
                            type="monotone" 
                            dataKey="conversionRate" 
                            name="Conversion Rate"
                            stroke="#2563EB" 
                            strokeWidth={2.5} 
                            strokeDasharray="5 3"
                            dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* MONTHLY STRATEGIC & OPERATIONAL LIMITATIONS (ACTIVE STARTING MONTH 2) */}
                  <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle size={16} className="text-[#183A27]" />
                          <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider font-poppins">
                            Monthly Operational & Market Limitations
                          </h4>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          Headwinds, compliance rules, and resource constraints that challenge operations starting in Month 2.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                        {gameState.turn < 2 ? 'Staged for Month 2 • Preview Only' : 'Month 2 Active Headwinds'}
                      </span>
                    </div>

                    <div className="p-3 bg-[#E0F4ED]/50 border border-[#429E69]/30 rounded-xl text-xs text-[#183A27] flex items-start gap-2.5">
                      <AlertCircle size={15} className="text-[#183A27] shrink-0 mt-0.5" />
                      <div className="leading-relaxed text-xs">
                        <strong className="font-bold">Preview Notice:</strong> These constraints are displayed for forward strategic planning. They highlight upcoming hurdles you will face from Month 2 onwards, but do not affect backend calculations for this round.
                      </div>
                    </div>

                    {/* Single Active Monthly Limitation (Changes Month to Month) */}
                    {(() => {
                      const lim = getActiveMonthlyLimitation(gameState.turn);
                      return (
                        <div className="p-4 rounded-xl border-2 border-[#429E69]/30 bg-[var(--surface-muted)] space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-[var(--ink)]">
                                {lim.title}
                              </span>
                              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                                Category: {lim.category} • {lim.severity} Severity
                              </span>
                            </div>
                            <span className="text-xs font-mono text-[var(--ink-muted)]">
                              Monthly Rotation Active (Month {gameState.turn})
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="space-y-1">
                              <span className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
                                Operational Limitation Context:
                              </span>
                              <p className="text-xs text-[var(--ink)] leading-relaxed">
                                {lim.shortDesc}
                              </p>
                              <p className="text-xs text-[var(--ink-muted)] mt-1 italic">
                                {lim.detailedImpact}
                              </p>
                            </div>
                            <div className="p-3 rounded-lg bg-[#E0F4ED]/40 border border-[#429E69]/20 space-y-1 flex flex-col justify-center">
                              <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider block">
                                Strategic Mitigation Advice:
                              </span>
                              <p className="text-xs text-[#183A27] leading-relaxed">
                                {lim.mitigationTip}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
          )}

              {/* TEAM TAB (Combined Team, Stats & Talent Operations) */}
              {activeTab === 'Team' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Team & Talent Operations</h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">
                      Two-tiered talent management: 3-second glanceable HUD vitals with deep-dive executive dossiers for burnout prevention and high-performance leverage.
                    </p>
                  </div>

                  {/* Breakthrough Narrative Toast Banner */}
                  {breakthroughToasts.length > 0 && (
                    <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                      {breakthroughToasts.slice(0, 2).map((toast, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-[#183A27] border-2 border-[#429E69]/50 shadow-[0_8px_0_rgba(24,58,39,0.25)] flex items-start justify-between gap-3 text-white"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-xl bg-[#429E69]/20 border border-[#429E69]/40 flex items-center justify-center text-[#E0F4ED] shrink-0">
                              <Sparkles size={16} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-black uppercase text-[#E0F4ED] bg-[#429E69]/30 px-2 py-0.5 rounded border border-[#429E69]/40">
                                  Turn {toast.turn} Breakthrough
                                </span>
                                <span className="text-xs font-black text-[#E0F4ED]">
                                  10/10 Peak Quality (+35% Conversions)
                                </span>
                              </div>
                              <p className="text-xs text-white/90 font-medium mt-1 leading-relaxed">
                                {toast.message}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setBreakthroughToasts(prev => prev.filter((_, i) => i !== idx))}
                            className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 1. FOUNDER & TEAM-AUGMENTED STATS (HORIZONTAL FORMAT) */}
                  <div className="p-4 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <Activity size={15} className="text-[var(--accent)]" />
                          <span>Founder & Team-Augmented Stats</span>
                        </h4>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          Base points earned from milestones and active recall prompts (max 20). Team members inject operational bonuses.
                        </p>
                      </div>
                      <div className="text-xs font-bold text-[var(--ink-muted)] bg-[var(--canvas)] px-3 py-1.5 rounded-xl border border-[var(--border)] self-start sm:self-auto flex items-center gap-1.5">
                        <span>Unallocated Points:</span>
                        <span className="text-[var(--accent)] font-black text-sm">{gameState.unallocatedStats}</span>
                      </div>
                    </div>

                    {/* Horizontal 4-Column Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {Object.entries(stats).map(([k, v]) => {
                        const key = k as 'strategy' | 'technical' | 'creativity' | 'persuasion';
                        const val = v as number;
                        const descriptions: Record<'strategy' | 'technical' | 'creativity' | 'persuasion', string> = {
                          strategy: 'Funnel design, pricing models, positioning, market analysis.',
                          technical: 'CRM setup, tag management, web lead capture, analytics.',
                          creativity: 'Copywriting, video assets, hooks, creative angles.',
                          persuasion: 'Sales scripts, email resonance, negotiation, conversion.'
                        };
                        const bonus = (effectiveStats[key] || 0) - val;
                        const effectiveTotal = val + bonus;
                        const progressPercent = Math.min(100, Math.round((val / 20) * 100));

                        return (
                          <div
                            key={key}
                            className="p-3.5 bg-[var(--canvas)] rounded-xl border border-[var(--border)] flex flex-col justify-between relative overflow-hidden"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-xs font-black uppercase text-[var(--ink)] tracking-wider">
                                  {key}
                                </span>
                                {bonus > 0 ? (
                                  <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                                    +{bonus} Bonus
                                  </span>
                                ) : (
                                  val >= 20 && (
                                    <span className="text-xs font-black px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                                      MAX
                                    </span>
                                  )
                                )}
                              </div>
                              <p className="text-xs text-[var(--ink-muted)] leading-tight mb-2">
                                {descriptions[key]}
                              </p>
                              
                              {/* Progress bar */}
                              <div className="w-full h-1.5 bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)] mb-2">
                                <div
                                  className="h-full bg-[var(--accent)] rounded-full transition-all duration-300"
                                  style={{ width: `${progressPercent}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                              <div>
                                <span className="text-base font-black font-mono text-[var(--ink)] block leading-none">
                                  {effectiveTotal}
                                </span>
                                <span className="text-xs text-[var(--ink-muted)] block mt-0.5">
                                  Base: {val} / 20
                                </span>
                              </div>
                              <button
                                onClick={() => updateStat(key as any)}
                                disabled={gameState.unallocatedStats <= 0 || val >= 20}
                                title={val >= 20 ? 'Max base reached' : gameState.unallocatedStats <= 0 ? 'No unallocated points' : 'Allocate +1 point'}
                                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs transition-colors ${
                                  gameState.unallocatedStats > 0 && val < 20
                                    ? 'bg-[var(--accent)] text-white shadow-xs hover:bg-[#2D6A4F]'
                                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)] cursor-not-allowed opacity-50'
                                }`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SECTION 2: PERMANENT SALARIED CORE TEAM (TABLE VIEW) */}
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <Users size={14} className="text-[var(--accent)]" />
                          <span>Permanent Salaried Core Team</span>
                        </h4>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          Minimalist table view. Click any member to expand their dossier for workload allocations, 1-on-1 discovery, software tools, and modality.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono text-[var(--ink-muted)] bg-[var(--canvas)] px-2.5 py-1 rounded-xl border border-[var(--border)]">
                          {isSimplifiedMode ? 'Simplified (Elena Vance & Sofia Chen Active)' : 'Full Multi-Department (4 Seats)'}
                        </span>
                      </div>
                    </div>

                    <PermanentHiresTable
                      members={Object.values(teamDossiers) as TeamMemberDossier[]}
                      isSimplifiedMode={isSimplifiedMode}
                      onOpenDossier={(id) => {
                        setHasInspectedDossier(true);
                        setSelectedDossierEmployeeId(id);
                      }}
                    />
                  </div>

                  {/* SECTION 3: ON-DEMAND FREELANCERS & CONTRACTORS */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <UserPlus size={14} className="text-[var(--accent)]" />
                          <span>On-Demand Freelancers (1-Month Sprint Deals)</span>
                        </h4>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          Hire specialists on flexible 1-month retainers to inject +20 focus hours into tactical actions without permanent payroll overhead.
                        </p>
                      </div>
                      <span className="text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2.5 py-1 rounded-lg border border-[#429E69]/30">
                        {gameState.hiredTeam.length} Active Contracts
                      </span>
                    </div>
                    
                    <div className="space-y-3 mt-2">
                      {FREELANCER_TEAM.map((member) => {
                        const isHired = gameState.hiredTeam.includes(member.id);
                        const avatarUrl = (member.id === 'tm_vid_creator' || member.id === 'tm_copywriter') 
                          ? teammate1Url 
                          : teammate2Url;

                        return (
                          <FreelancerGlanceCard
                            key={member.id}
                            member={member}
                            isHired={isHired}
                            avatarUrl={avatarUrl}
                            onToggleHire={handleHireFreelancer}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* SECTION 4: PERMANENT TALENT ACQUISITION (HIRING PIPELINE TABLE LIST) */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <UserPlus size={14} className="text-[var(--accent)]" />
                          <span>Permanent Talent Acquisition & Recruitment Pipeline</span>
                        </h4>
                        <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                          Minimalist pipeline overview. Click any candidate to open full background dossier, fit score, and skill ratings.
                        </p>
                      </div>
                      <span className="text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2.5 py-1 rounded-lg border border-[#429E69]/30">
                        {recruitmentCandidates.filter(c => c.stage === 'HIRED').length} / {recruitmentCandidates.length} Hired
                      </span>
                    </div>

                    <CandidateTableList
                      candidates={recruitmentCandidates}
                      onAdvanceStage={handleAdvanceCandidateStage}
                    />
                  </div>
                </div>
              )}

              {/* OFFERS TAB */}
              {activeTab === 'Offers' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Offers</h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-1">Select your active offer, set promotion budgets, and leverage cross-sells to maximize revenue.</p>
                    </div>
                    {isSimplifiedMode && (
                      <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 text-xs font-bold flex items-center gap-1.5 shrink-0">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        <span>Single Active Offer ({catalog.filter(c => c.isActive).length}/1)</span>
                      </div>
                    )}
                  </div>

                  {/* Learning Path Concept Diagnostic Banner */}
                  <MarketingConceptBanner
                    role={playerRole}
                    tab="Offers"
                    onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
                  />
                  
                  <div className="space-y-3">
                    {catalog.map((item, itemIdx) => (
                      <div key={item.id} className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 transition-all ${item.isActive ? 'bg-emerald-500/10 border-2 border-emerald-500 shadow-md ring-1 ring-emerald-500/30' : 'bg-[var(--surface)] border-2 border-[var(--border)]'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-[var(--ink)]">
                                {item.name}
                              </h4>
                              <span className={`text-xs uppercase px-2 py-0.5 rounded font-bold tracking-wider ${item.type === 'core' ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' : 'bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]'}`}>
                                {item.type}
                              </span>
                              {item.isActive && (
                                <span className="text-xs uppercase px-2 py-0.5 rounded font-bold bg-[#429E69] text-white">
                                  Active Offer
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-[var(--ink-muted)] font-bold block mt-1">{item.seasonality}</span>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <button
                              onClick={() => {
                                setCatalog(catalog.map(c => ({
                                  ...c,
                                  isActive: c.id === item.id ? !item.isActive : false
                                })));
                              }}
                              className={`px-3 py-1 text-xs font-bold uppercase rounded-xl border-2 transition-all ${
                                item.isActive 
                                  ? 'bg-[#429E69] text-white border-[#2D6A4F] shadow-sm' 
                                  : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]'
                              }`}
                            >
                              {item.isActive ? 'Active (Solo)' : 'Activate'}
                            </button>
                            <div className="flex flex-wrap items-center gap-2">
                              <span 
                                style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                                className="text-xs text-[var(--ink-muted)] font-bold uppercase"
                              >
                                Payment Format:
                              </span>
                              <select
                                value={item.pricingModel || (item.price > 500 ? 'project_fixed' : 'recurring_sub')}
                                onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, pricingModel: e.target.value as any } : c))}
                                className="bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs py-1 px-2 focus:outline-none focus:border-[#429E69] font-bold"
                              >
                                <option value="unit_service">Unit / Per-Service Pricing</option>
                                <option value="hourly_rate">Hourly Rate (Time-Based)</option>
                                <option value="project_fixed">Project-Based (Fixed Fee)</option>
                                <option value="recurring_sub">Recurring Subscription</option>
                                <option value="bundle_package">Bundled Packaging (Bundle)</option>
                                <option value="membership">Membership Pricing</option>
                                <option value="retainer">Retainer Fee</option>
                                <option value="usage_based">Pay-As-You-Go (Usage-Based)</option>
                                <option value="performance_based">Pay-per-Result (Performance-Based)</option>
                                <option value="two_part_tariff">Two-Part Tariff</option>
                                <option value="freemium">Freemium Model</option>
                                <option value="tiered_pricing">Tiered Pricing</option>
                              </select>
                              <span 
                                style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                                className="text-xs text-[var(--ink-muted)] font-bold uppercase ml-1"
                              >
                                Price $
                              </span>
                              <input 
                                type="number" 
                                style={itemIdx === 0 ? { fontSize: '16px', lineHeight: '18px', fontWeight: 'bold' } : undefined}
                                className="bg-[var(--surface)] rounded border-2 border-[var(--border)] text-[var(--ink)] text-xs p-1 w-16 text-right focus:outline-none focus:border-[#429E69]"
                                value={item.price}
                                onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, price: parseInt(e.target.value) || 0 } : c))}
                              />
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mb-3">{item.description}</p>
                        
                        <div className="mb-4">
                          <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase mb-2">Market Demand Projection (12 Mo)</h5>
                          <div className="h-16 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={item.demandCurve.map((val, idx) => ({ month: idx + 1, demand: val }))}>
                                <Tooltip 
                                  content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                      return (
                                        <div className="bg-[var(--surface)] p-2 rounded-xl border-2 border-[var(--border)] shadow-md text-[10px] font-sans">
                                          <span className="font-bold text-[var(--ink)]">Month {label}: </span>
                                          <span className="text-[var(--accent)] font-mono font-bold">{payload[0].value}% Demand</span>
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                                <Line type="monotone" dataKey="demand" stroke={item.isActive ? '#34d399' : '#64748b'} strokeWidth={2} dot={false} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {item.improvements && item.improvements.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">Quality Improvements</h5>
                            {item.improvements.map((imp, impIdx) => (
                              <div 
                                key={imp.id} 
                                style={itemIdx === 0 && impIdx === 0 ? { borderRadius: '10px' } : undefined}
                                className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]"
                              >
                                <div>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '12px', fontFamily: 'Verdana' } : undefined}
                                    className={`text-[10px] font-bold ${imp.isUnlocked ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
                                  >
                                    {imp.name}
                                  </span>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '10px' } : undefined}
                                    className="text-[9px] text-[var(--ink-muted)] block"
                                  >
                                    {imp.desc}
                                  </span>
                                </div>
                                <button
                                  disabled={imp.isUnlocked || gameState.budget < imp.cost}
                                  onClick={() => {
                                    setGameState(prev => ({ ...prev, budget: prev.budget - imp.cost }));
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      improvements: c.improvements.map(i => i.id === imp.id ? { ...i, isUnlocked: true } : i)
                                    } : c));
                                  }}
                                  style={itemIdx === 0 && impIdx === 0 ? { fontStyle: 'italic', fontWeight: 'bold', fontFamily: 'Poppins' } : undefined}
                                  className={`px-2 py-1 text-xs font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${imp.isUnlocked ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)] border-[#429E69]/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {imp.isUnlocked ? 'Unlocked' : `Unlock ($${imp.cost})`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.promotions && item.promotions.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-xs font-bold text-[var(--ink-muted)] uppercase">Promotions & Offers</h5>
                            {item.promotions.map(promo => (
                              <div key={promo.id} className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]">
                                <div>
                                  <span className={`text-xs font-bold ${promo.isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}>{promo.name}</span>
                                  <span className="text-xs text-[var(--ink-muted)] block">{promo.desc}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      promotions: c.promotions.map(p => p.id === promo.id ? { ...p, isActive: !p.isActive } : p)
                                    } : c));
                                  }}
                                  className={`px-2 py-1 text-xs font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${promo.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)] border-[#429E69]/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {promo.isActive ? 'Active' : `Activate ($${promo.cost}/mo)`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {item.isActive && (
                          <div 
                            style={itemIdx === 0 ? { borderStyle: 'none' } : undefined}
                            className="pt-3 border-t border-2 border-[var(--border)] flex items-center justify-between"
                          >
                            <label 
                              style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                              className="text-xs font-bold text-[var(--ink-muted)] uppercase"
                            >
                              Promo Budget / Mo ($)
                            </label>
                            <input 
                              type="number" 
                              style={itemIdx === 0 ? { lineHeight: '18px', fontSize: '16px', fontWeight: 'bold', fontStyle: 'normal' } : undefined}
                              className="bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--accent-vivid)] text-sm p-1.5 w-24 text-right focus:outline-none focus:border-[#429E69]"
                              value={item.promoBudget}
                              onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, promoBudget: parseInt(e.target.value) || 0 } : c))}
                            />
                          </div>
                        )}

                        {/* Alex Hormozi $100M Grand Slam Offer Architecture */}
                        <GrandSlamOfferCard 
                          item={item}
                          onUpdateItem={(updated) => {
                            setCatalog(catalog.map(c => c.id === updated.id ? updated : c));
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="bg-[var(--surface)] p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] mt-6">
                    <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3">Add New Offer</h4>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <input 
                          type="text" placeholder="Name" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-[#429E69]"
                          value={newOffer.name} onChange={e => setNewOffer({...newOffer, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <input 
                          type="number" placeholder="Price" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-[#429E69]"
                          value={newOffer.price || ''} onChange={e => setNewOffer({...newOffer, price: parseInt(e.target.value)})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <select 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-[#429E69]"
                        value={newOffer.type} onChange={e => setNewOffer({...newOffer, type: e.target.value as 'core'|'addon'})}
                      >
                        <option value="core">Core Product</option>
                        <option value="addon">Add-on / Upsell</option>
                      </select>
                      <input 
                        type="text" placeholder="Seasonality (e.g. Peak in Q2)" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-[#429E69]"
                        value={newOffer.seasonality} onChange={e => setNewOffer({...newOffer, seasonality: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <input 
                        type="text" placeholder="Description" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-[#429E69]"
                        value={newOffer.description} onChange={e => setNewOffer({...newOffer, description: e.target.value})}
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (newOffer.name && newOffer.price) {
                          setCatalog([...catalog, { ...newOffer, id: Date.now().toString(), isActive: true, promoBudget: 0 } as CatalogItem]);
                          setNewOffer({ name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0 });
                        }
                      }}
                      className="w-full bg-[var(--accent)] hover:bg-[#2D6A4F] text-white border-2 border-[#429E69]/40 font-bold text-xs uppercase py-2.5 rounded-xl transition-colors shadow-xs"
                    >
                      Create Offer
                    </button>
                  </div>
                </div>
              )}

              {/* TARGET MARKET TAB */}
              {activeTab === 'Target Market' && (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Target Market & Segmentation</h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">Focus on your target market persona to align messaging, buyer psychology, and acquisition channels.</p>
                    </div>
                  </div>

                  {/* Learning Path Concept Diagnostic Banner */}
                  <MarketingConceptBanner
                    role={playerRole}
                    tab="Target Market"
                    onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
                  />

                  <div className="grid grid-cols-1 gap-4">
                    {[...SEGMENTS].sort((a, b) => {
                      const aSel = selectedSegments.includes(a.id);
                      const bSel = selectedSegments.includes(b.id);
                      return aSel === bSel ? 0 : aSel ? -1 : 1;
                    }).map((item) => {
                      const isSelected = selectedSegments.includes(item.id);
                      const currentLevel = gameState.insightLevels[item.id] || 1;
                      const subMarkets = SEGMENT_SUB_MARKETS[item.id] || [];

                      if (isSelected) {
                        return (
                          <div 
                            key={item.id} 
                            onClick={() => handleSelectSegment(item.id)}
                            className="p-6 rounded-2xl bg-[#0c1a14] text-white border-2 border-[#429E69] shadow-xl ring-2 ring-[#429E69]/30 cursor-pointer transition-all space-y-4"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2.5">
                                  <h4 className="text-base font-extrabold !text-white font-poppins">{item.name}</h4>
                                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#429E69] text-white flex items-center gap-1">
                                    <CheckCircle2 size={12} /> Active Focus
                                  </span>
                                </div>
                                <p className="text-xs text-white/90 leading-relaxed max-w-2xl">{item.desc}</p>
                              </div>

                              <div className="flex items-center gap-2 bg-[#183A27] border border-[#429E69]/40 px-3 py-1.5 rounded-xl shrink-0">
                                <span className="text-xs text-white/70 font-bold uppercase tracking-wider">Insight LVL</span>
                                <span className="text-xs text-[#A3E3C8] font-black">{currentLevel}</span>
                              </div>
                            </div>
                            
                            {/* High-Contrast Insight Rows */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2">
                              {[1, 2, 3].map(level => {
                                const isUnlocked = currentLevel >= level;
                                return (
                                  <div 
                                    key={level} 
                                    className={`p-3.5 rounded-xl border transition-all flex gap-3 items-start ${
                                      isUnlocked 
                                        ? 'bg-[#183A27] border-[#429E69]/40 text-white shadow-xs' 
                                        : 'bg-[#183A27]/25 border-dashed border-[#429E69]/20 text-white/50 opacity-60'
                                    }`}
                                  >
                                    {isUnlocked ? (
                                      <Unlock size={14} className="text-[#A3E3C8] mt-0.5 shrink-0" />
                                    ) : (
                                      <Lock size={14} className="text-white/40 mt-0.5 shrink-0" />
                                    )}
                                    <div className="flex flex-col">
                                      <span className={`text-xs font-bold uppercase tracking-wider mb-1 font-mono ${isUnlocked ? 'text-[#A3E3C8]' : 'text-white/40'}`}>
                                        {level === 1 ? 'Core Behavior' : level === 2 ? 'Channel Response' : 'Seasonality & Offers'}
                                      </span>
                                      <span className="text-xs text-white/90 leading-relaxed font-normal">
                                        {isUnlocked ? (item as any).insights[level] : 'Reach deeper insight levels in this segment to reveal.'}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* SEGMENTATION (BUYER PERSONAS) */}
                            <div className="pt-3 border-t border-[#429E69]/30 space-y-3">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <div>
                                  <span className="text-xs font-bold uppercase tracking-wider text-[#A3E3C8] flex items-center gap-1.5">
                                    <Sparkles size={13} className="text-[#429E69]" />
                                    <span>Segmentation (Buyer Personas)</span>
                                  </span>
                                  <p className="text-xs text-white/80 mt-0.5">
                                    Relevant buyer personas in this target market. Uncover them as you simulate and complete goals to discover problem-solving keywords.
                                  </p>
                                </div>
                                <span className="text-xs font-mono text-[#A3E3C8] bg-[#183A27] px-2.5 py-0.5 rounded border border-[#429E69]/30 self-start sm:self-auto">
                                  {subMarkets.length} Buyer Personas Mapped
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {subMarkets.map((sub, sIdx) => {
                                  const persona = sub as BuyerPersona;
                                  
                                  // Unlock requirements tied to goals & simulation milestones
                                  const unlockConditions: Record<number, { text: string; check: () => boolean }> = {
                                    0: {
                                      text: 'Default Solo Focus',
                                      check: () => true
                                    },
                                    1: {
                                      text: 'Requires Insight Level 2 or Month 2 Simulation (MQLs ≥ 100)',
                                      check: () => currentLevel >= 2 || gameState.turn >= 2 || gameState.kpis.mqls >= 100
                                    },
                                    2: {
                                      text: 'Requires Insight Level 3 or Month 3 Simulation (Revenue ≥ $50,000)',
                                      check: () => currentLevel >= 3 || gameState.turn >= 3 || gameState.revenue >= 50000
                                    }
                                  };

                                  const condition = unlockConditions[sIdx] || { text: 'Complete goals to unlock', check: () => false };
                                  const requirementMet = condition.check();
                                  const isUncovered = sIdx === 0 || !!uncoveredPersonaIds[persona.id] || requirementMet;

                                  if (!isUncovered) {
                                    return (
                                      <div
                                        key={sIdx}
                                        className="p-4 rounded-xl bg-[#10271c]/70 border-2 border-dashed border-[#429E69]/30 text-white/70 flex flex-col justify-between space-y-3"
                                      >
                                        <div className="space-y-1.5">
                                          <div className="flex items-center justify-between">
                                            <span className="text-xs font-mono uppercase tracking-wider text-white/60">
                                              Persona {sIdx + 1} • Covered
                                            </span>
                                            <Lock size={14} className="text-white/50" />
                                          </div>
                                          <h5 className="text-xs sm:text-sm font-black !text-white leading-snug">
                                            {persona.label}
                                          </h5>
                                          <span className="text-xs font-mono text-[#A3E3C8] block font-bold">
                                            {persona.size} in CRM
                                          </span>

                                          <div className="p-2.5 rounded-lg bg-[#0c1a14] border border-[#429E69]/30 text-xs text-white/80 space-y-1 mt-2">
                                            <span className="text-[11px] font-mono text-[#A3E3C8] uppercase font-bold block">Unlock Condition:</span>
                                            <p className="leading-snug text-white/90">{condition.text}</p>
                                          </div>
                                        </div>

                                        {requirementMet ? (
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setUncoveredPersonaIds(prev => ({ ...prev, [persona.id]: true }));
                                            }}
                                            className="w-full py-2 px-3 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md animate-pulse"
                                          >
                                            <Unlock size={12} />
                                            <span>Unlock Persona (Goal Met!)</span>
                                          </button>
                                        ) : (
                                          <div className="w-full py-2 px-2.5 rounded-lg bg-[#0c1a14] text-white/50 border border-white/10 text-xs font-mono text-center flex items-center justify-center gap-1.5">
                                            <Lock size={12} />
                                            <span>Locked: Complete Goals</span>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  }

                                  return (
                                    <div 
                                      key={sIdx} 
                                      className="p-4 rounded-xl bg-[#183A27] border-2 border-[#429E69] shadow-md flex flex-col justify-between space-y-3 transition-all hover:border-[#A3E3C8]"
                                    >
                                      <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-1">
                                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A3E3C8]">
                                            Uncovered Persona
                                          </span>
                                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#429E69] text-white font-bold">
                                            {persona.priority}
                                          </span>
                                        </div>

                                        <div>
                                          <h5 className="text-xs sm:text-sm font-black !text-white leading-snug">
                                            {persona.label}
                                          </h5>
                                          <span className="text-xs font-mono text-[#A3E3C8] block font-bold mt-0.5">
                                            CRM Share: {persona.size}
                                          </span>
                                        </div>

                                        {/* Core Pain */}
                                        <div className="text-xs text-white bg-[#0c1a14]/80 p-3 rounded-lg border border-[#429E69]/30 space-y-1">
                                          <span className="text-xs font-bold uppercase text-[#E0F4ED] block">
                                            Core Pain Point:
                                          </span>
                                          <p className="leading-relaxed text-white/90">
                                            {persona.corePain}
                                          </p>
                                        </div>
                                      </div>

                                      <div className="space-y-1.5 pt-1 border-t border-[#429E69]/30">
                                        {/* Click to open extra information modal */}
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedPersonaForModal({ persona, segmentName: item.name });
                                          }}
                                          className="w-full py-2 px-3 rounded-lg bg-[#0c1a14] hover:bg-[#10271c] text-[#A3E3C8] hover:text-white border border-[#429E69]/50 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                                          title="View full persona intelligence: positioning, product tie-ins, CRM revenue, seasonality, channels, and customer feedback"
                                        >
                                          <Sparkles size={12} className="text-[#429E69]" />
                                          <span>Deep-Dive Persona Intelligence →</span>
                                        </button>

                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleAddKeywordsToActiveOffer(persona.searchPains);
                                          }}
                                          className="w-full py-1.5 px-2 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm"
                                          title="Directly add these pain keywords into your active offer and campaign!"
                                        >
                                          <Sparkles size={11} />
                                          <span>+ Add Keywords to Active Offer</span>
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      }

                      // Inactive Segment Card (Crisp & High Contrast)
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => handleSelectSegment(item.id)}
                          className="p-5 rounded-2xl bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] hover:border-slate-400 cursor-pointer transition-all space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-[var(--ink)] font-poppins">{item.name}</h4>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                  Inactive (Click to Switch Solo Focus)
                                </span>
                              </div>
                              <p className="text-xs text-[var(--ink-muted)] max-w-2xl">{item.desc}</p>
                            </div>

                            <div className="flex items-center gap-2 bg-[var(--surface-muted)] border border-[var(--border)] px-2.5 py-1 rounded-xl shrink-0">
                              <span className="text-[10px] text-[var(--ink-muted)] font-bold uppercase tracking-wider">Insight LVL</span>
                              <span className="text-xs font-mono font-bold text-[var(--ink)]">{currentLevel}</span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 border-t border-[var(--border)]">
                            {[1, 2, 3].map(level => {
                              const isUnlocked = currentLevel >= level;
                              return (
                                <div 
                                  key={level} 
                                  className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] flex gap-2 items-start text-[var(--ink-muted)]"
                                >
                                  {isUnlocked ? (
                                    <Unlock size={12} className="text-emerald-600 mt-0.5 shrink-0" />
                                  ) : (
                                    <Lock size={12} className="text-slate-400 mt-0.5 shrink-0" />
                                  )}
                                  <div className="flex flex-col">
                                    <span className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-[var(--ink-muted)]">
                                      {level === 1 ? 'Core Behavior' : level === 2 ? 'Channel Response' : 'Seasonality & Offers'}
                                    </span>
                                    <span className="text-[11px] leading-relaxed line-clamp-2 text-[var(--ink-muted)]">
                                      {isUnlocked ? (item as any).insights[level] : 'Reach deeper insight levels to uncover.'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* CAMPAIGN TAB */}
              {activeTab === 'Campaign' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Learning Path Concept Diagnostic Banner */}
                  <MarketingConceptBanner
                    role={playerRole}
                    tab="Campaign"
                    onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
                    metrics={{
                      orphanTacticsCount: orphanTacticsList.length,
                      blendedRoas: blendedRoasMetric
                    }}
                  />

                  {/* Campaign Header & Mode Toggle Bar */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] rounded-2xl">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                          Campaigns & Lead Engine
                        </span>
                        {isSimplifiedMode ? (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                            ⚡ Simplified Mode: 1 Campaign Solo Focus
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#183A27] text-white border border-[#183A27]">
                            🚀 Multi-Campaign Mode Active
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] font-poppins mt-1">
                        {campaignViewMode === 'table' ? 'Campaigns Portfolio & Management' : 'One-Page Lead Engine Framework (Full Canvas)'}
                      </h2>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        {campaignViewMode === 'table'
                          ? 'Review and manage your acquisition campaigns, align specific campaign objectives with business goals, and launch full canvas engines.'
                          : 'Continuous full canvas mode — all 9 cards across Before, During, and After are rendered simultaneously for focused execution.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Clean Top Switcher */}
                      <div className="flex items-center gap-1 p-1 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl shrink-0">
                        <button
                          onClick={() => setCampaignViewMode('table')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                            campaignViewMode === 'table'
                              ? 'bg-[var(--ink)] text-white shadow-xs'
                              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <Briefcase size={14} />
                          <span>Campaigns Table</span>
                        </button>
                        <button
                          onClick={() => {
                            setCampaignInitialPhase('before');
                            setCampaignViewMode('canvas');
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                            campaignViewMode === 'canvas'
                              ? 'bg-[var(--accent)] text-white shadow-xs'
                              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <Layers size={14} />
                          <span>Canvas Mode</span>
                        </button>
                      </div>

                      {campaignViewMode === 'table' && (
                        <button
                          onClick={() => {
                            if (isSimplifiedMode) {
                              setNewCampaignForm(prev => ({
                                ...prev,
                                targetSegmentId: selectedSegments[0] || 'millennials',
                                offerId: catalog.find(c => c.isActive)?.id || catalog[0]?.id || '1'
                              }));
                            }
                            setIsNewCampaignModalOpen(true);
                          }}
                          className="px-3.5 py-2 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5"
                        >
                          <Plus size={14} />
                          <span>New Campaign</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Simplified Mode Notice Banner */}
                  {isSimplifiedMode && (
                    <div className="p-3.5 bg-[#E0F4ED]/60 border-2 border-[#429E69]/40 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Sparkles size={18} className="text-[#429E69] shrink-0" />
                        <div className="text-xs">
                          <span className="font-bold text-[#183A27] block">Simplified Mode Active (Single Target & Single Offer Rule):</span>
                          <span className="text-[#183A27]/80">
                            Only 1 campaign can be running at a time. It focuses on your chosen target segment ({selectedSegments[0] ? selectedSegments[0].toUpperCase() : 'MILLENNIALS'}) and active core offer ({catalog.find(c => c.isActive)?.name || catalog[0]?.name}).
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#183A27] text-white shrink-0 self-start sm:self-auto">
                        1 / 1 Max Active
                      </span>
                    </div>
                  )}

                  {/* VIEW 1: CAMPAIGNS TABLE */}
                  {campaignViewMode === 'table' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      {/* Metric Rollups */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl shadow-xs">
                          <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)] block">Active Campaigns</span>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-xl font-black font-mono text-[var(--ink)]">
                              {campaigns.filter(c => c.status === 'ACTIVE').length}
                            </span>
                            <span className="text-xs text-[var(--ink-muted)]">
                              / {isSimplifiedMode ? '1 (Simplified)' : `${campaigns.length} Total`}
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl shadow-xs">
                          <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)] block">Total Monthly Budget</span>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-xl font-black font-mono text-[#2D6A4F]">
                              ${campaigns.filter(c => c.status === 'ACTIVE').reduce((sum, c) => sum + c.budget, 0)}
                            </span>
                            <span className="text-xs text-[var(--ink-muted)]">/ mo</span>
                          </div>
                        </div>

                        <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl shadow-xs">
                          <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)] block">Est. Monthly MQLs</span>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-xl font-black font-mono text-[#429E69]">
                              {campaigns.filter(c => c.status === 'ACTIVE').length * 60}+
                            </span>
                            <span className="text-xs text-[var(--ink-muted)]">Leads</span>
                          </div>
                        </div>

                        <div className="p-3.5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl shadow-xs">
                          <span className="text-xs font-mono uppercase font-bold text-[var(--ink-muted)] block">Business Objectives</span>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-xl font-black font-mono text-[#183A27]">
                              {campaigns.filter(c => c.status === 'ACTIVE').length}
                            </span>
                            <span className="text-xs text-[var(--ink-muted)]">Integrated to Business</span>
                          </div>
                        </div>
                      </div>

                      {/* Campaigns Table */}
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] overflow-hidden">
                        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Briefcase size={16} className="text-[var(--accent)]" />
                            <h3 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider">
                              Current Campaigns Running
                            </h3>
                          </div>
                          <span className="text-xs text-[var(--ink-muted)] font-mono">
                            Click 'Canvas' to open active campaign details
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[var(--bg)] border-b border-[var(--border)] text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                                <th className="py-3 px-4">Campaign & Channel</th>
                                <th className="py-3 px-4">Target Market</th>
                                <th className="py-3 px-4">Assigned Offer</th>
                                <th className="py-3 px-4">Campaign Objective (Business-Wide)</th>
                                <th className="py-3 px-4">Monthly Budget</th>
                                <th className="py-3 px-4">Expected Impact</th>
                                <th className="py-3 px-4">Status</th>
                                <th className="py-3 px-4 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)] text-xs">
                              {campaigns.map(camp => {
                                const isActive = camp.status === 'ACTIVE';
                                const avatar = TARGET_AVATARS.find(a => a.id === camp.targetSegmentId) || TARGET_AVATARS[0];
                                const offer = catalog.find(c => c.id === camp.offerId) || catalog[0];
                                const campProjection = calculateCampaignProjections(camp, businessActions, actionEmployees, systemTools, campaigns, statefulAvatars, catalog, phase2Config, phase3Config, phase4Config);

                                return (
                                  <tr
                                    key={camp.id}
                                    className={`transition-colors ${isActive ? 'bg-[#E0F4ED]/40 hover:bg-[#E0F4ED]/60' : 'hover:bg-[var(--surface-muted)]'}`}
                                  >
                                    {/* Name & Channel */}
                                    <td className="py-3.5 px-4">
                                      <button
                                        onClick={() => {
                                          setFocusedCampaignId(camp.id);
                                          setCampaignInitialPhase('before');
                                          setCampaignViewMode('canvas');
                                        }}
                                        className="font-extrabold text-[var(--ink)] hover:text-[var(--accent)] text-left transition-colors font-poppins text-xs block"
                                        title="Click to launch into Phase 1 (Attract)"
                                      >
                                        {camp.name}
                                      </button>
                                      <div className="flex items-center gap-1.5 mt-1">
                                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--ink)] border border-[var(--border)]">
                                          {camp.channel}
                                        </span>
                                      </div>
                                      <p className="text-xs text-[var(--ink-muted)] mt-1 line-clamp-1 max-w-xs break-words">
                                        {camp.description}
                                      </p>
                                    </td>

                                    {/* Target Market */}
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 block w-fit">
                                        {avatar?.generation}: {avatar?.name}
                                      </span>
                                      {(() => {
                                        const stateful = statefulAvatars.find(sa => 
                                          sa.id === camp.targetSegmentId || 
                                          (camp.targetSegmentId === 'b2b' && sa.id === 'ENTERPRISE_CFO') || 
                                          (camp.targetSegmentId === 'gen_z' && sa.id === 'DEV_EARLY_ADOPTER')
                                        );
                                        if (!stateful) return null;
                                        const trustPct = Math.round(stateful.state.brandTrust * 100);
                                        const fatiguePct = Math.round(stateful.state.adFatigue * 100);
                                        return (
                                          <div className="flex items-center gap-1.5 mt-1 text-xs font-mono">
                                            <span className={`px-1.5 py-0.5 rounded border font-semibold ${trustPct >= 0 ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30' : 'bg-[#E1E7E4] text-[#183A27] border-[#E1E7E4]'}`}>
                                              Trust: {trustPct >= 0 ? `+${trustPct}%` : `${trustPct}%`}
                                            </span>
                                            <span className={`px-1.5 py-0.5 rounded border font-semibold ${fatiguePct > 40 ? 'bg-[#E1E7E4] text-[#183A27] border-[#183A27]/20' : 'bg-[#F2FBF8] text-[#183A27] border-[#E1E7E4]'}`}>
                                              Fatigue: {fatiguePct}%
                                            </span>
                                          </div>
                                        );
                                      })()}
                                    </td>

                                    {/* Offer */}
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <div className="font-bold text-[var(--ink)]">{offer?.name || 'Core Offer'}</div>
                                      <span className="text-xs font-mono text-[var(--accent)] font-semibold">
                                        ${offer?.price || 49} • {offer?.type?.toUpperCase()}
                                      </span>
                                    </td>

                                    {/* Campaign Objective */}
                                    <td className="py-3.5 px-4 max-w-xs">
                                      <div className="space-y-1">
                                        <p className="text-xs font-medium text-[var(--ink)] leading-snug break-words">
                                          {camp.objective}
                                        </p>
                                        <div className="flex items-center gap-2">
                                          <span className="text-xs font-mono text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/20 font-semibold">
                                            ✓ Integrated to Business Tab
                                          </span>
                                          <button
                                            onClick={() => {
                                              setEditingObjectiveCampaignId(camp.id);
                                              setCampaignObjectiveInput(camp.objective);
                                            }}
                                            className="text-xs text-[var(--accent)] hover:text-[#183A27] font-bold underline flex items-center gap-0.5"
                                          >
                                            <Edit3 size={11} />
                                            <span>Edit</span>
                                          </button>
                                        </div>
                                      </div>
                                    </td>

                                    {/* Budget */}
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <span className="font-mono font-bold text-sm text-[var(--ink)]">
                                        ${camp.budget}
                                      </span>
                                      <span className="text-xs text-[var(--ink-muted)] block">/ month</span>
                                    </td>

                                    {/* Expected Impact */}
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <div className="text-xs font-mono font-bold text-[var(--accent)]">
                                        {campProjection.expectedLeads}
                                      </div>
                                      <div className="text-xs font-mono text-[#183A27]/80 font-medium">
                                        {campProjection.expectedConversion}
                                      </div>
                                      {isActive && !campProjection.hasTacticsAssigned && (
                                        <div className="text-xs font-bold text-[#183A27] bg-[#E0F4ED] p-1.5 rounded-lg border border-[#429E69]/30 flex items-center gap-1.5 mt-1 max-w-[220px] whitespace-normal leading-tight">
                                          <AlertCircle size={12} className="shrink-0 text-[var(--accent)]" />
                                          <span>No tactical execution assigned to this campaign channel.</span>
                                        </div>
                                      )}
                                      {isActive && campProjection.hasTacticsAssigned && campProjection.warning && (
                                        <div className="text-xs font-bold text-[#183A27] bg-[#F2FBF8] p-1.5 rounded-lg border border-[#E1E7E4] flex items-center gap-1.5 mt-1 max-w-[220px] whitespace-normal leading-tight">
                                          <AlertTriangle size={12} className="shrink-0 text-[var(--accent)]" />
                                          <span>{campProjection.warning}</span>
                                        </div>
                                      )}
                                    </td>

                                    {/* Status Toggle */}
                                    <td className="py-3.5 px-4 whitespace-nowrap">
                                      <button
                                        onClick={() => handleToggleCampaignStatus(camp.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                                          isActive
                                            ? 'bg-[var(--accent)] text-white border-[#2D6A4F] shadow-xs'
                                            : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                                        }`}
                                      >
                                        {isActive ? '● ACTIVE' : '○ STANDBY'}
                                      </button>
                                    </td>

                                    {/* Action (Only Canvas button) */}
                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                      <button
                                        onClick={() => {
                                          setFocusedCampaignId(camp.id);
                                          setCampaignInitialPhase('all');
                                          setCampaignViewMode('canvas');
                                        }}
                                        className="px-4 py-2 rounded-xl bg-[var(--accent)] hover:bg-[#2D6A4F] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-all"
                                        title="Open active campaign details"
                                      >
                                        <Layers size={14} />
                                        <span>Canvas</span>
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* STANDALONE RESPONSIVE PHASE NAVIGATION BAR (BELOW TABLE) */}
                      <div className="p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--ink)] font-poppins flex items-center gap-1.5">
                              <Layers size={16} className="text-[var(--accent)]" />
                              Campaign Strategy Execution Phases
                            </h3>
                            <p className="text-xs text-[var(--ink-muted)]">
                              Directly navigate and tune any campaign phase or inspect the complete continuous full canvas.
                            </p>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#183A27] bg-[#E0F4ED] px-2.5 py-1 rounded-lg border border-[#429E69]/30">
                            Active Campaign: {campaigns.find(c => c.id === focusedCampaignId)?.name || 'Default'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                          {/* Phase 1: Attract (Before) */}
                          <button
                            onClick={() => {
                              setCampaignInitialPhase('before');
                              setCampaignViewMode('canvas');
                            }}
                            className={`p-3 rounded-xl border-2 text-left transition-all group ${
                              campaignViewMode === 'canvas' && campaignInitialPhase === 'before'
                                ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-xs'
                                : 'bg-[var(--canvas)] hover:bg-[var(--accent-soft)] border-[var(--border)] text-[var(--ink)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-white text-xs font-mono font-bold flex items-center justify-center">
                                1
                              </span>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="font-bold text-xs font-poppins">Phase 1: Attract</div>
                            <div className="text-xs opacity-75 truncate">Audience, Hooks & Ads</div>
                          </button>

                          {/* Phase 2: Convert (During) */}
                          <button
                            onClick={() => {
                              setCampaignInitialPhase('during');
                              setCampaignViewMode('canvas');
                            }}
                            className={`p-3 rounded-xl border-2 text-left transition-all group ${
                              campaignViewMode === 'canvas' && campaignInitialPhase === 'during'
                                ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-xs'
                                : 'bg-[var(--canvas)] hover:bg-[var(--accent-soft)] border-[var(--border)] text-[var(--ink)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="w-5 h-5 rounded-full bg-[#2D6A4F] text-white text-xs font-mono font-bold flex items-center justify-center">
                                2
                              </span>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="font-bold text-xs font-poppins">Phase 2: Convert</div>
                            <div className="text-xs opacity-75 truncate">Lead Magnets & Sales</div>
                          </button>

                          {/* Phase 3: Retain (After) */}
                          <button
                            onClick={() => {
                              setCampaignInitialPhase('after');
                              setCampaignViewMode('canvas');
                            }}
                            className={`p-3 rounded-xl border-2 text-left transition-all group ${
                              campaignViewMode === 'canvas' && campaignInitialPhase === 'after'
                                ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-xs'
                                : 'bg-[var(--canvas)] hover:bg-[var(--accent-soft)] border-[var(--border)] text-[var(--ink)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="w-5 h-5 rounded-full bg-[#183A27] text-white text-xs font-mono font-bold flex items-center justify-center">
                                3
                              </span>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="font-bold text-xs font-poppins">Phase 3: Retain</div>
                            <div className="text-xs opacity-75 truncate">Nurture, LTV & Referrals</div>
                          </button>

                          {/* Phase 4: Scale (Machine) */}
                          <button
                            onClick={() => {
                              setCampaignInitialPhase('scale');
                              setCampaignViewMode('canvas');
                            }}
                            className={`p-3 rounded-xl border-2 text-left transition-all group ${
                              campaignViewMode === 'canvas' && campaignInitialPhase === 'scale'
                                ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-xs'
                                : 'bg-[var(--canvas)] hover:bg-[var(--accent-soft)] border-[var(--border)] text-[var(--ink)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="w-5 h-5 rounded-full bg-[#52B788] text-white text-xs font-mono font-bold flex items-center justify-center">
                                4
                              </span>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="font-bold text-xs font-poppins">Phase 4: Scale</div>
                            <div className="text-xs opacity-75 truncate">Autonomous Machine</div>
                          </button>

                          {/* Full Canvas */}
                          <button
                            onClick={() => {
                              setCampaignInitialPhase('all');
                              setCampaignViewMode('canvas');
                            }}
                            className={`p-3 rounded-xl border-2 text-left transition-all group col-span-2 sm:col-span-1 ${
                              campaignViewMode === 'canvas' && campaignInitialPhase === 'all'
                                ? 'bg-[var(--ink)] text-white border-[var(--ink)] shadow-xs'
                                : 'bg-[var(--canvas)] hover:bg-[var(--accent-soft)] border-[var(--border)] text-[var(--ink)]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="w-5 h-5 rounded-full bg-[#183A27] text-white text-xs font-mono font-bold flex items-center justify-center">
                                ∞
                              </span>
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="font-bold text-xs font-poppins">Full Canvas</div>
                            <div className="text-xs opacity-75 truncate">All 12 Framework Cards</div>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* VIEW 2: FULL CANVAS MODE (ALL 9 BLOCKS RENDERED SIMULTANEOUSLY) */}
                  {campaignViewMode === 'canvas' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      {/* Canvas Toolbar & Campaign Switcher */}
                      <div className="p-4 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            onClick={() => setCampaignViewMode('table')}
                            className="px-3 py-2 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-muted)] text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 transition-all shadow-xs"
                          >
                            <ArrowLeft size={14} />
                            <span>Back to Campaigns Table</span>
                          </button>

                          <div className="h-6 w-[1px] bg-[var(--border)] hidden md:block" />

                          {/* Campaign Selector in Canvas */}
                          <div className="flex items-center gap-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                              Viewing Campaign:
                            </label>
                            <select
                              value={focusedCampaignId}
                              onChange={e => setFocusedCampaignId(e.target.value)}
                              className="bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)] p-2 focus:outline-none focus:border-[#429E69]"
                            >
                              {campaigns.map(c => (
                                <option key={c.id} value={c.id}>
                                  {c.name} ({c.status === 'ACTIVE' ? 'Active' : 'Standby'})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 flex items-center gap-1.5">
                            <Layers size={13} />
                            <span>
                              {campaignInitialPhase === 'during'
                                ? 'Phase 2 Focus Mode (Capture & Convert)'
                                : campaignInitialPhase === 'after'
                                ? 'Phase 3 Focus Mode (Retain & Multiply)'
                                : campaignInitialPhase === 'scale'
                                ? 'Phase 4 Focus Mode (Scale & Machine)'
                                : 'Full Canvas Mode (All 12 Sections Active)'}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Lead Engine Plan Framework Component */}
                      {(() => {
                        const curCamp = campaigns.find(c => c.id === focusedCampaignId) || campaigns[0];
                        return (
                          <OnePageMarketingFramework
                            gameState={gameState}
                            stats={stats}
                            effectiveStats={effectiveStats}
                            catalog={catalog}
                            setCatalog={setCatalog}
                            selectedActions={selectedActions}
                            setSelectedActions={setSelectedActions}
                            selectedTools={selectedTools}
                            setSelectedTools={setSelectedTools}
                            selectedSegments={selectedSegments}
                            setSelectedSegments={setSelectedSegments}
                            businessPrompt={businessPrompt}
                            forceFullCanvas={false}
                            initialPhase={campaignInitialPhase}
                            onPhase2Update={setPhase2State}
                            onPhase3Update={setPhase3State}
                            onPhase4Update={setPhase4State}
                            campaignContext={{
                              campaignId: curCamp?.id || 'camp_inbound_magnet',
                              campaignName: curCamp?.name || 'Inbound Campaign',
                              campaignObjective: curCamp?.objective || 'Drive targeted leads',
                              targetSegmentId: curCamp?.targetSegmentId,
                              offerId: curCamp?.offerId,
                              budget: curCamp?.budget,
                              onBackToTable: () => setCampaignViewMode('table')
                            }}
                            onNavigateTab={(tabName) => setActiveTab(tabName)}
                          />
                        );
                      })()}
                    </div>
                  )}

                  {/* MODAL: EDIT CAMPAIGN OBJECTIVE */}
                  {editingObjectiveCampaignId && (
                    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-2xl rounded-2xl p-6 max-w-lg w-full space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                          <div className="flex items-center gap-2">
                            <Target size={18} className="text-emerald-600" />
                            <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                              Edit Campaign Strategic Objective
                            </h4>
                          </div>
                          <button
                            onClick={() => setEditingObjectiveCampaignId(null)}
                            className="p-1 rounded-lg text-slate-400 hover:text-[var(--ink)]"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <p className="text-xs text-[var(--ink-muted)]">
                          This objective defines the key result for this campaign and automatically rolls up to the Business tab as an overarching company objective.
                        </p>

                        <textarea
                          value={campaignObjectiveInput}
                          onChange={e => setCampaignObjectiveInput(e.target.value)}
                          className="w-full h-24 p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--ink)] focus:outline-none focus:border-emerald-500 resize-none"
                          placeholder="e.g. Acquire 50 MQLs & 15 Customers via Automated Inbound Lead Magnet..."
                        />

                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            onClick={() => setEditingObjectiveCampaignId(null)}
                            className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleUpdateCampaignObjective(editingObjectiveCampaignId, campaignObjectiveInput)}
                            className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-xs hover:bg-emerald-500"
                          >
                            Save & Sync to Business
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* MODAL: CREATE NEW CAMPAIGN */}
                  {isNewCampaignModalOpen && (
                    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-2xl rounded-2xl p-6 max-w-xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                          <div className="flex items-center gap-2">
                            <Plus size={18} className="text-[var(--accent)]" />
                            <h4 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                              Create New Campaign
                            </h4>
                          </div>
                          <button
                            onClick={() => setIsNewCampaignModalOpen(false)}
                            className="p-1 rounded-lg text-slate-400 hover:text-[var(--ink)]"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <form onSubmit={handleCreateNewCampaign} className="space-y-4">
                          <div>
                            <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                              Campaign Name:
                            </label>
                            <input
                              type="text"
                              required
                              value={newCampaignForm.name}
                              onChange={e => setNewCampaignForm(prev => ({ ...prev, name: e.target.value }))}
                              placeholder="e.g. Asynchronous Founder Nurture Sprint"
                              className="w-full p-2.5 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)] focus:outline-none focus:border-[#429E69]"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                                Traffic Channel:
                              </label>
                              <select
                                value={newCampaignForm.channel}
                                onChange={e => setNewCampaignForm(prev => ({ ...prev, channel: e.target.value }))}
                                className="w-full p-2 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)]"
                              >
                                <option value="Organic SEO & Substack">Organic SEO & Substack</option>
                                <option value="TikTok & IG Reels">TikTok & IG Reels</option>
                                <option value="LinkedIn Inbound & Webinars">LinkedIn Inbound & Webinars</option>
                                <option value="Private Community & Discord">Private Community & Discord</option>
                                <option value="Podcasts & Guest Appearances">Podcasts & Guest Appearances</option>
                                <option value="Curated Email Newsletter">Curated Email Newsletter</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                                Target Market Segment:
                              </label>
                              <select
                                value={newCampaignForm.targetSegmentId}
                                onChange={e => setNewCampaignForm(prev => ({ ...prev, targetSegmentId: e.target.value }))}
                                className="w-full p-2 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)]"
                              >
                                {TARGET_AVATARS.map(avatar => (
                                  <option key={avatar.id} value={avatar.id}>
                                    {avatar.generation}: {avatar.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                                Assigned Core Offer:
                              </label>
                              <select
                                value={newCampaignForm.offerId}
                                onChange={e => setNewCampaignForm(prev => ({ ...prev, offerId: e.target.value }))}
                                className="w-full p-2 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-bold text-[var(--ink)]"
                              >
                                {catalog.map(item => (
                                  <option key={item.id} value={item.id}>
                                    {item.name} (${item.price})
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                                Monthly Budget ($):
                              </label>
                              <input
                                type="number"
                                min="0"
                                step="50"
                                value={newCampaignForm.budget}
                                onChange={e => setNewCampaignForm(prev => ({ ...prev, budget: Number(e.target.value) }))}
                                className="w-full p-2 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-mono font-bold text-[var(--ink)]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                              Campaign Strategic Objective (Adds to Business as a Whole):
                            </label>
                            <textarea
                              required
                              value={newCampaignForm.objective}
                              onChange={e => setNewCampaignForm(prev => ({ ...prev, objective: e.target.value }))}
                              placeholder="e.g. Generate 70 MQLs and test hook resonance with remote team leads..."
                              className="w-full h-18 p-2.5 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--ink)] resize-none"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                              Description & Tactical Focus:
                            </label>
                            <input
                              type="text"
                              value={newCampaignForm.description}
                              onChange={e => setNewCampaignForm(prev => ({ ...prev, description: e.target.value }))}
                              placeholder="Brief summary of how this campaign drives traffic..."
                              className="w-full p-2 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--ink)]"
                            />
                          </div>

                          <div className="flex justify-end gap-2 pt-2 border-t border-[var(--border)]">
                            <button
                              type="button"
                              onClick={() => setIsNewCampaignModalOpen(false)}
                              className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--accent)] text-white shadow-xs hover:bg-[var(--accent-hover)]"
                            >
                              Create Campaign
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TACTICS TAB */}
              {activeTab === 'Tactics' && (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Learning Path Concept Diagnostic Banner */}
                  <MarketingConceptBanner
                    role={playerRole}
                    tab="Tactics"
                    onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
                    metrics={{
                      diminishingTacticNames
                    }}
                  />

                  {/* Sub-tab Navigation */}
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActionsSubTab('focus_engine')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                          actionsSubTab === 'focus_engine'
                            ? 'bg-[var(--ink)] text-white shadow-sm'
                            : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <Zap size={14} className="text-[var(--accent)]" />
                        <span>Zero-Cost & Focus Engine (MFP)</span>
                      </button>
                      <button
                        onClick={() => setActionsSubTab('classic_actions')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                          actionsSubTab === 'classic_actions'
                            ? 'bg-[var(--ink)] text-white shadow-sm'
                            : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <Briefcase size={14} />
                        <span>Classic Action Deck</span>
                      </button>
                    </div>

                    <span className="text-xs font-mono text-[var(--ink-muted)] hidden sm:inline-block">
                      {actionsSubTab === 'focus_engine' ? 'Manager Focus Allocation Mode' : 'General Task Selection Mode'}
                    </span>
                  </div>

                  {/* SUB-VIEW 1: ZERO-COST & MANAGER FOCUS ALLOCATION ENGINE */}
                  {actionsSubTab === 'focus_engine' && (
                    <ActionAllocationDashboard
                      actions={businessActions}
                      employees={actionEmployees}
                      systemTools={systemTools}
                      manager={managerProfile}
                      isSimplifiedMode={isSimplifiedMode}
                      wellnessLevel={wellnessLevel}
                      onUpdateWellnessLevel={setWellnessLevel}
                      wellnessCost={wellnessCost}
                      teamSize={teamSize}
                      onNavigateTab={setActiveTab}
                      onUpdateAction={handleUpdateBusinessAction}
                      onUpdateTool={handleUpdateTool}
                      onHireFreelancer={handleHireFreelancer}
                      onUpdateManager={handleUpdateManagerProfile}
                      onExecuteCycle={handleExecuteFocusCycle}
                    />
                  )}

                  {/* SUB-VIEW 2: CLASSIC TASK ROSTER */}
                  {actionsSubTab === 'classic_actions' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                            <Zap size={16} /> Core Actions
                          </h3>
                          <p className="text-xs text-[var(--ink-muted)] mt-1">Select functional marketing tasks to execute this month.</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        {[...ACTIONS, ...gameState.advancedActions].map(item => {
                          const reqStats = (item as any).reqStats || {};
                          const missingStats = Object.entries(reqStats).map(([stat, reqValue]) => {
                            const current = effectiveStats[stat as keyof typeof effectiveStats] || 0;
                            if (current < (reqValue as number)) {
                              return `${stat.toUpperCase()} (${current}/${reqValue})`;
                            }
                            return null;
                          }).filter(Boolean);
                          
                          const isLocked = missingStats.length > 0;
                          const isSelected = selectedActions.includes(item.id);
                          const isAdvanced = gameState.advancedActions.some(a => a.id === item.id);
                          return (
                            <div 
                              key={item.id} 
                              onClick={() => {
                                if (!isLocked) {
                                  toggleSelection(item.id, selectedActions, setSelectedActions);
                                }
                              }}
                              className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${isLocked ? 'opacity-50 cursor-not-allowed bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]' : isSelected ? 'bg-[#E0F4ED] border-[#429E69] cursor-pointer' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)] cursor-pointer'}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className={`text-xs font-bold uppercase ${isLocked ? 'text-[var(--ink-muted)]' : isSelected ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'} flex items-center gap-2`}>
                                  {item.id === 'act_organic_social' && <img src={advertisingIconUrl} alt="Ad icon" className="w-4 h-4 rounded-full object-cover" />}
                                  {isLocked && <Lock size={12} />} {item.name} {isAdvanced && <span className="ml-2 bg-[#E0F4ED] text-[#183A27] px-2 py-0.5 rounded text-xs font-bold border border-[#429E69]/30">PRO</span>}
                                </h4>
                                <span className={`text-xs font-bold ${isLocked ? 'text-[var(--ink-muted)]' : 'text-[var(--accent-vivid)]'}`}>${item.cost}/mo</span>
                              </div>
                              <p className="text-xs text-[var(--ink-muted)]">{item.desc}</p>
                              
                              {isLocked ? (
                                <div className="mt-3">
                                  <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider block mb-1">Requires higher stats:</span>
                                  <div className="flex gap-2 flex-wrap">
                                    {missingStats.map((miss, idx) => (
                                      <span key={idx} className="bg-[#E1E7E4] text-[#183A27] border border-[#183A27]/20 px-2 py-0.5 rounded text-xs font-bold">
                                        {miss}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <p className="text-xs text-[var(--ink-muted)] mt-3 font-bold uppercase tracking-wider">Takes {item.baseHours} hours/mo</p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TOOLS TAB (EMBEDDED MULTI-ACTION AUTOMATION SUITES) */}
              {activeTab === 'Tools' && (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-[var(--ink)] uppercase tracking-widest flex items-center gap-2">
                        <Wrench size={16} className="text-emerald-600" />
                        <span>Multi-Action Automation Suites & Tools</span>
                      </h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        These tools are locked by Manager Skill Level and provide compounding focus reductions and performance multipliers across multiple actions simultaneously.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('Tactics');
                        setActionsSubTab('focus_engine');
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--ink)] text-white hover:opacity-90 transition-all shrink-0 flex items-center gap-1.5"
                    >
                      <Zap size={13} className="text-[#429E69]" />
                      <span>Configure in Focus Engine</span>
                    </button>
                  </div>

                  <div className="p-3.5 bg-[#E0F4ED]/60 border-2 border-[#429E69]/30 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wrench size={16} className="text-[#183A27] shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-[var(--ink)] block">
                          {isSimplifiedMode ? 'Simplified Mode: Tool Access Policy Active' : 'Standard Mode: All Tool Suites Accessible'}
                        </span>
                        <span className="text-xs text-[var(--ink-muted)]">
                          {isSimplifiedMode
                            ? 'Only software tools affecting Marketing and Community tactics can be equipped. Administrative & Ops suites are restricted.'
                            : 'All tool categories (Marketing, Operations, Admin, HR, Finance) are unlockable based on Manager Level.'}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#183A27] text-white">
                      {isSimplifiedMode ? 'Marketing & Community Only' : 'All Tool Categories'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {systemTools.map(item => {
                      const isLocked = item.requiredSkillLevel > managerProfile.skillLevel;
                      const isEquipped = item.unlocked;
                      const isMarketingOrCommunityTool = 
                        (item.targetCategories && (item.targetCategories.includes('MARKETING') || (item.targetCategories as any).includes('COMMUNITY'))) ||
                        item.targetActionIds.some(actId => {
                          const act = businessActions.find(a => a.id === actId);
                          return act && (act.category === 'MARKETING' || (act.category as any) === 'COMMUNITY');
                        });
                      const isRestrictedByMode = isSimplifiedMode && !isMarketingOrCommunityTool;

                      return (
                        <div 
                          key={item.id} 
                          className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 transition-all flex flex-col justify-between ${
                            isRestrictedByMode
                              ? 'opacity-40 grayscale-[35%] bg-[var(--surface-muted)] border-dashed border-[var(--border)]'
                              : isLocked 
                              ? 'opacity-60 bg-[var(--surface-muted)] border-dashed border-[var(--border)]' 
                              : isEquipped 
                              ? 'bg-[#E0F4ED] border-[#429E69]' 
                              : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xs font-black uppercase text-[var(--ink)] flex items-center gap-1.5">
                                  {(isRestrictedByMode || isLocked) && <Lock size={12} className="text-[#183A27]" />}
                                  <span>{item.name}</span>
                                </h4>
                                <span className="text-xs text-[var(--ink-muted)] font-mono block mt-0.5">
                                  ${item.monthlyCost} / mo
                                </span>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                                isRestrictedByMode
                                  ? 'bg-slate-200 text-slate-700'
                                  : isLocked 
                                  ? 'bg-[#E1E7E4] text-[#183A27]' 
                                  : isEquipped 
                                  ? 'bg-[#429E69] text-white' 
                                  : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                              }`}>
                                {isRestrictedByMode 
                                  ? 'Restricted (Simplified Mode)' 
                                  : isLocked 
                                  ? `Locked (Lvl ${item.requiredSkillLevel})` 
                                  : isEquipped 
                                  ? 'Equipped' 
                                  : 'Available'}
                              </span>
                            </div>

                            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{item.description}</p>
                            
                            <div className="flex items-center gap-2 text-xs font-mono text-[#183A27] pt-1">
                              <span className="font-bold">-{Math.round((1 - item.focusReductionMultiplier) * 100)}% Focus Hours</span>
                              <span>•</span>
                              <span className="font-bold">+{Math.round((item.performanceMultiplier - 1) * 100)}% Output Boost</span>
                            </div>

                            <div className="pt-2 border-t border-[var(--border)] text-xs text-[var(--ink-muted)]">
                              <span className="font-bold uppercase tracking-wider block mb-1">Impacts Multiple Actions ({item.targetActionIds.length}):</span>
                              <div className="flex flex-wrap gap-1">
                                {item.targetActionIds.map(actId => {
                                  const matchingAction = businessActions.find(a => a.id === actId);
                                  return (
                                    <span key={actId} className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-xs">
                                      {matchingAction ? matchingAction.title.split('(')[0].trim() : actId}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-2">
                            {isRestrictedByMode ? (
                              <div className="w-full py-2 rounded-xl text-xs font-bold text-center bg-slate-200/80 text-slate-600 border border-slate-300">
                                🔒 Restricted (Marketing & Community Only in Simplified Mode)
                              </div>
                            ) : isLocked ? (
                              <span className="text-xs font-bold text-[#183A27] flex items-center gap-1">
                                <Lock size={12} />
                                <span>Unlocks at Manager Skill Level {item.requiredSkillLevel}</span>
                              </span>
                            ) : (
                              <button
                                onClick={() => handleUpdateTool({ ...item, unlocked: !item.unlocked })}
                                className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                                  isEquipped
                                    ? 'bg-[#429E69] text-white hover:bg-[#2D6A4F] shadow-sm'
                                    : 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 hover:bg-[#E0F4ED]/80'
                                }`}
                              >
                                {isEquipped ? '✓ Active Subscription' : `Equip Suite ($${item.monthlyCost}/mo)`}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              
              {/* REVIEW TAB */}
              {activeTab === 'Review' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Learning Path Concept Diagnostic Banner */}
                  <MarketingConceptBanner
                    role={playerRole}
                    tab="Business"
                    onOpenCurriculum={() => setIsCurriculumModalOpen(true)}
                    metrics={{
                      grossMarginPct: catalogGrossMarginPct,
                      blendedRoas: blendedRoasMetric,
                      orphanTacticsCount: orphanTacticsList.length
                    }}
                  />

                  {/* Comprehensive Month-by-Month Analytics & Skill Gap Review Engine */}
                  <ReviewDashboard 
                    data={{
                      snapshots: reviewSnapshots,
                      actionLogs: reviewActionLogs,
                      identifiedSkillGaps: skillGaps
                    }}
                  />

                  {/* Resource Verification & CMO Briefing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Turn Resource Allocation</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                          isUsingFocusHours 
                            ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' 
                            : 'bg-[#E1E7E4] text-[#183A27] border border-[#183A27]/20'
                        }`}>
                          {isUsingFocusHours ? '● Focus Hours Active' : '○ Focus Hours Idle'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 pb-3 border-b border-[var(--border)]">
                        <div>
                          <div className="meta-label mb-1">Manager Focus Hours</div>
                          <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent-vivid)]">
                            {managerAllocatedFocusHours} / {managerTotalFocusHours}h
                          </div>
                          <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                            {isUsingFocusHours ? `${focusUtilizationPct}% capacity deployed` : 'Not currently using focus hours'}
                          </div>
                        </div>
                        <div>
                          <div className="meta-label mb-1">Total Capital Cost</div>
                          <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent)]">
                            ${currentCosts.toLocaleString()}
                          </div>
                          <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                            Auto-deducted this turn
                          </div>
                        </div>
                      </div>

                      {/* Capital Cost Composition breakdown */}
                      <div className="pt-3 space-y-1.5 text-xs">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                          Capital Cost Composition:
                        </span>
                        <div className="flex items-center justify-between text-xs text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#429E69]"></span>
                            <span>Investment in Tools & Suites:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.toolsCost.toLocaleString()}/mo</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#183A27]"></span>
                            <span>Team, Freelancers & Hires:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.talentCost.toLocaleString()}/mo</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#2D6A4F]"></span>
                            <span>Promotional Ads & Offers Budget:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.promoAdsCost.toLocaleString()}/mo</span>
                        </div>
                      </div>
                    </div>

                    {lastResult ? (
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] tracking-widest">CMO Briefing</h4>
                          <span className="text-[10px] font-mono text-[var(--accent)] font-bold">
                            Turn {gameState.turn}
                          </span>
                        </div>
                        <div className="bg-[var(--bg)] rounded-xl p-4 border-2 border-[var(--border)] space-y-2">
                          <p className="text-sm text-[var(--ink)] font-bold">{lastResult.cmo_briefing.monthly_goal}</p>
                          <p className="text-sm text-[var(--ink)] leading-relaxed">{lastResult.cmo_briefing.feedback_and_encouragement}</p>
                          <div className="bg-[var(--accent-soft)] p-3 rounded-lg border border-[var(--accent)]/30 text-sm text-[var(--ink)]">
                            <span className="font-bold text-[var(--accent)]">Strategic Insight: </span>
                            {lastResult.cmo_briefing.strategic_insight}
                          </div>
                        </div>

                        {/* Role-Specific Executive Alignment */}
                        <div className="p-3 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] flex items-center justify-between text-xs">
                          <div>
                            <span className="font-extrabold text-[var(--ink)] block">{ROLE_SPECIALIZATIONS[playerRole].title}</span>
                            <span className="text-[10px] text-[var(--ink-muted)]">
                              Focus: {ROLE_SPECIALIZATIONS[playerRole]?.goals.find(g => g.id === activeLearningGoalId)?.title || 'Phase 1 Foundations'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => setIsSettingsModalOpen(true)}
                              className="px-2.5 py-1 rounded-lg bg-[var(--surface)] hover:bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--ink)] text-[10px] font-bold shadow-2xs transition-all flex items-center gap-1"
                            >
                              <Settings size={10} />
                              <span>Settings</span>
                            </button>
                            <button
                              onClick={() => setIsCurriculumModalOpen(true)}
                              className="px-2.5 py-1 rounded-lg bg-[var(--accent)] text-white text-[10px] font-bold shadow-2xs hover:bg-[var(--accent-hover)] transition-all"
                            >
                              Curriculum
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6 flex flex-col justify-center space-y-2">
                        <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] tracking-widest">CMO Directive</h4>
                        <p className="text-xs text-[var(--ink-muted)]">Run your turn simulation to unlock Elena Vance's monthly goal and strategic briefing.</p>
                        <div className="pt-2 border-t border-[var(--border)] text-xs text-[var(--ink)]">
                          <span className="font-bold block text-[11px]">Active Specialization Track:</span>
                          <span className="text-emerald-700 font-bold">{ROLE_SPECIALIZATIONS[playerRole].title}</span> ({ROLE_SPECIALIZATIONS[playerRole].passivePerk.name})
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            
      </main>

      {/* KPI Panel (Desktop >= 1024px) */}
      <aside className="hidden lg:flex bg-[var(--surface)] border-l-2 border-[var(--border)] p-6 flex-col gap-5 overflow-y-auto">
        <div className="flex items-center gap-3 bg-[var(--bg)] p-4 rounded-xl border-2 border-[var(--border)]">
          <img src={cmoAvatarUrl} alt="Elena Vance" className="w-12 h-12 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] object-cover" referrerPolicy="no-referrer" />
          <div className="flex flex-col">
            <div className="text-[0.85rem] font-extrabold text-[var(--ink)] leading-tight">Elena Vance</div>
            <div className="text-[0.6rem] font-bold uppercase text-[var(--accent)] leading-tight mt-1">Chief Marketing Officer</div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Budget</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Capital Cost</span>
              <span className={`text-xs font-mono font-bold ${isUsingFocusHours ? 'text-[#183A27]' : 'text-[#2D6A4F]'}`}>
                {isUsingFocusHours ? `${managerAllocatedFocusHours}h Focus` : '0h Focus'}
              </span>
            </div>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">
              ${currentCosts.toLocaleString()}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Stress Index</span>
            <span className={`text-[1.4rem] font-extrabold block leading-none mt-1 font-poppins ${gameState.stress > 70 ? 'text-[#183A27] underline decoration-2' : 'text-[var(--ink)]'}`}>{gameState.stress}%</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)] relative group">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Turn</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">Month {gameState.turn} ({getSeasonalityInfo(gameState.turn).q})</span>
          </div>
        </div>

        {/* Growth & Performance Trend Line Chart with Custom Tooltip */}
        <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-4 shadow-[0_8px_0_var(--border)]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block tracking-wider">Performance Trend</span>
              <span className="text-[10px] text-[var(--ink-muted)] font-mono">Monthly Metrics</span>
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-[#429E69]">
                <span className="w-2 h-2 rounded-full bg-[#429E69]"></span> Rev
              </span>
              <span className="flex items-center gap-1 text-[#2563EB]">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span> CVR
              </span>
            </div>
          </div>
          
          <div className="h-32 w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                  tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                />
                <YAxis 
                  yAxisId="revenue"
                  orientation="left"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 9, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                />
                <YAxis 
                  yAxisId="conversionRate"
                  orientation="right"
                  hide={true}
                />
                <Tooltip 
                  content={<MonthlyMetricsTooltip />} 
                  cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                />
                <Line 
                  yAxisId="revenue"
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue"
                  stroke="#429E69" 
                  strokeWidth={3} 
                  dot={{ r: 3.5, fill: '#429E69', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
                <Line 
                  yAxisId="conversionRate"
                  type="monotone" 
                  dataKey="conversionRate" 
                  name="Conversion Rate"
                  stroke="#2563EB" 
                  strokeWidth={2} 
                  strokeDasharray="4 3"
                  dot={{ r: 3.5, fill: '#2563EB', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
          <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Quarterly Outlook</span>
          <p className="text-[0.75rem] mt-2 leading-relaxed text-[var(--ink-muted)]">
            <span className="font-bold text-[var(--ink)]">{getSeasonalityInfo(gameState.turn).q}: {getSeasonalityInfo(gameState.turn).label}</span><br/>
            Demand modifiers are active for this quarter based on business type.
          </p>
        </div>

        <button 
          onClick={handleSimulate}
          disabled={loading || !canSimulate}
          className="mt-auto bg-[var(--accent-vivid)] text-white border-none p-5 rounded-2xl font-poppins font-extrabold uppercase shadow-[0_6px_0_var(--ink)] transition-transform hover:translate-y-1 active:translate-y-2 active:shadow-[0_2px_0_var(--ink)] hover:shadow-[0_4px_0_var(--ink)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? 'Simulating...' : 'Run Simulation'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
        {simError && <div className="text-[#183A27] font-bold text-xs p-2 bg-[#E1E7E4] border border-[#183A27]/20 rounded-lg mt-2">{simError}</div>}
      </aside>

      {/* Career Specialization & Learning Curriculum Modal */}
      <LearningPathModal
        isOpen={isCurriculumModalOpen}
        onClose={() => setIsCurriculumModalOpen(false)}
        activeRole={playerRole}
        onSelectRole={handleSelectRole}
        onNavigateTab={(tabName) => {
          setActiveTab(tabName);
          setIsCurriculumModalOpen(false);
        }}
        contextStats={{
          activeOffersCount: catalog.filter(c => c.isActive).length,
          hasGuarantees: catalog.some(c => c.guaranteeType && c.guaranteeType !== 'none'),
          activeCampaignsCount: campaigns.filter(c => c.status === 'ACTIVE').length,
          hasOrphanTactics: orphanTacticsList.length > 0,
          blendedRoas: blendedRoasMetric,
          activeWorkflowsCount: phase4State.activeWorkflows.length,
          adFatigueMax: maxAdFatigue,
          viralKFactor: phase3State.activeReferralTactics.length * 0.08 + (phase3State.activeTriggers.filter(t => t.startsWith('adv_')).length * 0.12),
          ltvCacRatio: phase4State.ltvCacRatio,
          strategicScore: (catalog.filter(c => c.isActive).length * 3) + (campaigns.filter(c => c.status === 'ACTIVE').length * 4) + (phase4State.activeWorkflows.length * 2)
        }}
      />

      {/* Simulation Base Configurations & Mode Settings Modal */}
      <SimulationSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        isSimplifiedMode={isSimplifiedMode}
        onToggleSimplifiedMode={handleToggleSimplifiedMode}
        activeRole={playerRole}
        onSelectRole={handleSelectRole}
        activeLearningGoalId={activeLearningGoalId}
        onSelectActiveGoal={handleSelectActiveGoal}
        goalProgressMap={goalProgressMap}
        onNavigateTab={(tabName) => {
          setActiveTab(tabName);
          setIsSettingsModalOpen(false);
        }}
        onOpenCurriculum={() => {
          setIsSettingsModalOpen(false);
          setIsCurriculumModalOpen(true);
        }}
      />

      {/* Buyer Persona Intelligence Deep-Dive Modal */}
      <PersonaDeepDiveModal
        persona={selectedPersonaForModal?.persona || null}
        segmentName={selectedPersonaForModal?.segmentName || ''}
        isOpen={!!selectedPersonaForModal}
        onClose={() => setSelectedPersonaForModal(null)}
        catalog={catalog}
        campaigns={campaigns}
        activeTacticIds={activeTacticIds}
        onAddKeywordsToOffer={(kws) => {
          handleAddKeywordsToActiveOffer(kws);
        }}
        onNavigateTab={(tab) => {
          setSelectedPersonaForModal(null);
          setActiveTab(tab);
        }}
      />

      {/* Executive Employee Dossier Pop-Up / Drawer */}
      {selectedDossierEmployeeId && teamDossiers[selectedDossierEmployeeId] && (
        <EmployeeDossierModal
          member={teamDossiers[selectedDossierEmployeeId]}
          currentTurn={gameState.turn}
          availableBudget={gameState.budget}
          onClose={() => setSelectedDossierEmployeeId(null)}
          onUpdateMember={handleUpdateTeamMember}
          onDeductBudget={handleDeductTeamBudget}
        />
      )}

      {/* Mobile Bottom Navigation Bar (Phones) */}
      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        onOpenNavDrawer={() => setIsNavDrawerOpen(true)}
        reviewHasWarning={!isUsingFocusHours || gameState.budget < currentCosts}
      />

      {/* Tablet & Mobile Slide-Over Navigation Drawer */}
      <TabletNavDrawer
        isOpen={isNavDrawerOpen}
        onClose={() => setIsNavDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        tabs={TABS}
        isSimplifiedMode={isSimplifiedMode}
        playerRole={playerRole}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        xp={gameState.xp}
        currentCosts={currentCosts}
        budget={gameState.budget}
        isUsingFocusHours={isUsingFocusHours}
      />

      {/* Mobile & Tablet Slide-Out KPI Drawer + Floating Summary Chip */}
      <MobileKpiDrawer
        isOpen={isKpiDrawerOpen}
        onClose={() => setIsKpiDrawerOpen(false)}
        onOpen={() => setIsKpiDrawerOpen(true)}
        gameState={gameState}
        currentCosts={currentCosts}
        isUsingFocusHours={isUsingFocusHours}
        managerAllocatedFocusHours={managerAllocatedFocusHours}
        cmoAvatarUrl={cmoAvatarUrl}
        trendData={trendData}
        MonthlyMetricsTooltip={MonthlyMetricsTooltip}
        seasonalityInfo={getSeasonalityInfo(gameState.turn)}
        onSimulate={handleSimulate}
        loading={loading}
        canSimulate={canSimulate}
        simError={simError}
      />
    </div>
  );
}

