import { 
  TargetSegment, 
  ActiveStrategy, 
  PillarMetrics, 
  PillarChannelData, 
  PillarImpactDriver, 
  PillarKPIItem 
} from '../types/analytics';

export const TARGET_SEGMENTS_DATA: TargetSegment[] = [
  {
    id: 'seg_88f92a1b-3c4d',
    name: 'Mid-Market Enterprise',
    tagline: '100-999 Employees • High Velocity Growth Tech & Services',
    tam: 42000000,
    accountCount: 14500,
    icp: {
      firmographics: '$15M-$100M ARR, Tech/Fintech/HealthTech, 100-999 FTEs',
      decisionMakers: 'VP of Marketing, Head of Growth, RevOps Director',
      painPoints: ['Fragmented cross-channel reporting', 'Rising acquisition costs', 'Slow pipeline velocity'],
      avgDealSize: 2000,
      salesCycleDays: 38,
    },
    baseline: {
      adSpend: 5000,
      adCpa: 45,
      emailCtr: 3.2,
      emailOpenRate: 28.4,
      outreachVolumeDaily: 50,
      leadToConsultationRate: 8.0,
      consultationToCloseRate: 22.0,
      monthlyTraffic: 18500,
      monthlyLeads: 120,
      scheduledConsultations: 18,
      estimatedRevenue: 36000,
      cac: 277.77,
    },
  },
  {
    id: 'seg_77e81a0a-2b3c',
    name: 'Enterprise Buyers',
    tagline: '1,000+ Employees • Fortune 2000 & Multi-Division Orgs',
    tam: 125000000,
    accountCount: 3800,
    icp: {
      firmographics: '$100M+ Annual Revenue, Strict Compliance & Security, 1,000+ FTEs',
      decisionMakers: 'Chief Marketing Officer, Chief Commercial Officer, VP Digital',
      painPoints: ['Attribution opacity across 12-month deals', 'Siloed regional data', 'Governance & SOC2 requirements'],
      avgDealSize: 8500,
      salesCycleDays: 94,
    },
    baseline: {
      adSpend: 12000,
      adCpa: 140,
      emailCtr: 2.1,
      emailOpenRate: 22.8,
      outreachVolumeDaily: 25,
      leadToConsultationRate: 14.0,
      consultationToCloseRate: 30.0,
      monthlyTraffic: 9200,
      monthlyLeads: 65,
      scheduledConsultations: 12,
      estimatedRevenue: 76500,
      cac: 1250.00,
    },
  },
  {
    id: 'seg_99a03c2d-4e5f',
    name: 'SMB Decision Makers',
    tagline: '10-99 Employees • Self-Serve to Light-Touch SaaS Buyers',
    tam: 28000000,
    accountCount: 48000,
    icp: {
      firmographics: '$1M-$15M Revenue, Founder-Led or Lean Marketing Teams',
      decisionMakers: 'Founder/CEO, Solo Marketer, Operations Lead',
      painPoints: ['Limited budget for costly consultants', 'Need immediate ROI within 14 days', 'Overwhelmed by complex tools'],
      avgDealSize: 650,
      salesCycleDays: 12,
    },
    baseline: {
      adSpend: 3200,
      adCpa: 28,
      emailCtr: 4.8,
      emailOpenRate: 34.2,
      outreachVolumeDaily: 75,
      leadToConsultationRate: 5.5,
      consultationToCloseRate: 18.0,
      monthlyTraffic: 24000,
      monthlyLeads: 210,
      scheduledConsultations: 24,
      estimatedRevenue: 24500,
      cac: 152.38,
    },
  },
];

export const ACTIVE_STRATEGIES_DATA: ActiveStrategy[] = [
  {
    id: 'strat_1',
    name: 'High-Intent Paid Search (Target Keyword Groups)',
    channel: 'Paid Ads',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    status: 'Active',
    monthlyBudget: 3500,
    tactics: ['Competitor Alternative campaigns', 'High-intent B2B problem keywords', 'Dynamic landing pages'],
  },
  {
    id: 'strat_2',
    name: 'Executive Thought Leadership & Founder Reels',
    channel: 'Social',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    status: 'Active',
    monthlyBudget: 800,
    tactics: ['Weekly teardowns on LinkedIn', 'Short-form framework clips', 'Community AMA sessions'],
  },
  {
    id: 'strat_3',
    name: 'Behavioral 4-Step Lead Nurture Sequence',
    channel: 'Email',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    status: 'Active',
    monthlyBudget: 600,
    tactics: ['Calculators & teardown attachments', 'Live interactive cohort invite', 'Case study spotlight'],
  },
  {
    id: 'strat_4',
    name: 'Account-Based SDR Personalized Outreach',
    channel: 'Outreach',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    status: 'Active',
    monthlyBudget: 1800,
    tactics: ['Loom video audits', 'LinkedIn social selling touchpoints', 'Multi-touch cadences'],
  },
  {
    id: 'strat_5',
    name: 'Quarterly Executive Roundtable & Live Webinar',
    channel: 'Events',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    status: 'Active',
    monthlyBudget: 1200,
    tactics: ['Exclusive invite-only roundtables', 'Interactive sandbox demos', 'Post-event consultation booking'],
  },
  // Enterprise strategies
  {
    id: 'strat_6',
    name: 'Enterprise ABM Display & LinkedIn Sponsored InMail',
    channel: 'Paid Ads',
    targetSegmentId: 'seg_77e81a0a-2b3c',
    status: 'Active',
    monthlyBudget: 7500,
    tactics: ['Tier 1 target account targeting', 'Whitepaper downloads for Director+', 'Retargeting with customer proof'],
  },
  {
    id: 'strat_7',
    name: 'C-Suite VIP Dinner & Private Briefings',
    channel: 'Events',
    targetSegmentId: 'seg_77e81a0a-2b3c',
    status: 'Active',
    monthlyBudget: 4500,
    tactics: ['Quarterly dinner in NY & SF', 'Private benchmarking surveys', 'Bespoke boardroom presentations'],
  },
  // SMB strategies
  {
    id: 'strat_8',
    name: 'Meta & TikTok Direct-Response Flash Promos',
    channel: 'Paid Ads',
    targetSegmentId: 'seg_99a03c2d-4e5f',
    status: 'Active',
    monthlyBudget: 2200,
    tactics: ['Founder story video ad', 'Free ROI calculator hook', 'Limited-time starter bundle discount'],
  },
];

export const PILLAR_METRICS_DATA: Record<string, PillarMetrics> = {
  'seg_88f92a1b-3c4d': {
    social: {
      followersGrowth: 1420,
      followersTotal: 28450,
      engagementRate: 4.6,
      commentsMonthly: 380,
      clicksToWeb: 2840,
      topPerformingPostType: 'Teardown Carousel with Actionable Benchmarks',
    },
    web: {
      organicTraffic: 11200,
      paidTraffic: 7300,
      offerClicks: 3450,
      leadmagnetDownloads: 540,
      buynowConversions: 42,
      topConvertedOffer: 'Growth Sandbox 14-Day Free Sprint',
    },
    paidAds: {
      adSpend: 5000,
      impressions: 284000,
      clicks: 6420,
      ctr: 2.26,
      conversions: 120,
      cpa: 41.67,
      roas: 3.8,
      topAdCreative: 'Side-by-Side Funnel Audit Graphic (CTR 3.4%)',
    },
    email: {
      activeCampaigns: 4,
      activeSequences: 7,
      openRate: 28.4,
      ctr: 3.2,
      mostBoughtOffer: 'Mid-Market Annual Scale Plan ($2,400/yr)',
    },
    salesPipeline: {
      eventRegistrations: 280,
      eventAttendees: 145,
      outreachMessagesSent: 1500,
      scheduledConsultations: 18,
      nurturedLeadsFollowup: 94,
      crmQualifiedLeads: 62,
      crmLeadQualityScore: 8.4,
      leadToOppRate: 15.0,
    },
  },
  'seg_77e81a0a-2b3c': {
    social: {
      followersGrowth: 680,
      followersTotal: 18200,
      engagementRate: 2.8,
      commentsMonthly: 120,
      clicksToWeb: 950,
      topPerformingPostType: 'Quarterly Industry Benchmark Whitepaper PDF',
    },
    web: {
      organicTraffic: 5800,
      paidTraffic: 3400,
      offerClicks: 1180,
      leadmagnetDownloads: 190,
      buynowConversions: 9,
      topConvertedOffer: 'Enterprise SOC2 Compliance & Migration Spec',
    },
    paidAds: {
      adSpend: 12000,
      impressions: 420000,
      clicks: 4800,
      ctr: 1.14,
      conversions: 65,
      cpa: 184.62,
      roas: 4.2,
      topAdCreative: 'Executive ROI Benchmark Video (CEO Endorsement)',
    },
    email: {
      activeCampaigns: 2,
      activeSequences: 3,
      openRate: 22.8,
      ctr: 2.1,
      mostBoughtOffer: 'Custom Enterprise Deployment ($10,000+)',
    },
    salesPipeline: {
      eventRegistrations: 85,
      eventAttendees: 52,
      outreachMessagesSent: 750,
      scheduledConsultations: 12,
      nurturedLeadsFollowup: 44,
      crmQualifiedLeads: 31,
      crmLeadQualityScore: 9.3,
      leadToOppRate: 28.5,
    },
  },
  'seg_99a03c2d-4e5f': {
    social: {
      followersGrowth: 2850,
      followersTotal: 41200,
      engagementRate: 6.1,
      commentsMonthly: 640,
      clicksToWeb: 5800,
      topPerformingPostType: '30-Second Fast Workflow Hacks (Reels/TikTok)',
    },
    web: {
      organicTraffic: 15400,
      paidTraffic: 8600,
      offerClicks: 4900,
      leadmagnetDownloads: 880,
      buynowConversions: 84,
      topConvertedOffer: 'Self-Serve Starter Bundle ($49/mo)',
    },
    paidAds: {
      adSpend: 3200,
      impressions: 340000,
      clicks: 9800,
      ctr: 2.88,
      conversions: 210,
      cpa: 15.24,
      roas: 3.4,
      topAdCreative: 'Real Screen Recording UGC with ROI Hook',
    },
    email: {
      activeCampaigns: 6,
      activeSequences: 5,
      openRate: 34.2,
      ctr: 4.8,
      mostBoughtOffer: 'Starter Pro Lifetime Pass ($499)',
    },
    salesPipeline: {
      eventRegistrations: 450,
      eventAttendees: 210,
      outreachMessagesSent: 2250,
      scheduledConsultations: 24,
      nurturedLeadsFollowup: 130,
      crmQualifiedLeads: 95,
      crmLeadQualityScore: 7.1,
      leadToOppRate: 9.8,
    },
  },
};

export const DEFAULT_PRESET_SCENARIOS = [
  {
    name: 'Q4 Budget Realignment - Mid-Market Focus',
    targetSegmentId: 'seg_88f92a1b-3c4d',
    adjustments: [
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 5000, simulated_value: 8500 },
      { channel: 'Email', variable: 'sequence_frequency_per_week', current_value: 2, simulated_value: 3 },
      { channel: 'Outreach', variable: 'daily_prospecting_volume', current_value: 50, simulated_value: 100 },
    ],
  },
  {
    name: 'Enterprise High-Ticket Inbound Sprint',
    targetSegmentId: 'seg_77e81a0a-2b3c',
    adjustments: [
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 12000, simulated_value: 18000 },
      { channel: 'Events', variable: 'executive_roundtables_per_quarter', current_value: 1, simulated_value: 3 },
      { channel: 'Outreach', variable: 'daily_prospecting_volume', current_value: 25, simulated_value: 50 },
    ],
  },
  {
    name: 'SMB Rapid Flywheel Boost',
    targetSegmentId: 'seg_99a03c2d-4e5f',
    adjustments: [
      { channel: 'Paid Ads', variable: 'ad_spend', current_value: 3200, simulated_value: 5000 },
      { channel: 'Email', variable: 'sequence_frequency_per_week', current_value: 3, simulated_value: 5 },
      { channel: 'Social', variable: 'ugc_posts_per_week', current_value: 4, simulated_value: 8 },
    ],
  },
];

/**
 * Returns complete, marketing-focused 5-Pillar Matrix data for a given Target Segment,
 * tying back to user actions taken and Lead Engine Plan levers.
 */
export function getPillarChannelsData(
  targetSegmentId: string,
  activeActionIds: string[] = []
): PillarChannelData[] {
  const segment = TARGET_SEGMENTS_DATA.find(s => s.id === targetSegmentId) || TARGET_SEGMENTS_DATA[0];
  const metrics = PILLAR_METRICS_DATA[segment.id] || PILLAR_METRICS_DATA['seg_88f92a1b-3c4d'];

  // Check which actions are active
  const hasShortForm = activeActionIds.includes('act_short_form');
  const hasMultimedia = activeActionIds.includes('act_multimedia_content') || activeActionIds.includes('act_organic_social');
  const hasPaidSearch = activeActionIds.includes('act_paid_search');
  const hasPaidSocial = activeActionIds.includes('act_paid_social_retarget') || activeActionIds.includes('act_omnichannel');
  const hasEmailBroadcast = activeActionIds.includes('act_email_broadcast');
  const hasEmailAuto = activeActionIds.includes('act_auto_email');
  const hasDirectSales = activeActionIds.includes('act_sales_closing_pipeline');
  const hasOutbound = activeActionIds.includes('act_b2b_sales_outbound') || activeActionIds.includes('act_dm_outreach');
  const hasWebinar = activeActionIds.includes('act_b2b_webinar');

  const isEnterprise = segment.id === 'seg_77e81a0a-2b3c';
  const isSMB = segment.id === 'seg_99a03c2d-4e5f';

  // 1. Social & Brand Awareness
  const socialGrowthRate = isEnterprise ? 9.8 : isSMB ? 26.4 : 18.2;
  const socialChannel: PillarChannelData = {
    id: 'social_awareness',
    title: 'Social and Brand Awareness',
    channelSubtitle: 'Organic Social, Short-Form Hooks & Executive Authority',
    category: 'Marketing & Sales',
    statusSummary: isEnterprise 
      ? 'Focused on C-suite authority whitepapers & executive LinkedIn thought leadership.' 
      : isSMB 
      ? 'High-velocity viral video hooks driving rapid low-ticket discovery.' 
      : 'Compounding brand authority with high-intent technical teardowns.',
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
        description: 'Benchmark industry average is 2.8%'
      },
      {
        id: 'soc_comments',
        name: 'Monthly Qualitative Comments',
        value: metrics.social.commentsMonthly,
        baseline: Math.round(metrics.social.commentsMonthly * 0.82),
        deltaPercent: 22.0,
        status: 'positive',
        description: 'High-intent buying signals & prospect questions'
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
          actionName: hasShortForm ? 'Organic Short-Form Hooks (Active)' : 'Organic Short-Form Hooks',
          category: 'Marketing',
          impactDescription: 'High-frequency 30s hooks explaining core problem resolution without pitch fatigue.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: hasMultimedia ? 'Multimedia Content Engine (Active)' : 'Multimedia Content Engine',
          category: 'Marketing',
          impactDescription: 'Educational teardown carousels and long-form podcasts establishing organic search moat.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: `Lead Engine Hook: "${segment.name}" ICP Alignment`,
          category: 'Strategy',
          impactDescription: `Positioning message directly tailored to ${segment.icp.decisionMakers} addressing: ${segment.icp.painPoints[0]}.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Repurposing Velocity Cap',
          category: 'Capacity',
          impactDescription: 'Video production cadence constrained by team hours without automated clipping suite.',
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
  const webGrowthRate = isEnterprise ? 11.4 : isSMB ? 28.5 : 21.0;
  const webChannel: PillarChannelData = {
    id: 'web_lead_capture',
    title: 'Web and Lead Capture',
    channelSubtitle: 'Inbound Traffic, Conversion Funnels & Lead Magnet Downloads',
    category: 'Marketing & Sales',
    statusSummary: isEnterprise 
      ? 'Gated compliance audits and enterprise security teardown downloads.' 
      : isSMB 
      ? 'Self-serve pricing calculators and instant trial account activations.' 
      : 'Mid-market benchmarking calculators and interactive growth diagnostics.',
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
        description: 'Mid-funnel consideration interest'
      },
      {
        id: 'web_conversions',
        name: 'Direct Buy / Trial Starts',
        value: metrics.web.buynowConversions,
        baseline: Math.round(metrics.web.buynowConversions * 0.85),
        deltaPercent: 17.6,
        status: 'positive',
        description: 'Instant zero-touch checkouts and self-serve evaluations'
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
          impactDescription: `Activated "${metrics.web.topConvertedOffer}" solving core friction before asking for budget.`,
          leverType: 'Lead Engine Lever',
          isPositive: true
        },
        {
          actionName: 'Clean Value Positioning (Utility & ROI)',
          category: 'Strategy',
          impactDescription: 'Direct value proposition emphasizing 10+ weekly hours saved without bloated implementation.',
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Mobile Landing Page Drop-off',
          category: 'Conversion',
          impactDescription: 'Form fields above 3 inputs reduce mobile opt-in rates by 18%.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.web.topConvertedOffer,
      activeLevers: ['Lead Magnet Activated', 'Clear Value Positioning', 'Low-Friction Opt-In'],
      recommendation: 'Implement 1-click Google/Work email authentication to reduce signup abandonment.'
    }
  };

  // 3. Paid Advertising
  const paidGrowthRate = isEnterprise ? 8.2 : isSMB ? 19.4 : 15.6;
  const paidChannel: PillarChannelData = {
    id: 'paid_advertising',
    title: 'Paid Advertising',
    channelSubtitle: 'High-Intent Search Ads, Retargeting & Direct CAC Economics',
    category: 'Marketing & Sales',
    statusSummary: isEnterprise
      ? 'Targeted account-based LinkedIn InMail and executive display retargeting.'
      : isSMB
      ? 'Direct-response TikTok & Meta search ads with instant proof demos.'
      : 'Google intent search keywords capturing active buyers plus Meta retargeting.',
    overallTrajectory: paidGrowthRate > 15 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: paidGrowthRate,
    primaryMetric: 'Return on Ad Spend (ROAS)',
    primaryValue: `${metrics.paidAds.roas}x ROAS`,
    kpis: [
      {
        id: 'paid_spend',
        name: 'Monthly Ad Spend',
        value: `$${metrics.paidAds.adSpend.toLocaleString()}`,
        baseline: `$${Math.round(metrics.paidAds.adSpend * 0.9).toLocaleString()}`,
        deltaPercent: 11.1,
        status: 'neutral',
        description: 'Dedicated paid acquisition budget'
      },
      {
        id: 'paid_ctr',
        name: 'Ad Click-Through Rate (CTR)',
        value: `${metrics.paidAds.ctr}%`,
        baseline: '1.8%',
        deltaPercent: Number((((metrics.paidAds.ctr - 1.8) / 1.8) * 100).toFixed(1)),
        status: 'positive',
        description: `Top creative: ${metrics.paidAds.topAdCreative}`
      },
      {
        id: 'paid_cpa',
        name: 'Cost Per Acquisition (CPA)',
        value: `$${metrics.paidAds.cpa.toFixed(2)}`,
        baseline: `$${(metrics.paidAds.cpa * 1.15).toFixed(2)}`,
        deltaPercent: -13.0,
        status: 'positive',
        description: '13% cost reduction through negative keyword pruning'
      },
      {
        id: 'paid_roas',
        name: 'Return on Ad Spend (ROAS)',
        value: `${metrics.paidAds.roas}x`,
        baseline: `${(metrics.paidAds.roas - 0.5).toFixed(1)}x`,
        deltaPercent: Number((((metrics.paidAds.roas - (metrics.paidAds.roas - 0.5)) / (metrics.paidAds.roas - 0.5)) * 100).toFixed(1)),
        status: 'positive',
        description: `Total paid conversions: ${metrics.paidAds.conversions} leads/mo`
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.paidAds.conversions * 0.72), benchmark: 65, growthPercent: 7.2 },
      { period: 'Month 2', value: Math.round(metrics.paidAds.conversions * 0.84), benchmark: 80, growthPercent: 11.8 },
      { period: 'Month 3', value: Math.round(metrics.paidAds.conversions * 0.93), benchmark: 95, growthPercent: 14.0 },
      { period: 'Current', value: metrics.paidAds.conversions, benchmark: 110, growthPercent: paidGrowthRate },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasPaidSearch ? 'Paid Search Ads (Intent Search) (Active)' : 'Paid Search Ads (Intent Search)',
          category: 'Marketing',
          impactDescription: 'Capturing active problem-aware buyers searching for competitor alternatives.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: hasPaidSocial ? 'Paid Social Retargeting (Active)' : 'Paid Social Retargeting',
          category: 'Marketing',
          impactDescription: 'Recovers warm site visitors who abandoned sign-up with client case-study testimonials.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: 'CRM Tool Attribution Sync',
          category: 'Tool Automation',
          impactDescription: 'Passing offline conversion values back to ad algorithms to optimize for pipeline quality.',
          leverType: 'Tool Automation',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Cold Audience Ad Fatigue',
          category: 'Advertising',
          impactDescription: 'Creative fatigue sets in after 35 days without fresh video testimonials.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.paidAds.topAdCreative,
      activeLevers: ['Intent Search Keywords', 'Retargeting Sequence', 'ROAS Optimization'],
      recommendation: `Prioritize retargeting warm webinar attendees rather than increasing cold traffic budget.`
    }
  };

  // 4. Email & Nurture
  const emailGrowthRate = isEnterprise ? 12.0 : isSMB ? 22.8 : 17.5;
  const emailChannel: PillarChannelData = {
    id: 'email_nurture',
    title: 'Email',
    channelSubtitle: 'Automated Welcome Sequences, Weekly Broadcasts & Lead Incubation',
    category: 'Marketing & Sales',
    statusSummary: isEnterprise
      ? 'Executive quarterly benchmarking briefings with 1-on-1 account team sign-offs.'
      : isSMB
      ? 'Fast-paced automated onboarding drip sequences driving self-serve upgrade unlocks.'
      : 'Behavioral 4-step welcome sequence delivering 80% education and 20% conversion triggers.',
    overallTrajectory: emailGrowthRate > 18 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: emailGrowthRate,
    primaryMetric: 'Broadcast Open Rate',
    primaryValue: `${metrics.email.openRate}%`,
    kpis: [
      {
        id: 'em_open',
        name: 'Average Open Rate',
        value: `${metrics.email.openRate}%`,
        baseline: '21.5%',
        deltaPercent: Number((((metrics.email.openRate - 21.5) / 21.5) * 100).toFixed(1)),
        status: 'positive',
        description: 'Industry benchmark for software/services is 21.5%'
      },
      {
        id: 'em_ctr',
        name: 'Click-Through Rate (CTR)',
        value: `${metrics.email.ctr}%`,
        baseline: '2.0%',
        deltaPercent: Number((((metrics.email.ctr - 2.0) / 2.0) * 100).toFixed(1)),
        status: 'positive',
        description: 'Active link clicks inside onboarding and newsletter emails'
      },
      {
        id: 'em_sequences',
        name: 'Active Automated Cadences',
        value: `${metrics.email.activeSequences} Sequences`,
        baseline: '4 Sequences',
        deltaPercent: 75.0,
        status: 'positive',
        description: `${metrics.email.activeCampaigns} monthly broadcast newsletters deployed`
      },
      {
        id: 'em_offer',
        name: 'Top Selling Email Offer',
        value: metrics.email.mostBoughtOffer,
        baseline: 'Standard Tier',
        deltaPercent: emailGrowthRate,
        status: 'positive',
        description: 'Main product offer converted via email sequence triggers'
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.email.openRate * 0.85), benchmark: 20, growthPercent: 6.2 },
      { period: 'Month 2', value: Math.round(metrics.email.openRate * 0.92), benchmark: 21, growthPercent: 10.4 },
      { period: 'Month 3', value: Math.round(metrics.email.openRate * 0.97), benchmark: 22, growthPercent: 14.1 },
      { period: 'Current', value: metrics.email.openRate, benchmark: 22, growthPercent: emailGrowthRate },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasEmailBroadcast ? 'Simple Email Broadcast & Newsletter (Active)' : 'Simple Email Broadcast & Newsletter',
          category: 'Marketing',
          impactDescription: 'Weekly educational breakdowns reinforcing domain credibility and nurturing warm subscribers.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: hasEmailAuto ? 'Automated Welcome Sequences & Drips (Active)' : 'Automated Welcome Sequences & Drips',
          category: 'Marketing',
          impactDescription: 'Behavioral triggers delivering lead magnet assets instantly and escalating interest.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: '80/20 Value-First Cadence (Lead Engine Plan)',
          category: 'Strategy',
          impactDescription: 'Zero aggressive sales spam maintains spam complaints under 0.02%.',
          leverType: 'Lead Engine Lever',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Stale List Disengagement',
          category: 'Deliverability',
          impactDescription: 'Subscribers unengaged >90 days dilute sender domain reputation if not scrubbed.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: metrics.email.mostBoughtOffer,
      activeLevers: ['80/20 Nurture Strategy', 'Automated Welcome Sequence', 'High Re-engagement Triggers'],
      recommendation: 'Introduce an automated 7-day milestone check-in to trigger annual contract upgrades.'
    }
  };

  // 5. Direct Sales Pipeline
  const salesGrowthRate = isEnterprise ? 24.5 : isSMB ? 16.0 : 21.4;
  const salesChannel: PillarChannelData = {
    id: 'direct_sales_pipeline',
    title: 'Direct Sales Pipeline',
    channelSubtitle: 'B2B Outbound SDR Cadence, Consultative Demos & Account Closing',
    category: 'Marketing & Sales',
    statusSummary: isEnterprise
      ? 'Multi-threaded enterprise procurement deals with legal, security and executive sign-offs.'
      : isSMB
      ? 'Rapid 1-call demo closes and live onboarding handoffs within 12-day cycles.'
      : 'Consultative discovery calls and tailored ROI proposals for growth stage leaders.',
    overallTrajectory: salesGrowthRate > 20 ? 'high_growth' : 'moderate_growth',
    growthRatePercent: salesGrowthRate,
    primaryMetric: 'Scheduled Consultations / Demos',
    primaryValue: `${metrics.salesPipeline.scheduledConsultations} Booked /mo`,
    kpis: [
      {
        id: 'sales_consults',
        name: 'Scheduled Consultations',
        value: metrics.salesPipeline.scheduledConsultations,
        baseline: Math.round(metrics.salesPipeline.scheduledConsultations * 0.78),
        deltaPercent: salesGrowthRate,
        status: 'positive',
        description: `Lead-to-opportunity rate: ${metrics.salesPipeline.leadToOppRate}%`
      },
      {
        id: 'sales_sql',
        name: 'CRM Sales-Qualified Leads (SQL)',
        value: metrics.salesPipeline.crmQualifiedLeads,
        baseline: Math.round(metrics.salesPipeline.crmQualifiedLeads * 0.82),
        deltaPercent: 21.9,
        status: 'positive',
        description: `Lead quality rating: ${metrics.salesPipeline.crmLeadQualityScore}/10`
      },
      {
        id: 'sales_cycle',
        name: 'Average Sales Cycle',
        value: `${segment.icp.salesCycleDays} Days`,
        baseline: `${segment.icp.salesCycleDays + 6} Days`,
        deltaPercent: -13.6,
        status: 'positive',
        description: 'Shortened cycle velocity through consultative pre-qualification'
      },
      {
        id: 'sales_outbound',
        name: 'Outbound Messages Dispatched',
        value: metrics.salesPipeline.outreachMessagesSent.toLocaleString(),
        baseline: Math.round(metrics.salesPipeline.outreachMessagesSent * 0.85).toLocaleString(),
        deltaPercent: 17.6,
        status: 'positive',
        description: `${metrics.salesPipeline.nurturedLeadsFollowup} active warm follow-up threads`
      },
      {
        id: 'sales_revenue',
        name: 'Projected Monthly Pipeline Revenue',
        value: `$${segment.baseline.estimatedRevenue.toLocaleString()}`,
        baseline: `$${Math.round(segment.baseline.estimatedRevenue * 0.82).toLocaleString()}`,
        deltaPercent: salesGrowthRate,
        status: 'positive',
        description: `Average deal size: $${segment.icp.avgDealSize.toLocaleString()}`
      }
    ],
    trajectoryHistory: [
      { period: 'Month 1', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.65), benchmark: 10, growthPercent: 8.0 },
      { period: 'Month 2', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.79), benchmark: 13, growthPercent: 13.5 },
      { period: 'Month 3', value: Math.round(metrics.salesPipeline.scheduledConsultations * 0.90), benchmark: 15, growthPercent: 17.8 },
      { period: 'Current', value: metrics.salesPipeline.scheduledConsultations, benchmark: 18, growthPercent: salesGrowthRate },
    ],
    impactDrivers: {
      growthDrivers: [
        {
          actionName: hasDirectSales ? 'Direct Consultative Sales Closing Pipeline (Active)' : 'Direct Consultative Sales Closing Pipeline',
          category: 'Marketing',
          impactDescription: 'Tailored 1-on-1 ROI discovery calls that overcome objections and lock annual commitments.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: hasOutbound ? 'Outbound B2B Prospecting & SDR Cadence (Active)' : 'Outbound B2B Prospecting & SDR Cadence',
          category: 'Marketing',
          impactDescription: 'Account-based prospecting targeting decision-makers with personalized value audits.',
          leverType: 'Action Selected',
          isPositive: true
        },
        {
          actionName: hasWebinar ? 'High-Ticket B2B Inbound Masterclass Funnel (Active)' : 'High-Ticket B2B Inbound Masterclass Funnel',
          category: 'Marketing',
          impactDescription: `${metrics.salesPipeline.eventAttendees} attendees out of ${metrics.salesPipeline.eventRegistrations} registered pre-framed for direct sales calls.`,
          leverType: 'Action Selected',
          isPositive: true
        }
      ],
      bottlenecks: [
        {
          actionName: 'Closer Bandwidth Ceiling',
          category: 'Sales Capacity',
          impactDescription: 'Senior account executive calendars reach capacity at 25 demo calls/week without sales engineering support.',
          leverType: 'Resource Bottleneck',
          isPositive: false
        }
      ]
    },
    leadEngineTie: {
      targetSegmentName: segment.name,
      avatarHookAlignment: `${segment.icp.firmographics} • Decision Makers: ${segment.icp.decisionMakers}`,
      activeLevers: ['High-Touch Consultative Demo', 'Pre-Meeting ROI Questionnaire', 'Structured 3-Option Proposal'],
      recommendation: `Deploy standardized ROI calculator presentation to decrease closing cycle from ${segment.icp.salesCycleDays} to ${Math.round(segment.icp.salesCycleDays * 0.8)} days.`
    }
  };

  return [socialChannel, webChannel, paidChannel, emailChannel, salesChannel];
}

