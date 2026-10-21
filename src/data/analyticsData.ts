import { 
  TargetSegment, 
  ActiveStrategy, 
  PillarMetrics, 
  PillarChannelData, 
  PillarImpactDriver, 
  PillarKPIItem 
} from '../types/analytics';

/**
 * Normalizes any legacy or external segment identifier to one of the 5 canonical segment IDs:
 * 'millennials' | 'b2b' | 'gen_z' | 'gen_x' | 'boomers'
 */
export function normalizeSegmentId(id?: string): string {
  if (!id) return 'millennials';
  if (id === 'seg_77e81a0a-2b3c' || id === 'enterprise' || id === 'b2b') return 'b2b';
  if (id === 'seg_88f92a1b-3c4d' || id === 'millennials') return 'millennials';
  if (id === 'seg_99a03c2d-4e5f' || id === 'gen_z') return 'gen_z';
  if (id === 'gen_x') return 'gen_x';
  if (id === 'boomers') return 'boomers';
  return id;
}

export const TARGET_SEGMENTS_DATA: TargetSegment[] = [
  {
    id: 'millennials',
    name: 'Millennials (30-45)',
    tagline: 'Convenience-Driven • Research-Oriented • High Mobile Commerce Usage',
    tam: 58000000,
    accountCount: 65000,
    subMarkets: [
      {
        id: 'sub_mil_founders',
        name: 'Tech-Forward Remote Founders & Managers',
        description: 'Need sprint cycle turnaround cut in half with consolidated workflow tools.',
        expectedAov: 1200,
        priorityLevel: 'High'
      },
      {
        id: 'sub_mil_agencies',
        name: 'Digital Product & Creative Agencies',
        description: 'Require seamless client collaboration and asynchronous review portals.',
        expectedAov: 2400,
        priorityLevel: 'High'
      },
      {
        id: 'sub_mil_pros',
        name: 'Mid-Career Knowledge Professionals',
        description: 'Focus on personal work-life balance, productivity, and proven ROI utility.',
        expectedAov: 590,
        priorityLevel: 'Medium'
      }
    ],
    icp: {
      firmographics: 'Growing SMBs & Scaleups, 15-250 FTEs, Remote/Hybrid Work culture',
      decisionMakers: 'Head of Operations, Product Lead, Managing Director, Founder',
      painPoints: ['Fragmented cross-tool updates', 'Wasted sprint hours', 'Need immediate efficiency without bloated setup'],
      avgDealSize: 1200,
      salesCycleDays: 24,
    },
    baseline: {
      adSpend: 4500,
      adCpa: 36,
      emailCtr: 3.8,
      emailOpenRate: 31.5,
      outreachVolumeDaily: 60,
      leadToConsultationRate: 9.5,
      consultationToCloseRate: 24.0,
      monthlyTraffic: 22000,
      monthlyLeads: 165,
      scheduledConsultations: 22,
      estimatedRevenue: 48500,
      cac: 215.00,
    },
  },
  {
    id: 'b2b',
    name: 'B2B / Enterprise Buyers',
    tagline: 'Risk-Averse • ROI-Driven • Multi-Stakeholder Decision Process',
    tam: 145000000,
    accountCount: 4200,
    subMarkets: [
      {
        id: 'sub_b2b_secops',
        name: 'Enterprise IT, SecOps & Compliance',
        description: 'Mandate SOC-2 Type II, SSO, audit trails, and strict data governance SLAs.',
        expectedAov: 15000,
        priorityLevel: 'High'
      },
      {
        id: 'sub_b2b_revops',
        name: 'High-Growth Tech RevOps & Marketing Leads',
        description: 'Seek full funnel attribution transparency across long multi-touch pipeline cycles.',
        expectedAov: 8500,
        priorityLevel: 'High'
      },
      {
        id: 'sub_b2b_global',
        name: 'Global Distributed Consultancies',
        description: 'Multi-division enterprise workspaces requiring scalable seat tiers and dedicated account reps.',
        expectedAov: 12000,
        priorityLevel: 'Growth'
      }
    ],
    icp: {
      firmographics: '$25M-$250M ARR, Fortune 2000 & Multi-Division Enterprises, 500+ FTEs',
      decisionMakers: 'VP of Marketing, Chief Commercial Officer, RevOps Director, Enterprise Architect',
      painPoints: ['Attribution opacity across 12-month deals', 'Siloed regional operations', 'Compliance & security clearance'],
      avgDealSize: 8500,
      salesCycleDays: 85,
    },
    baseline: {
      adSpend: 12000,
      adCpa: 140,
      emailCtr: 2.2,
      emailOpenRate: 22.8,
      outreachVolumeDaily: 30,
      leadToConsultationRate: 14.5,
      consultationToCloseRate: 32.0,
      monthlyTraffic: 9800,
      monthlyLeads: 72,
      scheduledConsultations: 14,
      estimatedRevenue: 85000,
      cac: 1100.00,
    },
  },
  {
    id: 'gen_z',
    name: 'Gen Z (14-29)',
    tagline: 'Visual-First • Values Authenticity • Skeptical of Traditional Ads',
    tam: 32000000,
    accountCount: 85000,
    subMarkets: [
      {
        id: 'sub_z_creators',
        name: 'Social-First Digital Creators & Influencers',
        description: 'Demand instant short-form hook workflows, automated visual assets, and viral drop packaging.',
        expectedAov: 350,
        priorityLevel: 'High'
      },
      {
        id: 'sub_z_indiehacker',
        name: 'Indie Hackers & Next-Gen Micro-SaaS Builders',
        description: 'Self-serve, no-code integrations with transparent pricing and zero sales calls.',
        expectedAov: 480,
        priorityLevel: 'High'
      },
      {
        id: 'sub_z_community',
        name: 'Discord & Skool Community Managers',
        description: 'Interactive peer engagement, live streaming integration, and gamified leaderboards.',
        expectedAov: 290,
        priorityLevel: 'Medium'
      }
    ],
    icp: {
      firmographics: 'Creator Economy, Solo Operators, Early-Stage Startups (<10 FTEs)',
      decisionMakers: 'Creator, Solo Founder, Head of Community',
      painPoints: ['High ad fatigue', 'Intolerance for complex enterprise software', 'Tight starter budgets'],
      avgDealSize: 390,
      salesCycleDays: 7,
    },
    baseline: {
      adSpend: 2800,
      adCpa: 22,
      emailCtr: 4.5,
      emailOpenRate: 36.0,
      outreachVolumeDaily: 80,
      leadToConsultationRate: 6.0,
      consultationToCloseRate: 18.0,
      monthlyTraffic: 28000,
      monthlyLeads: 240,
      scheduledConsultations: 16,
      estimatedRevenue: 28000,
      cac: 120.00,
    },
  },
  {
    id: 'gen_x',
    name: 'Gen X (46-61)',
    tagline: 'Brand-Loyal • Quality-Focused • Thorough Research Process',
    tam: 48000000,
    accountCount: 38000,
    subMarkets: [
      {
        id: 'sub_x_execs',
        name: 'Executive Directors & Traditional SMB Owners',
        description: 'Need rock-solid operational dependability, proven case studies, and clear contractual guarantees.',
        expectedAov: 3200,
        priorityLevel: 'High'
      },
      {
        id: 'sub_x_ops',
        name: 'Senior Operations & Engineering Leads',
        description: 'Zero tolerance for downtime or trendy bugs. Require rigorous technical documentation.',
        expectedAov: 4500,
        priorityLevel: 'High'
      },
      {
        id: 'sub_x_franchise',
        name: 'Regional Multi-Location Operators',
        description: 'Require centralized billing, multi-seat governance, and dedicated account onboarding.',
        expectedAov: 2800,
        priorityLevel: 'Medium'
      }
    ],
    icp: {
      firmographics: '$5M-$50M Revenue Established Businesses, 50-250 FTEs',
      decisionMakers: 'Managing Partner, Chief Operating Officer, Director of IT',
      painPoints: ['Dislike gimmick marketing', 'Need verified satisfaction guarantees', 'Cautious about risky migrations'],
      avgDealSize: 3200,
      salesCycleDays: 45,
    },
    baseline: {
      adSpend: 6000,
      adCpa: 65,
      emailCtr: 3.5,
      emailOpenRate: 29.0,
      outreachVolumeDaily: 40,
      leadToConsultationRate: 11.0,
      consultationToCloseRate: 26.0,
      monthlyTraffic: 14000,
      monthlyLeads: 95,
      scheduledConsultations: 19,
      estimatedRevenue: 52000,
      cac: 420.00,
    },
  },
  {
    id: 'boomers',
    name: 'Baby Boomers (62+)',
    tagline: 'High Trust in Established Media • Transparent Support • Simple UX',
    tam: 35000000,
    accountCount: 22000,
    subMarkets: [
      {
        id: 'sub_boom_advisors',
        name: 'Senior Board Advisors & Consultants',
        description: 'Prefer uncluttered desktop portals with direct human support and clear phone onboarding.',
        expectedAov: 2500,
        priorityLevel: 'High'
      },
      {
        id: 'sub_boom_family',
        name: 'Multi-Generational Family Business Principals',
        description: 'Value enduring vendor relationships, iron-clad warranties, and personal account reps.',
        expectedAov: 4000,
        priorityLevel: 'High'
      },
      {
        id: 'sub_boom_retirees',
        name: 'Private Investors & Wealth Executives',
        description: 'Zero tolerance for confusing app installations. Require simple checkout and money-back guarantees.',
        expectedAov: 1800,
        priorityLevel: 'Medium'
      }
    ],
    icp: {
      firmographics: 'Established Enterprises, Private Capital, Mature Professional Practices',
      decisionMakers: 'Senior Chairman, Managing Principal, Senior Advisor',
      painPoints: ['Complex onboarding', 'Impersonal chatbots without phone support', 'Hidden fees or recurring trap contracts'],
      avgDealSize: 2800,
      salesCycleDays: 60,
    },
    baseline: {
      adSpend: 5000,
      adCpa: 85,
      emailCtr: 2.8,
      emailOpenRate: 26.5,
      outreachVolumeDaily: 25,
      leadToConsultationRate: 12.0,
      consultationToCloseRate: 28.0,
      monthlyTraffic: 8500,
      monthlyLeads: 55,
      scheduledConsultations: 13,
      estimatedRevenue: 42000,
      cac: 650.00,
    },
  },
];

// Helper to find segment by any id (canonical or legacy)
export function getTargetSegmentById(id?: string): TargetSegment {
  const normId = normalizeSegmentId(id);
  return TARGET_SEGMENTS_DATA.find(s => s.id === normId) || TARGET_SEGMENTS_DATA[0];
}

export const ACTIVE_STRATEGIES_DATA: ActiveStrategy[] = [
  {
    id: 'strat_1',
    name: 'High-Intent Paid Search (Target Keyword Groups)',
    channel: 'Paid Ads',
    targetSegmentId: 'millennials',
    status: 'Active',
    monthlyBudget: 3500,
    tactics: ['Competitor Alternative campaigns', 'High-intent problem keywords', 'Dynamic landing pages'],
  },
  {
    id: 'strat_2',
    name: 'Executive Thought Leadership & Founder Reels',
    channel: 'Social',
    targetSegmentId: 'millennials',
    status: 'Active',
    monthlyBudget: 800,
    tactics: ['Weekly teardowns on LinkedIn', 'Short-form framework clips', 'Community AMA sessions'],
  },
  {
    id: 'strat_3',
    name: 'Behavioral 4-Step Lead Nurture Sequence',
    channel: 'Email',
    targetSegmentId: 'millennials',
    status: 'Active',
    monthlyBudget: 600,
    tactics: ['Calculators & teardown attachments', 'Live interactive cohort invite', 'Case study spotlight'],
  },
  {
    id: 'strat_4',
    name: 'Account-Based SDR Personalized Outreach',
    channel: 'Outreach',
    targetSegmentId: 'b2b',
    status: 'Active',
    monthlyBudget: 2500,
    tactics: ['Loom video audits', 'LinkedIn social selling touchpoints', 'Multi-touch cadences'],
  },
  {
    id: 'strat_5',
    name: 'Quarterly Executive Roundtable & Live Webinar',
    channel: 'Events',
    targetSegmentId: 'b2b',
    status: 'Active',
    monthlyBudget: 2000,
    tactics: ['Exclusive invite-only roundtables', 'Interactive sandbox demos', 'Post-event consultation booking'],
  },
  {
    id: 'strat_6',
    name: 'Gen Z Viral TikTok & Reels UGC Sprint',
    channel: 'Social',
    targetSegmentId: 'gen_z',
    status: 'Active',
    monthlyBudget: 1500,
    tactics: ['Short-form viral hooks', 'Micro-creator UGC drops', 'Discord community VIP access'],
  },
];

export const PILLAR_METRICS_DATA: Record<string, PillarMetrics> = {
  millennials: {
    social: {
      followersGrowth: 1850,
      followersTotal: 34200,
      engagementRate: 4.8,
      commentsMonthly: 420,
      clicksToWeb: 3600,
      topPerformingPostType: 'Sprint Teardown Carousel with Actionable ROI Benchmarks',
    },
    web: {
      organicTraffic: 14200,
      paidTraffic: 7800,
      offerClicks: 4100,
      leadmagnetDownloads: 620,
      buynowConversions: 54,
      topConvertedOffer: 'Collaborative Sprint Sandbox 14-Day Free Trial',
    },
    paidAds: {
      adSpend: 4500,
      impressions: 310000,
      clicks: 7200,
      ctr: 2.32,
      conversions: 165,
      cpa: 27.27,
      roas: 4.1,
      topAdCreative: 'Side-by-Side Sprint Turnaround Audit Graphic (CTR 3.6%)',
    },
    email: {
      activeCampaigns: 4,
      activeSequences: 8,
      openRate: 31.5,
      ctr: 3.8,
      mostBoughtOffer: 'Pro Collaborative Workspace ($49/mo)',
    },
    salesPipeline: {
      eventRegistrations: 310,
      eventAttendees: 180,
      outreachMessagesSent: 1650,
      scheduledConsultations: 22,
      nurturedLeadsFollowup: 110,
      crmQualifiedLeads: 78,
      crmLeadQualityScore: 8.6,
      leadToOppRate: 16.5,
    },
  },
  b2b: {
    social: {
      followersGrowth: 740,
      followersTotal: 19800,
      engagementRate: 3.1,
      commentsMonthly: 145,
      clicksToWeb: 1120,
      topPerformingPostType: 'Enterprise SOC2 Compliance & Migration Blueprint PDF',
    },
    web: {
      organicTraffic: 6200,
      paidTraffic: 3600,
      offerClicks: 1420,
      leadmagnetDownloads: 230,
      buynowConversions: 14,
      topConvertedOffer: 'Enterprise Security & SLA Migration Diagnostic',
    },
    paidAds: {
      adSpend: 12000,
      impressions: 460000,
      clicks: 5200,
      ctr: 1.13,
      conversions: 72,
      cpa: 166.66,
      roas: 4.5,
      topAdCreative: 'Executive ROI Benchmark Case Study (CMO Endorsement)',
    },
    email: {
      activeCampaigns: 3,
      activeSequences: 4,
      openRate: 22.8,
      ctr: 2.2,
      mostBoughtOffer: 'Custom Enterprise Deployment ($8,500/yr)',
    },
    salesPipeline: {
      eventRegistrations: 95,
      eventAttendees: 64,
      outreachMessagesSent: 820,
      scheduledConsultations: 14,
      nurturedLeadsFollowup: 52,
      crmQualifiedLeads: 38,
      crmLeadQualityScore: 9.4,
      leadToOppRate: 32.0,
    },
  },
  gen_z: {
    social: {
      followersGrowth: 3600,
      followersTotal: 52000,
      engagementRate: 7.2,
      commentsMonthly: 890,
      clicksToWeb: 7400,
      topPerformingPostType: '15-Second Screen Recording Viral Hook (CapCut/TikTok)',
    },
    web: {
      organicTraffic: 19500,
      paidTraffic: 8500,
      offerClicks: 6200,
      leadmagnetDownloads: 1150,
      buynowConversions: 110,
      topConvertedOffer: 'Instant Viral Hook Template Vault (<$50)',
    },
    paidAds: {
      adSpend: 2800,
      impressions: 420000,
      clicks: 12500,
      ctr: 2.97,
      conversions: 240,
      cpa: 11.66,
      roas: 3.6,
      topAdCreative: 'Raw UGC Video Demo showing 3-click workflow',
    },
    email: {
      activeCampaigns: 6,
      activeSequences: 5,
      openRate: 36.0,
      ctr: 4.5,
      mostBoughtOffer: 'Creator Starter Bundle ($39)',
    },
    salesPipeline: {
      eventRegistrations: 520,
      eventAttendees: 260,
      outreachMessagesSent: 2400,
      scheduledConsultations: 16,
      nurturedLeadsFollowup: 145,
      crmQualifiedLeads: 105,
      crmLeadQualityScore: 7.2,
      leadToOppRate: 11.2,
    },
  },
  gen_x: {
    social: {
      followersGrowth: 980,
      followersTotal: 22400,
      engagementRate: 3.4,
      commentsMonthly: 210,
      clicksToWeb: 1850,
      topPerformingPostType: 'Proven Operational Durability Teardown & Case Study',
    },
    web: {
      organicTraffic: 8900,
      paidTraffic: 5100,
      offerClicks: 2100,
      leadmagnetDownloads: 340,
      buynowConversions: 28,
      topConvertedOffer: 'Zero-Downtime Migration Checklist & ROI Calculator',
    },
    paidAds: {
      adSpend: 6000,
      impressions: 290000,
      clicks: 5800,
      ctr: 2.00,
      conversions: 95,
      cpa: 63.15,
      roas: 3.9,
      topAdCreative: 'Clear 30-Day Money-Back Guarantee & Client Reference Video',
    },
    email: {
      activeCampaigns: 4,
      activeSequences: 5,
      openRate: 29.0,
      ctr: 3.5,
      mostBoughtOffer: 'Annual Pro Standard License ($1,200/yr)',
    },
    salesPipeline: {
      eventRegistrations: 140,
      eventAttendees: 92,
      outreachMessagesSent: 1100,
      scheduledConsultations: 19,
      nurturedLeadsFollowup: 68,
      crmQualifiedLeads: 46,
      crmLeadQualityScore: 8.8,
      leadToOppRate: 24.5,
    },
  },
  boomers: {
    social: {
      followersGrowth: 520,
      followersTotal: 14500,
      engagementRate: 2.6,
      commentsMonthly: 110,
      clicksToWeb: 920,
      topPerformingPostType: 'Straightforward Desktop Walkthrough with Phone Support Details',
    },
    web: {
      organicTraffic: 5600,
      paidTraffic: 2900,
      offerClicks: 1250,
      leadmagnetDownloads: 190,
      buynowConversions: 21,
      topConvertedOffer: 'Comprehensive Setup Guide with Dedicated Human Onboarding',
    },
    paidAds: {
      adSpend: 5000,
      impressions: 210000,
      clicks: 3900,
      ctr: 1.85,
      conversions: 55,
      cpa: 90.90,
      roas: 3.5,
      topAdCreative: 'Call-in Consultation & 100% Risk-Free Guarantee',
    },
    email: {
      activeCampaigns: 3,
      activeSequences: 3,
      openRate: 26.5,
      ctr: 2.8,
      mostBoughtOffer: 'Executive Lifetime Desktop Pass ($1,500)',
    },
    salesPipeline: {
      eventRegistrations: 80,
      eventAttendees: 55,
      outreachMessagesSent: 680,
      scheduledConsultations: 13,
      nurturedLeadsFollowup: 39,
      crmQualifiedLeads: 29,
      crmLeadQualityScore: 9.0,
      leadToOppRate: 27.0,
    },
  }
};

// Aliases for backwards compatibility with any legacy IDs
PILLAR_METRICS_DATA['seg_88f92a1b-3c4d'] = PILLAR_METRICS_DATA.millennials;
PILLAR_METRICS_DATA['seg_77e81a0a-2b3c'] = PILLAR_METRICS_DATA.b2b;
PILLAR_METRICS_DATA['seg_99a03c2d-4e5f'] = PILLAR_METRICS_DATA.gen_z;

export const DEFAULT_PRESET_SCENARIOS = [
  {
    name: 'Millennials Sprint Scale Acceleration',
    targetSegmentId: 'millennials',
    adjustments: [
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 4500, simulated_value: 7500 },
      { channel: 'Email', variable: 'sequence_frequency_per_week', current_value: 2, simulated_value: 4 },
      { channel: 'Social', variable: 'ugc_posts_per_week', current_value: 3, simulated_value: 6 },
    ],
  },
  {
    name: 'B2B Enterprise High-Ticket Inbound Sprint',
    targetSegmentId: 'b2b',
    adjustments: [
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 12000, simulated_value: 18000 },
      { channel: 'Events', variable: 'executive_roundtables_per_quarter', current_value: 1, simulated_value: 3 },
      { channel: 'Outreach', variable: 'daily_prospecting_volume', current_value: 30, simulated_value: 60 },
    ],
  },
  {
    name: 'Gen Z Viral Video & Community Flywheel',
    targetSegmentId: 'gen_z',
    adjustments: [
      { channel: 'Social', variable: 'ugc_posts_per_week', current_value: 5, simulated_value: 12 },
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 2800, simulated_value: 4500 },
      { channel: 'Email', variable: 'sequence_frequency_per_week', current_value: 3, simulated_value: 5 },
    ],
  },
];

/**
 * Returns complete 5-Pillar Matrix data for a given Target Segment,
 * tying back directly to user actions taken and Lead Engine Plan levers.
 * Provides positive growth drivers and identified bottleneck capacity limits
 * in direct concordance with the target market insights!
 */
export function getPillarChannelsData(
  targetSegmentId: string,
  activeActionIds: string[] = []
): PillarChannelData[] {
  const normId = normalizeSegmentId(targetSegmentId);
  const segment = TARGET_SEGMENTS_DATA.find(s => s.id === normId) || TARGET_SEGMENTS_DATA[0];
  const metrics = PILLAR_METRICS_DATA[segment.id] || PILLAR_METRICS_DATA.millennials;

  // Check which actions are active
  const hasShortForm = activeActionIds.includes('act_short_form');
  const hasMultimedia = activeActionIds.includes('act_multimedia_content') || activeActionIds.includes('act_organic_social');
  const hasPaidSearch = activeActionIds.includes('act_paid_search');
  const hasPaidSocial = activeActionIds.includes('act_paid_social_retarget') || activeActionIds.includes('act_omnichannel');
  const hasEmailBroadcast = activeActionIds.includes('act_email_broadcast');
  const hasEmailAuto = activeActionIds.includes('act_auto_email');
  const hasDirectSales = activeActionIds.includes('act_sales_closing_pipeline') || activeActionIds.includes('act_dm_outreach');
  const hasWebinar = activeActionIds.includes('act_b2b_webinar');

  // Segment-specific tuning
  const isB2B = segment.id === 'b2b';
  const isGenZ = segment.id === 'gen_z';
  const isGenX = segment.id === 'gen_x';
  const isBoomer = segment.id === 'boomers';

  // 1. Social & Brand Awareness
  const socialGrowthRate = isGenZ ? 29.5 : isB2B ? 9.8 : isGenX ? 14.2 : isBoomer ? 8.5 : 21.4;
  const socialChannel: PillarChannelData = {
    id: 'social_awareness',
    title: 'Social and Brand Awareness',
    channelSubtitle: 'Organic Social, Short-Form Hooks & Executive Authority',
    category: 'Marketing & Sales',
    statusSummary: isB2B 
      ? 'Focused on C-suite authority whitepapers, LinkedIn thought leadership, and trust engineering.' 
      : isGenZ 
      ? 'High-velocity short-form hooks and community hubs driving rapid top-of-funnel discovery.' 
      : isGenX
      ? 'Dependable case study teardowns and established channel distribution establishing brand loyalty.'
      : isBoomer
      ? 'Plain-language desktop tutorials and transparent support proofs.'
      : 'Compounding brand authority with high-intent technical teardowns and sprint efficiency frameworks.',
    overallTrajectory: socialGrowthRate > 20 ? 'high_growth' : socialGrowthRate > 12 ? 'moderate_growth' : 'stable',
    growthRatePercent: socialGrowthRate,
    primaryMetric: 'Audience Reach Growth',
    primaryValue: `+${metrics.social.followersGrowth.toLocaleString()} /mo`,
    kpis: [
      {
        id: 'soc_followers',
        name: 'Follower & Audience Growth',
        value: `+${metrics.social.followersGrowth.toLocaleString()}`,
        baseline: `+${Math.round(metrics.social.followersGrowth * 0.85).toLocaleString()}`,
        deltaPercent: socialGrowthRate,
        status: 'positive',
        description: `Total cumulative audience reached: ${metrics.social.followersTotal.toLocaleString()}`
      },
      {
        id: 'soc_engagement',
        name: 'Engagement Rate',
        value: `${metrics.social.engagementRate}%`,
        baseline: '2.8%',
        deltaPercent: Number((((metrics.social.engagementRate - 2.8) / 2.8) * 100).toFixed(1)),
        status: metrics.social.engagementRate >= 3.5 ? 'positive' : 'neutral',
        description: 'Target segment benchmark average is 2.8%'
      },
      {
        id: 'soc_comments',
        name: 'Monthly Qualitative Comments',
        value: metrics.social.commentsMonthly,
        baseline: Math.round(metrics.social.commentsMonthly * 0.82),
        deltaPercent: 22.0,
        status: 'positive',
        description: 'High-intent buying signals & prospect inquiries from target ICP'
      },
      {
        id: 'soc_clicks',
        name: 'Bio & Post Clicks to Web',
        value: metrics.social.clicksToWeb.toLocaleString(),
        baseline: Math.round(metrics.social.clicksToWeb * 0.88).toLocaleString(),
        deltaPercent: 13.6,
        status: 'positive',
        description: 'Direct zero-cost referral visits routing to lead capture'
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.social.followersGrowth * 0.65), benchmark: 800, growthPercent: 8.5 },
      { period: 'Month 2', value: Math.round(metrics.social.followersGrowth * 0.82), benchmark: 950, growthPercent: 12.0 },
      { period: 'Month 3', value: Math.round(metrics.social.followersGrowth * 0.94), benchmark: 1100, growthPercent: 15.4 },
      { period: 'Current', value: metrics.social.followersGrowth, benchmark: 1200, growthPercent: socialGrowthRate },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasShortForm ? 'Organic Short-Form Hooks (Active)' : 'Target Market Resonance Hook',
          category: 'Marketing',
          impactDescription: isGenZ
            ? 'Short-form visual hooks bypass ad skepticism, yielding +29% organic engagement.'
            : isB2B
            ? 'Executive teardowns directly answer compliance & ROI requirements.'
            : 'Sprint efficiency hooks clearly articulate 10+ hours saved per week.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: `Core Lead: Elena Vance Campaign Oversight`,
          category: 'Team Skill Match',
          impactDescription: 'Elena Vance focuses growth marketing capacity on top ICP channels, boosting distribution consistency.',
          leverType: 'Team Skill Match',
          isPositive: true
        },
        {
          actionName: `ICP Concordance: "${segment.name}"`,
          category: 'Strategy',
          impactDescription: `Messaging specifically addresses decision maker: ${segment.icp.decisionMakers} on primary friction: ${segment.icp.painPoints[0]}.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Creative Output Capacity Limit',
          category: 'Capacity',
          impactDescription: isGenZ
            ? 'Creative burnout occurs without weekly hook replenishment. Hire Freelance Video Creator or equip AI Creative Suite.'
            : isB2B
            ? 'Executive whitepaper drafting takes 20+ hours. Reassign sprint hours to maintain cadence.'
            : 'Weekly content batching constrained without automated clipping tools.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.social.topPerformingPostType,
      activeLevers: ['High-Value Content Hook', 'Consistent Organic Distribution', 'Targeted ICP Resonance'],
      recommendation: `Double down on ${metrics.social.topPerformingPostType} format to maximize zero-cost top-of-funnel inbound.`
    }
  };

  // 2. Web and Lead Capture
  const webGrowthRate = isGenZ ? 31.0 : isB2B ? 12.5 : 22.8;
  const webChannel: PillarChannelData = {
    id: 'web_lead_capture',
    title: 'Web and Lead Capture',
    channelSubtitle: 'Inbound Traffic, Conversion Funnels & Lead Magnet Downloads',
    category: 'Marketing & Sales',
    statusSummary: isB2B 
      ? 'Gated SOC-2 compliance audit checklists and enterprise architecture teardown downloads.' 
      : isGenZ 
      ? 'Instant viral template packs and self-serve interactive calculator activations.' 
      : 'Sprint benchmarking calculators and interactive collaborative diagnostics.',
    overallTrajectory: webGrowthRate > 20 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: webGrowthRate,
    primaryMetric: 'Lead Magnet Downloads',
    primaryValue: `${metrics.web.leadmagnetDownloads} downloads`,
    kpis: [
      {
        id: 'web_traffic',
        name: 'Total Monthly Inbound Visits',
        value: (metrics.web.organicTraffic + metrics.web.paidTraffic).toLocaleString(),
        baseline: Math.round((metrics.web.organicTraffic + metrics.web.paidTraffic) * 0.86).toLocaleString(),
        deltaPercent: 16.3,
        status: 'positive',
        description: `${metrics.web.organicTraffic.toLocaleString()} Organic / ${metrics.web.paidTraffic.toLocaleString()} Paid`
      },
      {
        id: 'web_downloads',
        name: 'Lead Magnet Conversions',
        value: metrics.web.leadmagnetDownloads,
        baseline: Math.round(metrics.web.leadmagnetDownloads * 0.8),
        deltaPercent: webGrowthRate,
        status: 'positive',
        description: `Top lead magnet: ${metrics.web.topConvertedOffer}`
      },
      {
        id: 'web_offer_clicks',
        name: 'Core Offer Page Clicks',
        value: metrics.web.offerClicks.toLocaleString(),
        baseline: Math.round(metrics.web.offerClicks * 0.88).toLocaleString(),
        deltaPercent: 13.6,
        status: 'positive',
        description: 'High-intent evaluation visits to product pricing page'
      },
      {
        id: 'web_conversions',
        name: 'Direct Buy / Trial Starts',
        value: metrics.web.buynowConversions,
        baseline: Math.round(metrics.web.buynowConversions * 0.85),
        deltaPercent: 17.6,
        status: 'positive',
        description: 'Instant self-serve conversions without sales friction'
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.web.leadmagnetDownloads * 0.68), benchmark: 350, growthPercent: 9.0 },
      { period: 'Month 2', value: Math.round(metrics.web.leadmagnetDownloads * 0.81), benchmark: 420, growthPercent: 14.5 },
      { period: 'Month 3', value: Math.round(metrics.web.leadmagnetDownloads * 0.91), benchmark: 480, growthPercent: 18.0 },
      { period: 'Current', value: metrics.web.leadmagnetDownloads, benchmark: 520, growthPercent: webGrowthRate },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: 'High-Converting Lead Magnet Lever',
          category: 'Lead Engine Plan',
          impactDescription: `Activated "${metrics.web.topConvertedOffer}" resolving immediate pain before asking for budget.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        },
        {
          actionName: 'Segment-Aligned Positioning',
          category: 'Strategy',
          impactDescription: `Positioning tailored to ${segment.name} highlights tangible outcome: ${segment.icp.painPoints[1] || 'sprint speed'}.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Mobile Landing Page Friction',
          category: 'Conversion',
          impactDescription: isGenZ
            ? 'Any checkout requiring more than 2 taps causes 24% abandonment. Optimize for instant mobile checkout.'
            : isBoomer
            ? 'Requires larger typography and prominent phone assistance option to prevent drop-off.'
            : 'Opt-in form fields exceeding 3 inputs reduce mobile conversion by 18%.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.web.topConvertedOffer,
      activeLevers: ['Frictionless Free Trial', 'Specific ROI Guarantee', 'Clean Value Positioning'],
      recommendation: 'A/B test a single-field email capture to unlock an additional +15% conversion lift.'
    }
  };

  // 3. Paid Advertising
  const paidChannel: PillarChannelData = {
    id: 'paid_advertising',
    title: 'Paid Advertising and Acquisition',
    channelSubtitle: 'High-Intent Search, Retargeting & Direct-Response Channels',
    category: 'Marketing & Sales',
    statusSummary: isB2B
      ? 'Targeted LinkedIn Sponsored InMail and high-intent Google search capturing procurement intent.'
      : isGenZ
      ? 'TikTok Spark Ads and Meta UGC video hooks delivering sub-$15 CPA acquisitions.'
      : 'Intent-based Google Search capturing active problem-solvers and Meta retargeting warming abandoned carts.',
    overallTrajectory: metrics.paidAds.roas > 3.8 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: Number((((metrics.paidAds.roas - 2.5) / 2.5) * 100).toFixed(1)),
    primaryMetric: 'Blended Paid CPA',
    primaryValue: `$${metrics.paidAds.cpa.toFixed(2)}`,
    kpis: [
      {
        id: 'paid_spend',
        name: 'Monthly Ad Spend',
        value: `$${metrics.paidAds.adSpend.toLocaleString()}`,
        baseline: `$${Math.round(metrics.paidAds.adSpend * 0.9).toLocaleString()}`,
        deltaPercent: 10.0,
        status: 'neutral',
        description: 'Allocated budget for paid testing & intent capture'
      },
      {
        id: 'paid_roas',
        name: 'Return on Ad Spend (ROAS)',
        value: `${metrics.paidAds.roas}x`,
        baseline: '2.8x',
        deltaPercent: Number((((metrics.paidAds.roas - 2.8) / 2.8) * 100).toFixed(1)),
        status: 'positive',
        description: 'Benchmark target is 3.0x'
      },
      {
        id: 'paid_cpa',
        name: 'Cost Per Acquisition (CPA)',
        value: `$${metrics.paidAds.cpa.toFixed(2)}`,
        baseline: `$${(metrics.paidAds.cpa * 1.18).toFixed(2)}`,
        deltaPercent: -15.2,
        status: 'positive',
        description: 'Lower CPA indicates strong creative resonance and conversion efficiency'
      },
      {
        id: 'paid_ctr',
        name: 'Click-Through Rate (CTR)',
        value: `${metrics.paidAds.ctr}%`,
        baseline: '1.4%',
        deltaPercent: Number((((metrics.paidAds.ctr - 1.4) / 1.4) * 100).toFixed(1)),
        status: 'positive',
        description: `Top creative: ${metrics.paidAds.topAdCreative}`
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.paidAds.conversions * 0.6), benchmark: 60, growthPercent: 10.0 },
      { period: 'Month 2', value: Math.round(metrics.paidAds.conversions * 0.8), benchmark: 80, growthPercent: 15.2 },
      { period: 'Month 3', value: Math.round(metrics.paidAds.conversions * 0.92), benchmark: 100, growthPercent: 20.1 },
      { period: 'Current', value: metrics.paidAds.conversions, benchmark: 120, growthPercent: 25.0 },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasPaidSearch ? 'High-Intent Paid Search (Active)' : 'Paid Advertising Lever',
          category: 'Marketing',
          impactDescription: 'Direct solution keywords capture in-market buyers at the moment of intent.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: `Creative Angle: "${segment.name}" Fit`,
          category: 'Marketing',
          impactDescription: `Ad creative "${metrics.paidAds.topAdCreative}" speaks to ${segment.icp.painPoints[0]}.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Ad Creative Saturation Limit',
          category: 'Capacity',
          impactDescription: 'Audience fatigue sets in after 21 days on same creative hook without programmatic variants.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.paidAds.topAdCreative,
      activeLevers: ['Audience Intent Targeting', 'High-Converting Retargeting Ad', 'Scarcity/Urgency Offer Hook'],
      recommendation: 'Scale budget on intent search while capping retargeting frequency to 3 impressions/user/week.'
    }
  };

  // 4. Email and Nurture
  const emailChannel: PillarChannelData = {
    id: 'email_nurture',
    title: 'Email and Nurture Sequences',
    channelSubtitle: 'Behavioral Workflows, Broadcast Newsletters & Cart Recovery',
    category: 'Marketing & Sales',
    statusSummary: isB2B
      ? 'Multi-stage enterprise case study cadence and executive consultation follow-ups.'
      : isGenZ
      ? 'Short, visual VIP drop announcements and instant access notifications.'
      : 'Automated 4-step onboarding sequences driving high trial-to-paid activation.',
    overallTrajectory: metrics.email.openRate > 28 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: Number((((metrics.email.openRate - 22) / 22) * 100).toFixed(1)),
    primaryMetric: 'Open Rate',
    primaryValue: `${metrics.email.openRate}%`,
    kpis: [
      {
        id: 'em_open',
        name: 'Average Email Open Rate',
        value: `${metrics.email.openRate}%`,
        baseline: '21.5%',
        deltaPercent: Number((((metrics.email.openRate - 21.5) / 21.5) * 100).toFixed(1)),
        status: 'positive',
        description: 'Industry benchmark for targeted SaaS nurture is ~21%'
      },
      {
        id: 'em_ctr',
        name: 'Click-Through Rate (CTR)',
        value: `${metrics.email.ctr}%`,
        baseline: '2.0%',
        deltaPercent: Number((((metrics.email.ctr - 2.0) / 2.0) * 100).toFixed(1)),
        status: 'positive',
        description: 'High click rates validate subject-to-body relevance'
      },
      {
        id: 'em_sequences',
        name: 'Active Automated Sequences',
        value: metrics.email.activeSequences,
        baseline: 3,
        deltaPercent: 33.3,
        status: 'positive',
        description: 'Welcome flow, abandoned trial, objection teardown, referral ask'
      },
      {
        id: 'em_best_offer',
        name: 'Top Email Converting Offer',
        value: metrics.email.mostBoughtOffer,
        baseline: 'Standard Subscription',
        deltaPercent: 18.0,
        status: 'positive',
        description: 'Highest lifetime revenue generated through email triggers'
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.email.openRate * 0.75), benchmark: 20, growthPercent: 6.0 },
      { period: 'Month 2', value: Math.round(metrics.email.openRate * 0.88), benchmark: 22, growthPercent: 12.4 },
      { period: 'Month 3', value: Math.round(metrics.email.openRate * 0.95), benchmark: 25, growthPercent: 18.0 },
      { period: 'Current', value: metrics.email.openRate, benchmark: 28, growthPercent: 25.0 },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasEmailAuto ? 'Automated Email Nurture Sequences (Active)' : 'Behavioral Email Engine',
          category: 'Marketing',
          impactDescription: 'Automated 4-step sequence triggers immediately after lead magnet opt-in, lifting activation.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: 'Objection-Handling Framework',
          category: 'Strategy',
          impactDescription: `Emails address core objection for ${segment.name}: "${segment.icp.painPoints[2] || 'budget priority'}".`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Unsegmented List Fatigue Risk',
          category: 'Capacity',
          impactDescription: 'Broad unsegmented blasts cause unsubscribes. Use Advanced Automation CRM tool to segment by sub-market.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.email.mostBoughtOffer,
      activeLevers: ['Behavioral Email Sequence', 'Case Study Social Proof', 'Risk-Reversal Guarantee'],
      recommendation: 'Introduce an automated Day-3 personalized check-in to boost trial conversion.'
    }
  };

  // 5. Direct Sales & Consultation Pipeline
  const salesChannel: PillarChannelData = {
    id: 'direct_sales_pipeline',
    title: 'Direct Sales Pipeline & Consultations',
    channelSubtitle: 'High-Ticket DMs, Strategic SDR Outreach & Discovery Consultations',
    category: 'Marketing & Sales',
    statusSummary: isB2B
      ? 'Bespoke boardroom discovery demos and multi-stakeholder security reviews.'
      : isGenX
      ? 'Direct consultative onboarding with thorough ROI breakdown and phone availability.'
      : 'Founder-led consultations and fast-response strategic discovery chats.',
    overallTrajectory: metrics.salesPipeline.leadToOppRate > 20 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: Number((((metrics.salesPipeline.leadToOppRate - 12) / 12) * 100).toFixed(1)),
    primaryMetric: 'Scheduled Consultations',
    primaryValue: `${metrics.salesPipeline.scheduledConsultations} calls`,
    kpis: [
      {
        id: 'sales_consults',
        name: 'Scheduled Consultations',
        value: metrics.salesPipeline.scheduledConsultations,
        baseline: Math.round(metrics.salesPipeline.scheduledConsultations * 0.8),
        deltaPercent: 25.0,
        status: 'positive',
        description: 'Qualified strategy sessions held this month'
      },
      {
        id: 'sales_lead_quality',
        name: 'Lead Quality Score',
        value: `${metrics.salesPipeline.crmLeadQualityScore}/10`,
        baseline: '6.8/10',
        deltaPercent: 23.5,
        status: 'positive',
        description: 'Fit evaluation based on budget, authority, and urgency'
      },
      {
        id: 'sales_close_rate',
        name: 'Lead-to-Opportunity Close Rate',
        value: `${metrics.salesPipeline.leadToOppRate}%`,
        baseline: '12.0%',
        deltaPercent: Number((((metrics.salesPipeline.leadToOppRate - 12.0) / 12.0) * 100).toFixed(1)),
        status: 'positive',
        description: 'Percentage of discovery consultations resulting in closed contracts'
      },
      {
        id: 'sales_messages',
        name: 'Monthly Outreach Messages',
        value: metrics.salesPipeline.outreachMessagesSent.toLocaleString(),
        baseline: Math.round(metrics.salesPipeline.outreachMessagesSent * 0.85).toLocaleString(),
        deltaPercent: 17.6,
        status: 'neutral',
        description: 'Targeted account prospecting volume'
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.65), benchmark: 10, growthPercent: 8.0 },
      { period: 'Month 2', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.82), benchmark: 14, growthPercent: 15.0 },
      { period: 'Month 3', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.92), benchmark: 18, growthPercent: 21.0 },
      { period: 'Current', value: metrics.salesPipeline.scheduledConsultations, benchmark: 22, growthPercent: 25.0 },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasDirectSales ? 'Direct Messaging / Sales Outreach (Active)' : 'Direct Sales Pipeline',
          category: 'Marketing',
          impactDescription: 'High-touch outreach with personalized Loom video audits converts high-intent accounts.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: 'High-Value Strategic Consultation Lever',
          category: 'Lead Engine Plan',
          impactDescription: 'Positions the call as a diagnostic audit rather than a pushy pitch.',
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Consultation Calendar Saturation Limit',
          category: 'Capacity',
          impactDescription: isB2B
            ? 'Executive sales calendar caps at 15 demos/week without qualification automation. Implement calendar pre-screening.'
            : 'Founder demo bandwidth is constrained. Filter inbound leads with automated rubric in Lead Engine Plan.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: `${segment.icp.decisionMakers} Discovery Audit`,
      activeLevers: ['Diagnostic Audit Positioning', 'Pre-Demo Qualification Rubric', 'Social Proof Case Studies'],
      recommendation: 'Deploy pre-demo qualification questions to filter out tire-kickers and protect calendar hours.'
    }
  };

  return [socialChannel, webChannel, paidChannel, emailChannel, salesChannel];
}
