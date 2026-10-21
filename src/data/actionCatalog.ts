import { BusinessAction, Employee, ManagerProfile, SystemTool, TacticChannel } from '../types/zeroBasedTypes';

// ==========================================
// 1. ACTIVE CORE TEAM (Permanent Salaried Staff)
// ==========================================
export const CORE_ACTIVE_TEAM: Employee[] = [
  {
    id: 'emp_elena',
    name: 'Elena Vance',
    role: 'Growth Marketing & Campaigns Lead',
    primarySkill: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    preferenceCategory: 'MARKETING',
    availableHours: 40,
    assignedHours: 0,
    isFreelancer: false
  },
  {
    id: 'emp_marcus',
    name: 'Marcus Sterling',
    role: 'Full-Stack Operations & Systems Lead',
    primarySkill: 'OPERATIONS',
    preferenceCategory: 'ADMINISTRATION',
    adminSpecialization: 'FINANCE',
    availableHours: 40,
    assignedHours: 0,
    isFreelancer: false
  },
  {
    id: 'emp_sofia',
    name: 'Sofia Chen',
    role: 'Community & Advocacy Specialist',
    primarySkill: 'MARKETING',
    marketingSpecialization: 'COMMUNITY',
    preferenceCategory: 'MARKETING',
    availableHours: 40,
    assignedHours: 0,
    isFreelancer: false
  },
  {
    id: 'emp_david',
    name: 'David Kim',
    role: 'Talent & Culture Coordinator',
    primarySkill: 'ADMINISTRATION',
    adminSpecialization: 'HR',
    preferenceCategory: 'OPERATIONS',
    availableHours: 40,
    assignedHours: 0,
    isFreelancer: false
  }
];

// ==========================================
// 2. ON-DEMAND FREELANCERS & CONTRACTORS (1-Month Sprint Deals)
// ==========================================
export const FREELANCER_TEAM: Employee[] = [
  {
    id: 'tm_vid_creator',
    name: 'Freelance Video Creator',
    role: 'Visuals & Motion Specialist',
    primarySkill: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    preferenceCategory: 'MARKETING',
    availableHours: 20,
    assignedHours: 20,
    isFreelancer: true,
    monthlyContractCost: 300,
    isContractActive: false,
    stats: { creativity: 4 },
    desc: 'Boosts creative capacity for short-form, podcast, and studio video campaigns.'
  },
  {
    id: 'tm_growth_eng',
    name: 'Technical Growth Engineer',
    role: 'Automation & Analytics Engineer',
    primarySkill: 'OPERATIONS',
    preferenceCategory: 'ADMINISTRATION',
    availableHours: 20,
    assignedHours: 20,
    isFreelancer: true,
    monthlyContractCost: 500,
    isContractActive: false,
    stats: { technical: 5 },
    desc: 'Handles tracking pipelines, CRM behavioral webhooks, and backend workflows.'
  },
  {
    id: 'tm_copywriter',
    name: 'Conversion Copywriter',
    role: 'Direct Response Specialist',
    primarySkill: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    preferenceCategory: 'OPERATIONS',
    availableHours: 20,
    assignedHours: 20,
    isFreelancer: true,
    monthlyContractCost: 400,
    isContractActive: false,
    stats: { persuasion: 4 },
    desc: 'Crafts high-converting landing pages, email broadcast sequences, and sales funnels.'
  },
  {
    id: 'tm_sales_closer',
    name: 'B2B Sales Account Exec & Closer',
    role: 'Consultative Sales Specialist',
    primarySkill: 'MARKETING',
    marketingSpecialization: 'SALES',
    preferenceCategory: 'MARKETING',
    availableHours: 20,
    assignedHours: 20,
    isFreelancer: true,
    monthlyContractCost: 450,
    isContractActive: false,
    stats: { persuasion: 5, strategy: 4 },
    desc: 'Executes consultative demo calls, custom proposal decks, objection handling, and enterprise deal closing.'
  },
  {
    id: 'tm_strategist',
    name: 'Marketing Strategist',
    role: 'Strategic Funnel Architect',
    primarySkill: 'ADMINISTRATION',
    adminSpecialization: 'FINANCE',
    preferenceCategory: 'MARKETING',
    availableHours: 20,
    assignedHours: 20,
    isFreelancer: true,
    monthlyContractCost: 600,
    isContractActive: false,
    stats: { strategy: 5 },
    desc: 'Designs omnichannel funnels, pricing, unit economics audits, and masterclasses.'
  }
];

export const INITIAL_ALL_EMPLOYEES: Employee[] = [
  ...CORE_ACTIVE_TEAM,
  ...FREELANCER_TEAM
];

// ==========================================
// 3. MULTI-ACTION SYSTEM TOOLS & UPGRADES
// ==========================================
export const SYSTEM_TOOLS: SystemTool[] = [
  {
    id: 'tool_ai_creative',
    name: 'AI Creative Suite',
    monthlyCost: 200,
    requiredSkillLevel: 1,
    focusReductionMultiplier: 0.6, // 40% focus reduction
    performanceMultiplier: 1.4,     // +40% output
    unlocked: false,
    targetActionIds: [
      'act_short_form',
      'act_organic_social',
      'act_multimedia_content',
      'act_paid_social_retarget',
      'act_studio_video',
      'act_seo_blog',
      'act_paid_search'
    ],
    description: 'AI video generation, thumbnail generation, and UGC creative scaling. Accelerates social, content, and ad workflows.'
  },
  {
    id: 'tool_marketing_crm',
    name: 'Advanced Automation CRM & Sequence Engine',
    monthlyCost: 350,
    requiredSkillLevel: 2,
    focusReductionMultiplier: 0.5, // 50% focus reduction
    performanceMultiplier: 1.5,     // +50% output
    unlocked: false,
    targetActionIds: [
      'act_email_broadcast',
      'act_auto_email',
      'act_dm_outreach',
      'act_lifecycle',
      'act_b2b_webinar',
      'act_sales_closing_pipeline',
      'act_b2b_sales_outbound'
    ],
    description: 'Automates behavioral email/SMS triggers, lead scoring, and automated DM & sales pipeline follow-ups across audience segments.'
  },
  {
    id: 'tool_programmatic_ad_ai',
    name: 'Programmatic Ad AI & Bidding Bot',
    monthlyCost: 500,
    requiredSkillLevel: 3,
    focusReductionMultiplier: 0.55,
    performanceMultiplier: 1.6,
    unlocked: false,
    targetActionIds: [
      'act_paid_search',
      'act_paid_social_retarget',
      'act_omnichannel'
    ],
    description: 'Automates real-time bidding, multi-platform budget rebalancing, and high-intent keyword clustering.'
  },
  {
    id: 'tool_enterprise_seo',
    name: 'Enterprise SEO & Topic Authority Engine',
    monthlyCost: 150,
    requiredSkillLevel: 2,
    focusReductionMultiplier: 0.6,
    performanceMultiplier: 1.45,
    unlocked: false,
    targetActionIds: [
      'act_seo_blog',
      'act_multimedia_content',
      'act_paid_search'
    ],
    description: 'Automates keyword clustering, search intent diffs, backlink alerts, and one-click structured schema snippets.'
  },
  {
    id: 'tool_community_hub',
    name: 'Custom Discord/Slack Community Hub Bot',
    monthlyCost: 120,
    requiredSkillLevel: 1,
    focusReductionMultiplier: 0.5,
    performanceMultiplier: 1.35,
    unlocked: false,
    targetActionIds: [
      'act_community_outreach',
      'act_referral_prog',
      'act_dm_outreach',
      'act_community_events'
    ],
    description: 'Instant member onboarding, referral tracking bots, VIP roundtables, and automated community discussion summarizers.'
  },
  {
    id: 'tool_unit_economics_audit',
    name: 'Financial & Administrative Audit Suite',
    monthlyCost: 100,
    requiredSkillLevel: 1,
    focusReductionMultiplier: 0.5,
    performanceMultiplier: 1.4,
    unlocked: false,
    targetCategories: ['ADMINISTRATION'],
    targetActionIds: [
      'act_finance_audit',
      'act_omnichannel',
      'act_talent_culture',
      'act_recruitment_pipeline',
      'act_pricing_optimization',
      'act_cost_stack_trimming'
    ],
    description: 'Real-time CAC, LTV, and margin variance detection with automatic burn-rate warnings, payroll auditing, and contract compliance.'
  }
];

// Helper to compute combined multiplier from active tools
function getToolsMultiplier(activeTools: SystemTool[]): number {
  if (!activeTools || activeTools.length === 0) return 1.0;
  return activeTools.reduce((acc, t) => acc * t.performanceMultiplier, 1.0);
}

// ==========================================
// 4. UNIFIED BUSINESS ACTION CATALOG
// ==========================================
const RAW_ACTION_CATALOG: any[] = [
  // ----------------------------------------
  // CATEGORY: MARKETING (Marketing, Community & Sales Focus)
  // ----------------------------------------
  {
    id: 'act_short_form',
    title: 'Organic Short-Form Hooks (TikTok / Reels)',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['AWARENESS'],
    description: 'Rapid video hooks demonstrating visual value drops and micro-tutorials (<$50 offers). $0 direct spend.',
    baseFocusHoursRequired: 5,
    requiredManagerSkillLevel: 1,
    reqStats: { creativity: 2, persuasion: 1 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.05;
      return {
        revenueGenerated: Math.round(effort * 35 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 4.5 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 5) * 100)),
        awarenessReach: Math.round(effort * 850 * toolMult)
      };
    }
  },
  {
    id: 'act_organic_social',
    title: 'Organic Social Posting & Updates',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['AWARENESS', 'NURTURE'],
    description: 'Meta Business Suite & social channels. Best for brand positioning, community polls, and customer conversations.',
    baseFocusHoursRequired: 4,
    requiredManagerSkillLevel: 1,
    reqStats: { creativity: 1, strategy: 2 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.8;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.04;
      return {
        revenueGenerated: Math.round(effort * 30 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 2.8 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 4) * 100)),
        awarenessReach: Math.round(effort * 550 * toolMult)
      };
    }
  },
  {
    id: 'act_multimedia_content',
    title: 'Organic Multimedia Content Engine (Blog, Podcast & Video)',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['AWARENESS', 'NURTURE'],
    description: 'High-leverage educational pillar content spanning long-form articles, audio podcasts, and deep-dive videos. Serves both top-of-funnel discovery and mid-funnel nurture.',
    baseFocusHoursRequired: 14,
    requiredManagerSkillLevel: 1,
    reqStats: { creativity: 4, strategy: 3, persuasion: 3 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.95;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.07;
      return {
        revenueGenerated: Math.round(effort * 65 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 5.0 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 14) * 100)),
        nurtureScore: Math.min(100, Math.round(effort * 6.5)),
        awarenessReach: Math.round(effort * 1200 * toolMult)
      };
    }
  },
  {
    id: 'act_email_broadcast',
    title: 'Simple Email Broadcast & Newsletter',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['NURTURE', 'CONVERSION'],
    description: 'Substack / Mailchimp Free. Engaging existing subscribers, testing core offer hooks, and driving zero-cost sales.',
    baseFocusHoursRequired: 3,
    requiredManagerSkillLevel: 1,
    reqStats: { strategy: 1, persuasion: 2 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.05;
      return {
        revenueGenerated: Math.round(effort * 50 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 3.0 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 3) * 100)),
        nurtureScore: 85
      };
    }
  },
  {
    id: 'act_dm_outreach',
    title: 'Direct Messaging & B2B Inbound Outreach',
    category: 'MARKETING',
    marketingSpecialization: 'SALES',
    funnelStages: ['NURTURE', 'CONVERSION'],
    description: 'High-touch LinkedIn and Instagram outreach, partner conversations, and direct influencer co-marketing.',
    baseFocusHoursRequired: 8,
    requiredManagerSkillLevel: 1,
    reqStats: { persuasion: 3, strategy: 1 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.06;
      return {
        revenueGenerated: Math.round(effort * 45 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 3.8 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 8) * 100))
      };
    }
  },
  {
    id: 'act_auto_email',
    title: 'Automated Email Welcome Sequences & Drips',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['NURTURE'],
    description: 'Klaviyo / ConvertKit. Behavioral sequences delivering lead magnets, storytelling onboarding, and conversion triggers.',
    baseFocusHoursRequired: 8,
    requiredManagerSkillLevel: 2,
    reqStats: { technical: 4, strategy: 4, persuasion: 4 },
    upfrontCost: 100,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(350 + effort * 50 * toolMult * (1 + skillLevel * 0.06)),
        leadsGenerated: Math.round(25 + effort * 2.5 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 8) * 100))
      };
    }
  },
  {
    id: 'act_paid_search',
    title: 'Paid Search Ads (Intent Search)',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['CONVERSION'],
    description: 'Google Ads high-intent search capture. Direct solutions for actively searching buyers.',
    baseFocusHoursRequired: 10,
    requiredManagerSkillLevel: 2,
    reqStats: { strategy: 4, technical: 4 },
    upfrontCost: 200,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(650 + effort * 40 * toolMult * (1 + skillLevel * 0.07)),
        leadsGenerated: Math.round(40 + effort * 2.0 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 10) * 100))
      };
    }
  },
  {
    id: 'act_paid_social_retarget',
    title: 'Paid Social Retargeting & Cart Recovery',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['CONVERSION'],
    description: 'Meta / TikTok retargeting for abandoned carts, warm visitors, and introductory product bundles.',
    baseFocusHoursRequired: 12,
    requiredManagerSkillLevel: 2,
    reqStats: { creativity: 4, strategy: 3, technical: 2 },
    upfrontCost: 300,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(950 + effort * 45 * toolMult * (1 + skillLevel * 0.08)),
        leadsGenerated: Math.round(55 + effort * 2.2 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 12) * 100))
      };
    }
  },
  {
    id: 'act_b2b_webinar',
    title: 'High-Ticket B2B Inbound & Live Masterclass Funnel',
    category: 'MARKETING',
    marketingSpecialization: 'SALES',
    funnelStages: ['NURTURE', 'CONVERSION'],
    description: 'Educational webinar funnel solving complex client problems before presenting premium core solutions.',
    baseFocusHoursRequired: 24,
    requiredManagerSkillLevel: 2,
    reqStats: { strategy: 7, persuasion: 7, technical: 4 },
    upfrontCost: 800,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(2800 * toolMult * (1 + skillLevel * 0.1)),
        leadsGenerated: Math.round(65 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 24) * 100))
      };
    }
  },
  {
    id: 'act_omnichannel',
    title: 'Omnichannel Paid Performance Scaling',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['CONVERSION'],
    description: 'Meta + TikTok + Google Display scaled multi-channel acquisition with consolidated attribution.',
    baseFocusHoursRequired: 20,
    requiredManagerSkillLevel: 3,
    reqStats: { strategy: 6, technical: 5, creativity: 6 },
    upfrontCost: 1500,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(4200 * toolMult * (1 + skillLevel * 0.12)),
        leadsGenerated: Math.round(140 * toolMult),
        efficiencyScore: 100
      };
    }
  },
  {
    id: 'act_studio_video',
    title: 'Studio-Quality Video & Brand Campaign',
    category: 'MARKETING',
    marketingSpecialization: 'CAMPAIGNS',
    funnelStages: ['AWARENESS', 'CONVERSION'],
    description: 'High-production cinematic brand film and YouTube episodic ads establishing premium brand equity.',
    baseFocusHoursRequired: 25,
    requiredManagerSkillLevel: 3,
    reqStats: { creativity: 8, strategy: 5, persuasion: 4 },
    upfrontCost: 2000,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(5200 * toolMult * (1 + skillLevel * 0.12)),
        leadsGenerated: Math.round(180 * toolMult),
        efficiencyScore: 100
      };
    }
  },

  // ----------------------------------------
  // SUB-TRACK: COMMUNITY & ADVOCACY (United under Marketing)
  // ----------------------------------------
  {
    id: 'act_community_outreach',
    title: 'Community-Based Word-of-Mouth & Advocacy',
    category: 'MARKETING',
    marketingSpecialization: 'COMMUNITY',
    funnelStages: ['NURTURE', 'RETENTION'],
    description: 'Host virtual meetups, participate in industry forums, and nurture brand advocates for compounding referrals.',
    baseFocusHoursRequired: 18,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      const skillMult = 1 + skillLevel * 0.05;
      return {
        revenueGenerated: Math.round(effort * 45 * toolMult * skillMult),
        leadsGenerated: Math.round(effort * 3.5 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 18) * 100)),
        nurtureScore: 92
      };
    }
  },
  {
    id: 'act_referral_prog',
    title: 'Zero-Dollar Referral & Affiliate Ambassador Loops',
    category: 'MARKETING',
    marketingSpecialization: 'COMMUNITY',
    funnelStages: ['CONVERSION', 'RETENTION'],
    description: 'Incentivize existing happy customers with reciprocal perks, account credits, and exclusive early access tiers.',
    baseFocusHoursRequired: 10,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 55 * toolMult * (1 + skillLevel * 0.05)),
        leadsGenerated: Math.round(effort * 3.2 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 10) * 100))
      };
    }
  },
  {
    id: 'act_community_events',
    title: 'VIP Customer Mastermind & Community AMA Sprints',
    category: 'MARKETING',
    marketingSpecialization: 'COMMUNITY',
    funnelStages: ['NURTURE', 'RETENTION'],
    description: 'Bi-weekly live community AMAs, co-creation product councils, and power-user roundtables driving viral advocacy and account expansions.',
    baseFocusHoursRequired: 12,
    requiredManagerSkillLevel: 1,
    reqStats: { persuasion: 2, strategy: 2 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 48 * toolMult * (1 + skillLevel * 0.05)),
        leadsGenerated: Math.round(effort * 2.8 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 12) * 100)),
        nurtureScore: 95
      };
    }
  },

  // ----------------------------------------
  // SUB-TRACK: SALES FOCUS & CLOSING (United under Marketing)
  // ----------------------------------------
  {
    id: 'act_sales_closing_pipeline',
    title: 'Direct Consultative Sales & Demo Closing Pipeline',
    category: 'MARKETING',
    marketingSpecialization: 'SALES',
    funnelStages: ['CONVERSION'],
    description: '1-on-1 consultative discovery demos, tailored ROI proposals, and structured objection handling to close high-ticket and enterprise contracts.',
    baseFocusHoursRequired: 12,
    requiredManagerSkillLevel: 1,
    reqStats: { persuasion: 5, strategy: 3 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.95;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 85 * toolMult * (1 + skillLevel * 0.08)),
        leadsGenerated: Math.round(effort * 2.2 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 12) * 100))
      };
    }
  },
  {
    id: 'act_b2b_sales_outbound',
    title: 'Outbound B2B Prospecting & SDR Meeting Cadence',
    category: 'MARKETING',
    marketingSpecialization: 'SALES',
    funnelStages: ['CONVERSION', 'NURTURE'],
    description: 'Account-based outbound prospecting across LinkedIn, targeted email sequences, and discovery qualification to book decision-maker meetings.',
    baseFocusHoursRequired: 10,
    requiredManagerSkillLevel: 1,
    reqStats: { persuasion: 4, strategy: 3, technical: 2 },
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 60 * toolMult * (1 + skillLevel * 0.06)),
        leadsGenerated: Math.round(effort * 3.6 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 10) * 100))
      };
    }
  },

  // ----------------------------------------
  // CATEGORY: OPERATIONS (Infrastructure, Lifecycle, SEO)
  // ----------------------------------------
  {
    id: 'act_seo_blog',
    title: 'SEO Pillar Blog Content & Landing Pages',
    category: 'OPERATIONS',
    funnelStages: ['AWARENESS', 'NURTURE'],
    description: 'WordPress / Webflow educational guides, downloadable spreadsheets, and keyword authority silos.',
    baseFocusHoursRequired: 15,
    requiredManagerSkillLevel: 2,
    reqStats: { technical: 5, strategy: 3, persuasion: 2 },
    upfrontCost: 50,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.95;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 50 * toolMult * (1 + skillLevel * 0.06)),
        leadsGenerated: Math.round(effort * 4.2 * toolMult),
        efficiencyScore: Math.min(100, Math.round((effort / 15) * 100))
      };
    }
  },
  {
    id: 'act_lifecycle',
    title: 'Full Behavioral SMS & Email Lifecycle Systems',
    category: 'OPERATIONS',
    funnelStages: ['RETENTION'],
    description: 'Klaviyo + Attentive SMS integration. Full cross-sell, replenishment, churn-mitigation, and winback flows.',
    baseFocusHoursRequired: 15,
    requiredManagerSkillLevel: 3,
    reqStats: { strategy: 5, technical: 7, persuasion: 6 },
    upfrontCost: 500,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(1950 * toolMult * (1 + skillLevel * 0.08)),
        leadsGenerated: Math.round(75 * toolMult),
        efficiencyScore: 100
      };
    }
  },

  // ----------------------------------------
  // CATEGORY: ADMINISTRATION (HR, Talent, Culture & Financial Operations)
  // ----------------------------------------
  // Administration Action 1: HR & Talent Tailored
  {
    id: 'act_talent_culture',
    title: 'Team Talent Alignment & Culture Sprint',
    category: 'ADMINISTRATION',
    adminSpecialization: 'HR',
    funnelStages: ['RETENTION'],
    description: 'Structured 1-on-1s, workflow documentation, and talent coaching to decrease team burnout and boost output velocity.',
    baseFocusHoursRequired: 10,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 30 * toolMult * (1 + skillLevel * 0.04)),
        leadsGenerated: Math.round(effort * 1.5),
        efficiencyScore: Math.min(100, Math.round((effort / 10) * 100))
      };
    }
  },
  // Administration Action 2: HR & Talent Tailored
  {
    id: 'act_recruitment_pipeline',
    title: 'Talent Acquisition & Freelancer Vetting Pipeline',
    category: 'ADMINISTRATION',
    adminSpecialization: 'HR',
    funnelStages: ['RETENTION'],
    description: 'Screening pipelines, standardized contractor agreements, and skills testing to rapidly onboard high-leverage marketing contributors.',
    baseFocusHoursRequired: 10,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 35 * toolMult * (1 + skillLevel * 0.05)),
        leadsGenerated: Math.round(effort * 2.0),
        efficiencyScore: Math.min(100, Math.round((effort / 10) * 100))
      };
    }
  },
  // Administration Action 3: HR & Talent Tailored
  {
    id: 'act_performance_comp',
    title: 'Compensation, OKR & Incentive Matrix',
    category: 'ADMINISTRATION',
    adminSpecialization: 'HR',
    funnelStages: ['RETENTION'],
    description: 'Design milestone performance bonuses, transparent OKR trackers, and talent retention ladders to reduce costly staff churn.',
    baseFocusHoursRequired: 12,
    requiredManagerSkillLevel: 2,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.85;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 40 * toolMult * (1 + skillLevel * 0.05)),
        leadsGenerated: Math.round(effort * 1.8),
        efficiencyScore: Math.min(100, Math.round((effort / 12) * 100))
      };
    }
  },
  // Administration Action 4: Finance Tailored
  {
    id: 'act_finance_audit',
    title: 'Zero-Based Unit Economics & Cash Flow Audit',
    category: 'ADMINISTRATION',
    adminSpecialization: 'FINANCE',
    funnelStages: ['RETENTION'],
    description: 'Scrutinize every line item, subscription leak, and cost per acquisition (CAC) to maximize profit margins and runway.',
    baseFocusHoursRequired: 8,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.95;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 50 * toolMult * (1 + skillLevel * 0.06)),
        leadsGenerated: Math.round(effort * 1.0),
        efficiencyScore: Math.min(100, Math.round((effort / 8) * 100))
      };
    }
  },
  // Administration Action 5: Finance Tailored
  {
    id: 'act_pricing_optimization',
    title: 'Pricing Tier Optimization & Margin Engineering',
    category: 'ADMINISTRATION',
    adminSpecialization: 'FINANCE',
    funnelStages: ['CONVERSION', 'RETENTION'],
    description: 'Audit gross margin elasticity, structure annual prepayment discounts, and engineer profit expansions across all offerings.',
    baseFocusHoursRequired: 12,
    requiredManagerSkillLevel: 2,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 65 * toolMult * (1 + skillLevel * 0.07)),
        leadsGenerated: Math.round(effort * 2.5),
        efficiencyScore: Math.min(100, Math.round((effort / 12) * 100))
      };
    }
  },
  // Administration Action 6: Finance Tailored
  {
    id: 'act_cost_stack_trimming',
    title: 'SaaS Stack Audit & Operational Cost Trimming',
    category: 'ADMINISTRATION',
    adminSpecialization: 'FINANCE',
    funnelStages: ['RETENTION'],
    description: 'Audit unused seats across CRM, video, design, and hosting suites to recover pure bottom-line profit.',
    baseFocusHoursRequired: 8,
    requiredManagerSkillLevel: 1,
    upfrontCost: 0,
    allocatedManagerFocus: 0,
    assignedEmployeeIds: [],
    calculatePerformance: (focus, empHours, activeTools, skillLevel) => {
      const effort = focus + empHours * 0.9;
      const toolMult = getToolsMultiplier(activeTools);
      return {
        revenueGenerated: Math.round(effort * 45 * toolMult * (1 + skillLevel * 0.05)),
        leadsGenerated: Math.round(effort * 1.2),
        efficiencyScore: Math.min(100, Math.round((effort / 8) * 100))
      };
    }
  }
];

const ACTION_CHANNELS_MAP: Record<string, TacticChannel[]> = {
  act_short_form: ['PAID_SOCIAL'],
  act_organic_social: ['PAID_SOCIAL', 'COMMUNITY'],
  act_multimedia_content: ['SEO', 'PODCAST'],
  act_email_broadcast: ['EMAIL_NURTURE'],
  act_dm_outreach: ['COMMUNITY', 'PAID_SOCIAL'],
  act_auto_email: ['EMAIL_NURTURE'],
  act_paid_search: ['SEO', 'PAID_SOCIAL'],
  act_paid_social_retarget: ['PAID_SOCIAL'],
  act_b2b_webinar: ['COMMUNITY', 'PAID_SOCIAL'],
  act_omnichannel: ['PAID_SOCIAL', 'SEO', 'EMAIL_NURTURE'],
  act_studio_video: ['PAID_SOCIAL', 'PODCAST'],
  act_community_outreach: ['COMMUNITY'],
  act_referral_prog: ['COMMUNITY'],
  act_community_events: ['COMMUNITY'],
  act_sales_closing_pipeline: ['EMAIL_NURTURE', 'PAID_SOCIAL'],
  act_b2b_sales_outbound: ['PAID_SOCIAL', 'COMMUNITY'],
  act_seo_blog: ['SEO'],
  act_lifecycle: ['EMAIL_NURTURE', 'COMMUNITY'],
};

export const UNIFIED_ACTION_CATALOG: BusinessAction[] = RAW_ACTION_CATALOG.map(action => ({
  ...action,
  name: action.title,
  baseFocusHours: action.baseFocusHoursRequired,
  baseBudgetCost: action.upfrontCost,
  supportedChannels: ACTION_CHANNELS_MAP[action.id] || ['SEO'],
  assignedStaffId: action.assignedEmployeeIds?.[0]
}));

// ==========================================
// 5. MANAGER PROFILE
// ==========================================
export const DEFAULT_MANAGER_PROFILE: ManagerProfile = {
  name: 'Strategic Founder / CMO',
  skillLevel: 2,
  maxMonthlyFocusPoints: 40,
  availableFocusPoints: 40
};
