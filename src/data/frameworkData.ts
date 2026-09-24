export interface TargetAvatar {
  id: string;
  name: string;
  generation: string;
  ageRange: string;
  tagline: string;
  priceSensitivity: string;
  priceCeiling: number;
  contentPreferences: string[];
  churnProbability: number;
  primaryPainPoint: string;
  coreDesire: string;
  recommendedPositioning: 'Discount/Urgency' | 'Quality/Status' | 'Convenience/Utility';
}

export const TARGET_AVATARS: TargetAvatar[] = [
  {
    id: 'gen_z',
    name: 'Gen Z Impulse Buyers',
    generation: 'Gen Z',
    ageRange: '14–29',
    tagline: 'Visual-first, authentic, community-oriented social shoppers',
    priceSensitivity: 'High (Retail < $50)',
    priceCeiling: 50,
    contentPreferences: ['TikTok / Reels UGC', 'Discord Communities', 'Meme Marketing', 'Fast Audio Trends'],
    churnProbability: 28.5,
    primaryPainPoint: 'Boredom and skepticism of traditional corporate ads',
    coreDesire: 'Social currency, instant entertainment, and authentic peer validation',
    recommendedPositioning: 'Discount/Urgency'
  },
  {
    id: 'millennials',
    name: 'Millennial Value Seekers',
    generation: 'Millennials',
    ageRange: '30–45',
    tagline: 'Convenience-driven, research-heavy digital shoppers',
    priceSensitivity: 'Moderate ($50–$150)',
    priceCeiling: 150,
    contentPreferences: ['Curated Email Newsletters', 'Podcasts', 'Short Educational Demos', 'Honest Reviews'],
    churnProbability: 14.2,
    primaryPainPoint: 'Time poverty and overwhelming clutter of disjointed tools',
    coreDesire: 'Frictionless convenience, work-life balance, and clear measurable ROI',
    recommendedPositioning: 'Convenience/Utility'
  },
  {
    id: 'gen_x',
    name: 'Gen X Brand Loyalists',
    generation: 'Gen X',
    ageRange: '46–61',
    tagline: 'Pragmatic, quality-focused, deeply brand-loyal consumers',
    priceSensitivity: 'Moderate to Low ($100–$350)',
    priceCeiling: 350,
    contentPreferences: ['In-depth Comparison Blogs', 'Search Reviews', 'Straightforward Email Offers', 'Video Overviews'],
    churnProbability: 9.8,
    primaryPainPoint: 'Risk of buyer remorse and poor long-term product durability',
    coreDesire: 'Trustworthy craftsmanship, responsive human support, and reliable guarantees',
    recommendedPositioning: 'Quality/Status'
  },
  {
    id: 'boomers',
    name: 'Baby Boomer Trust Seekers',
    generation: 'Boomers',
    ageRange: '62+',
    tagline: 'High-trust, security-conscious customers who value simplicity',
    priceSensitivity: 'Low to Moderate ($80–$250)',
    priceCeiling: 250,
    contentPreferences: ['Direct Email Summaries', 'Phone / Human Support', 'Clear Desktop Portals', 'Official Endorsements'],
    churnProbability: 6.4,
    primaryPainPoint: 'Complex navigation, hidden subscription fees, and lack of live support',
    coreDesire: 'Simplicity, transparent pricing, and peace of mind with risk-free guarantees',
    recommendedPositioning: 'Quality/Status'
  },
  {
    id: 'b2b',
    name: 'B2B Enterprise Decision Makers',
    generation: 'Enterprise',
    ageRange: '30–55',
    tagline: 'Risk-averse, committee-driven buyers requiring hard business cases',
    priceSensitivity: 'Value-based (>$500+)',
    priceCeiling: 2500,
    contentPreferences: ['Whitepapers & Case Studies', 'LinkedIn Thought Leadership', 'Live Executive Webinars', 'Security Audits'],
    churnProbability: 4.5,
    primaryPainPoint: 'Risk of internal reputation loss and lengthy implementation delays',
    coreDesire: 'Provable team productivity gains, compliance safety, and enterprise SLA reliability',
    recommendedPositioning: 'Convenience/Utility'
  }
];

export interface LeadMagnetOption {
  id: string;
  title: string;
  tag: string;
  description: string;
  baseCost: number;
  intentLevel: 'Low' | 'Medium' | 'High';
  volumeRating: 'High' | 'Medium' | 'Selective';
  statRequirement?: { stat: 'strategy' | 'technical' | 'creativity' | 'persuasion'; min: number };
  conversionBoost: number;
}

export const LEAD_MAGNET_OPTIONS: LeadMagnetOption[] = [
  {
    id: 'lm_newsletter',
    title: 'Newsletter Signup',
    tag: 'Low Friction',
    description: 'Weekly curated value drop & product teardowns. Low friction, high volume, low intent.',
    baseCost: 0,
    intentLevel: 'Low',
    volumeRating: 'High',
    conversionBoost: 4.2
  },
  {
    id: 'lm_downloadable',
    title: 'Downloadable Asset',
    tag: 'Instant Utility',
    description: 'PDF Guide, Cheat Sheet, or Growth Checklist solving one immediate tactical blocker.',
    baseCost: 0,
    intentLevel: 'Medium',
    volumeRating: 'High',
    conversionBoost: 7.5
  },
  {
    id: 'lm_event',
    title: 'Event Registration',
    tag: 'Live Engagement',
    description: 'Live interactive demo or local activation meetup with hands-on walkthrough.',
    baseCost: 0,
    intentLevel: 'Medium',
    volumeRating: 'Medium',
    conversionBoost: 9.0
  },
  {
    id: 'lm_webinar',
    title: 'Webinar Capture',
    tag: 'High Intent',
    description: '60-minute masterclass teaching proprietary methodology. Requires strong execution.',
    baseCost: 0,
    intentLevel: 'High',
    volumeRating: 'Medium',
    statRequirement: { stat: 'persuasion', min: 3 },
    conversionBoost: 14.5
  },
  {
    id: 'lm_quiz',
    title: 'Diagnostic Quiz',
    tag: 'Personalized Insight',
    description: '2-minute interactive scorecard rating current efficiency and revealing custom gaps.',
    baseCost: 0,
    intentLevel: 'High',
    volumeRating: 'High',
    statRequirement: { stat: 'technical', min: 2 },
    conversionBoost: 12.8
  },
  {
    id: 'lm_trial',
    title: 'Free Trial / Service Sample',
    tag: 'Direct Product Experience',
    description: '14-day full feature test drive or mini audit report demonstrating immediate value.',
    baseCost: 0,
    intentLevel: 'High',
    volumeRating: 'Medium',
    conversionBoost: 18.0
  },
  {
    id: 'lm_community',
    title: 'Exclusive Community Signup',
    tag: 'High Retention',
    description: 'Private peer network / Slack group with founder AMAs and member-only resources.',
    baseCost: 0,
    intentLevel: 'Medium',
    volumeRating: 'Medium',
    conversionBoost: 11.2
  },
  {
    id: 'lm_lead_ads',
    title: 'Service / Offer Ads',
    tag: 'Direct Lead Forms',
    description: 'In-platform Instant Forms on LinkedIn/Meta with pre-filled lead submission.',
    baseCost: 0,
    intentLevel: 'High',
    volumeRating: 'Medium',
    conversionBoost: 13.5
  }
];

export interface RepeatBusinessTrigger {
  id: string;
  name: string;
  category: 'Retention' | 'Advocacy';
  description: string;
  ltvBoostPct: number;
  cacReductionPct: number;
  cost: number;
}

export const REPEAT_TRIGGERS: RepeatBusinessTrigger[] = [
  {
    id: 'ret_post_purchase_drips',
    name: 'Automated Post-Purchase Check-in (Day 7 & Day 30)',
    category: 'Retention',
    description: 'Automated success milestones checking onboarding progress and preventing buyer remorse.',
    ltvBoostPct: 14.0,
    cacReductionPct: 5.0,
    cost: 0
  },
  {
    id: 'ret_replenish_reminders',
    name: 'Replenishment / Restock Reminders',
    category: 'Retention',
    description: 'Behavioral trigger timed right before average exhaustion cycle or subscription renewal.',
    ltvBoostPct: 18.5,
    cacReductionPct: 6.0,
    cost: 0
  },
  {
    id: 'ret_vip_discounts',
    name: 'Exclusive VIP Loyalty Discounts',
    category: 'Retention',
    description: 'Private tiered perks and early-access drops for top 20% highest spending customers.',
    ltvBoostPct: 16.0,
    cacReductionPct: 8.0,
    cost: 0
  },
  {
    id: 'adv_two_sided_referrals',
    name: 'Two-Sided Referral Program ("Give $15, Get $15")',
    category: 'Advocacy',
    description: 'Empowers satisfied customers to invite colleagues with immediate double-sided rewards.',
    ltvBoostPct: 12.0,
    cacReductionPct: 22.0,
    cost: 0
  },
  {
    id: 'adv_review_automation',
    name: 'Review Request Automation Post-NPS Win',
    category: 'Advocacy',
    description: 'Pings users who rate 9+ on NPS to leave verified public ratings on Google/G2.',
    ltvBoostPct: 8.0,
    cacReductionPct: 15.0,
    cost: 0
  },
  {
    id: 'adv_ugc_incentives',
    name: 'User-Generated Content (UGC) Creator Program',
    category: 'Advocacy',
    description: 'Offers store credit, swag, and social reposts in exchange for authentic customer video reviews.',
    ltvBoostPct: 10.5,
    cacReductionPct: 18.5,
    cost: 0
  }
];

export interface GuaranteeOption {
  id: string;
  name: string;
  riskReversalType: string;
  conversionImpact: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  description: string;
}

export const GUARANTEE_OPTIONS: GuaranteeOption[] = [
  {
    id: 'guar_30day',
    name: '30-Day Unconditional Money-Back Guarantee',
    riskReversalType: 'Classic Risk Reversal',
    conversionImpact: 28,
    riskLevel: 'Low',
    description: 'Complete refund within 30 days if customer is not 100% delighted. Zero friction.'
  },
  {
    id: 'guar_performance',
    name: 'Performance Guarantee ("Pay on Results")',
    riskReversalType: 'Outcome-Tied Reversal',
    conversionImpact: 45,
    riskLevel: 'High',
    description: 'Clients only pay full price or retain service if predefined growth targets are hit.'
  },
  {
    id: 'guar_keep_bonuses',
    name: 'Keep-The-Bonuses Guarantee',
    riskReversalType: 'Goodwill Reversal',
    conversionImpact: 35,
    riskLevel: 'Moderate',
    description: 'Even if refunded, the customer keeps all bonus checklists, templates, and assets.'
  },
  {
    id: 'guar_conditional_60',
    name: 'Conditional 60-Day Implementation Guarantee',
    riskReversalType: 'Effort-Tied Reversal',
    conversionImpact: 22,
    riskLevel: 'Low',
    description: 'Refund provided if customer executes the step-by-step checklist and fails to achieve ROI.'
  }
];

export interface ZeroCostStrategyCalculatorItem {
  id: string;
  name: string;
  primaryStat: 'strategy' | 'creativity' | 'technical' | 'persuasion';
  baseMetricType: string;
  baseValue: number;
  unit: string;
  eligibleTeam: string[];
  eligibleTools: string[];
  description: string;
}

export const ZERO_COST_STRATEGIES: ZeroCostStrategyCalculatorItem[] = [
  {
    id: 'calc_short_form',
    name: 'Organic Short-Form Video Hooks',
    primaryStat: 'creativity',
    baseMetricType: 'Weekly Reach Impressions',
    baseValue: 4500,
    unit: 'impressions',
    eligibleTeam: ['tm_vid_creator', 'tm_copywriter'],
    eligibleTools: ['ai_creative'],
    description: 'High-velocity short videos on TikTok / Reels addressing specific customer questions.'
  },
  {
    id: 'calc_email_broadcast',
    name: 'Simple Email Broadcast & Newsletter',
    primaryStat: 'persuasion',
    baseMetricType: 'Lead Conversion Rate',
    baseValue: 2.8,
    unit: '%',
    eligibleTeam: ['tm_copywriter', 'tm_strategist'],
    eligibleTools: ['marketing_crm'],
    description: 'Direct email value drops, problem breakdowns, and curated product announcements.'
  },
  {
    id: 'calc_organic_social',
    name: 'Organic Social Brand & Community Posting',
    primaryStat: 'creativity',
    baseMetricType: 'Organic Monthly Engagement',
    baseValue: 1200,
    unit: 'interactions',
    eligibleTeam: ['tm_copywriter', 'tm_vid_creator'],
    eligibleTools: ['ai_creative'],
    description: 'Thought leadership, polls, case studies, and transparent build-in-public threads.'
  },
  {
    id: 'calc_dm_outreach',
    name: 'Direct Messaging & Cold Inbound Outreach',
    primaryStat: 'persuasion',
    baseMetricType: 'Qualified Discovery Calls',
    baseValue: 8,
    unit: 'meetings',
    eligibleTeam: ['tm_strategist', 'tm_copywriter'],
    eligibleTools: ['marketing_crm'],
    description: '1-to-1 high-touch outreach on LinkedIn or Instagram to specific ICP accounts.'
  },
  {
    id: 'calc_seo_blog',
    name: 'SEO Evergreen Guides & Problem Teardowns',
    primaryStat: 'technical',
    baseMetricType: 'Monthly Organic Search Traffic',
    baseValue: 850,
    unit: 'visitors',
    eligibleTeam: ['tm_growth_eng', 'tm_copywriter'],
    eligibleTools: ['seo_suite'],
    description: 'Targeted long-tail keyword guides capturing prospects with active intent.'
  },
  {
    id: 'calc_referral_loop',
    name: '$0 Organic Referral & Word-of-Mouth Engine',
    primaryStat: 'strategy',
    baseMetricType: 'Viral Referral Multiplier (K-Factor)',
    baseValue: 0.15,
    unit: 'K-factor',
    eligibleTeam: ['tm_strategist', 'tm_growth_eng'],
    eligibleTools: ['marketing_crm'],
    description: 'Frictionless customer invitation loops, review requests, and two-sided incentives.'
  }
];

// ---------------------------------------------------------------------------
// SUBSEGMENT PAIN POINTS & CONTENT HOOKS
// ---------------------------------------------------------------------------
export interface SubsegmentPainPoint {
  id: string;
  avatarId: string;
  subsegmentName: string;
  painPoint: string;
  problemDetail: string;
  suggestedContentHooks: {
    formatId: string;
    hookTitle: string;
  }[];
}

export const SUBSEGMENT_PAIN_POINTS: SubsegmentPainPoint[] = [
  // Gen Z
  {
    id: 'pp_gz_1',
    avatarId: 'gen_z',
    subsegmentName: 'Social First & Early Career',
    painPoint: 'Skepticism of corporate claims and boring long-winded pitches',
    problemDetail: 'They scroll past canned ads; they only pay attention when a creator candidly dissects a realistic workflow without fluff.',
    suggestedContentHooks: [
      { formatId: 'short_video', hookTitle: 'I tested 5 "hacks" so you don’t waste 40 hours — here is what actually worked' },
      { formatId: 'carousels', hookTitle: '3 Red Flags That Tell You a Tool is 100% Waste of Money' }
    ]
  },
  {
    id: 'pp_gz_2',
    avatarId: 'gen_z',
    subsegmentName: 'Side Hustlers & Creator Economy',
    painPoint: 'Stuck in tedious video editing & asset formatting cycles',
    problemDetail: 'High creative ambitions crushed by slow rendering, multiple incompatible formats, and repetitive manual edits.',
    suggestedContentHooks: [
      { formatId: 'free_tools', hookTitle: 'Instant 1-Click Multi-Aspect Ratio Crop & Repurposing Tool' },
      { formatId: 'value_assets', hookTitle: 'The 60-Minute Weekly Content Batching Blueprint (Free Notion Template)' }
    ]
  },
  {
    id: 'pp_gz_3',
    avatarId: 'gen_z',
    subsegmentName: 'Impulse Micro-Shoppers',
    painPoint: 'Unexpected hidden checkout fees & opaque return friction',
    problemDetail: 'Cart abandonment spikes when shipping costs or fine-print subscriptions appear at final payment.',
    suggestedContentHooks: [
      { formatId: 'short_video', hookTitle: 'Why we killed hidden fees forever: Transparent breakdown in 30 seconds' },
      { formatId: 'podcasts', hookTitle: 'Building for Gen Z: Why radical price honesty outperforms tricky funnels' }
    ]
  },

  // Millennials
  {
    id: 'pp_mil_1',
    avatarId: 'millennials',
    subsegmentName: 'Working Professionals & Parents',
    painPoint: 'Severe time poverty and context-switching burnout',
    problemDetail: 'Overwhelmed by disjointed SaaS apps, constant Slack pings, and fragile integrations that fail during crunch time.',
    suggestedContentHooks: [
      { formatId: 'long_video', hookTitle: 'Full Walkthrough: How I Consolidated 5 Disjointed Tools into One Streamlined Hub' },
      { formatId: 'blogs', hookTitle: 'The Async Workflow Guide: Reclaim 8 Hours of Your Workweek' }
    ]
  },
  {
    id: 'pp_mil_2',
    avatarId: 'millennials',
    subsegmentName: 'Growth Managers & Team Leads',
    painPoint: 'Messy handoffs between strategy, design, and execution',
    problemDetail: 'Projects stall in endless revision threads where nobody knows who owns the next sprint deliverable.',
    suggestedContentHooks: [
      { formatId: 'carousels', hookTitle: 'The 4-Step Handoff Checklist That Cuts Revision Cycles in Half' },
      { formatId: 'value_assets', hookTitle: 'Client Handoff & Approval Template for High-Velocity Teams' }
    ]
  },
  {
    id: 'pp_mil_3',
    avatarId: 'millennials',
    subsegmentName: 'Research-Heavy Value Shoppers',
    painPoint: 'Fear of committing to an inflexible 12-month lock-in',
    problemDetail: 'Reluctant to swipe card without seeing transparent self-serve demos, real customer case studies, and clear cancel terms.',
    suggestedContentHooks: [
      { formatId: 'free_tools', hookTitle: 'Interactive ROI & Payback Period Calculator' },
      { formatId: 'podcasts', hookTitle: 'Teardown: How Team X Replaced 3 Subscriptions and Saved $12k/Year' }
    ]
  },

  // Gen X
  {
    id: 'pp_gx_1',
    avatarId: 'gen_x',
    subsegmentName: 'Senior Department Directors',
    painPoint: 'Vendor unreliability and risk of costly team downtime',
    problemDetail: 'Traumatized by flashy startups that pivot, go offline, or abandon legacy data formats within 18 months.',
    suggestedContentHooks: [
      { formatId: 'blogs', hookTitle: 'The Durability Audit: 5 Metrics to Check Before Swapping Core Infrastructure' },
      { formatId: 'long_video', hookTitle: 'Deep Dive: Stress-Testing System Uptime, Redundancy, and Disaster Recovery' }
    ]
  },
  {
    id: 'pp_gx_2',
    avatarId: 'gen_x',
    subsegmentName: 'Pragmatic Quality Buyers',
    painPoint: 'Dislike of superficial gamification and buzzword jargon',
    problemDetail: 'Demands straight talk, concrete technical specifications, and clear human support escalation paths.',
    suggestedContentHooks: [
      { formatId: 'carousels', hookTitle: 'Specs Over Hype: Side-by-Side Architectural Benchmark' },
      { formatId: 'podcasts', hookTitle: 'The Pragmatist’s Playbook: What Actually Drives Operational Durability' }
    ]
  },

  // Boomers
  {
    id: 'pp_bm_1',
    avatarId: 'boomers',
    subsegmentName: 'High-Trust Retired Professionals',
    painPoint: 'Cluttered UI, tiny text, and absent human telephone support',
    problemDetail: 'Frustrated by AI bot loops that refuse to connect to a real person when simple setup questions arise.',
    suggestedContentHooks: [
      { formatId: 'long_video', hookTitle: 'Step-by-Step Guided Video: Every Click Explained in Plain English' },
      { formatId: 'value_assets', hookTitle: 'Large-Print Printable Quick-Reference Setup Sheet' }
    ]
  },
  {
    id: 'pp_bm_2',
    avatarId: 'boomers',
    subsegmentName: 'Security-Conscious Budget Keepers',
    painPoint: 'Fear of recurring surprise billing and account compromise',
    problemDetail: 'Demands explicit written receipts, clear cancel buttons, and verified third-party trust badges.',
    suggestedContentHooks: [
      { formatId: 'blogs', hookTitle: 'Our 100% Plain-Language Billing Guarantee & Zero-Surprise Policy' },
      { formatId: 'short_video', hookTitle: 'How We Protect Your Payment Data: Quick 45s Security Tour' }
    ]
  },

  // B2B Enterprise
  {
    id: 'pp_b2b_1',
    avatarId: 'b2b',
    subsegmentName: 'Security & Compliance Officers (CISO/SecOps)',
    painPoint: 'SOC2 / GDPR compliance violations and security audit failures',
    problemDetail: 'Cannot approve software that lacks SSO, role-based access, audit trails, and strict data residency.',
    suggestedContentHooks: [
      { formatId: 'value_assets', hookTitle: 'The Complete Enterprise SOC2 & Data Security Architecture Whitepaper' },
      { formatId: 'long_video', hookTitle: 'CISO Technical Walkthrough: End-to-End Encryption & Audit Logging' }
    ]
  },
  {
    id: 'pp_b2b_2',
    avatarId: 'b2b',
    subsegmentName: 'VPs of Sales & Marketing (RevOps)',
    painPoint: 'Inconsistent outbound pipeline and poor deal conversion rates',
    problemDetail: 'Sales reps spend 60% of their day updating spreadsheets instead of closing qualified opportunities.',
    suggestedContentHooks: [
      { formatId: 'free_tools', hookTitle: 'Sales Pipeline Velocity & Rep Time-Allocation Diagnostic Tool' },
      { formatId: 'podcasts', hookTitle: 'How Enterprise RevOps Scaled Deal Velocity by 3.2x Without Hiring More Reps' }
    ]
  },
  {
    id: 'pp_b2b_3',
    avatarId: 'b2b',
    subsegmentName: 'CFOs & Financial Controllers',
    painPoint: 'Runaway SaaS license bloat with zero tangible productivity ROI',
    problemDetail: 'Budget committees reject software proposals lacking verifiable payback metrics and seat utilization guarantees.',
    suggestedContentHooks: [
      { formatId: 'blogs', hookTitle: 'How to Build an Unassailable CFO Business Case for Modern Workflow Tools' },
      { formatId: 'carousels', hookTitle: 'The 3 Financial Guardrails for Eliminating SaaS Tool Redundancy' }
    ]
  }
];

// ---------------------------------------------------------------------------
// VALUE CONTENT FORMATS (Lead Nurturing)
// ---------------------------------------------------------------------------
export interface ValueContentFormat {
  id: string;
  name: string;
  tagline: string;
  valueDescription: string;
  productionEffort: 'Low' | 'Medium' | 'High';
  resonanceScore: number;
}

export const VALUE_CONTENT_FORMATS: ValueContentFormat[] = [
  {
    id: 'long_video',
    name: 'Long-Form Video Content',
    tagline: 'Masterclasses, in-depth teardowns & full process demos',
    valueDescription: 'High trust, deep authority. Teaches the full methodology so viewers experience the exact transformation.',
    productionEffort: 'High',
    resonanceScore: 92
  },
  {
    id: 'short_video',
    name: 'Short-Form Video Content',
    tagline: 'Punchy 30-60s hooks, tactical tips & before/after reels',
    valueDescription: 'Rapid problem-solving bites on TikTok / Reels / YouTube Shorts that earn instant engagement.',
    productionEffort: 'Medium',
    resonanceScore: 88
  },
  {
    id: 'podcasts',
    name: 'Podcast Episodes',
    tagline: 'Thoughtful founder interviews, industry debates & war stories',
    valueDescription: 'Intimate audio companion that builds long-term listener loyalty and domain credibility.',
    productionEffort: 'High',
    resonanceScore: 85
  },
  {
    id: 'blogs',
    name: 'Blogs & Deep-Dive Guides',
    tagline: 'Evergreen SEO teardowns, step-by-step written blueprints',
    valueDescription: 'Searchable, skimmable resources answering high-intent questions and comparison searches.',
    productionEffort: 'Medium',
    resonanceScore: 80
  },
  {
    id: 'carousels',
    name: 'Carousels & Infographics',
    tagline: 'Visual slide decks & swipe-worthy framework summaries',
    valueDescription: 'High-save and high-share visual breakdowns on LinkedIn and Instagram showing workflows at a glance.',
    productionEffort: 'Low',
    resonanceScore: 82
  },
  {
    id: 'value_assets',
    name: 'Customer Value Assets & Checklists',
    tagline: 'Plug-and-play templates, SOPs, Notion sheets & cheat sheets',
    valueDescription: 'Immediately actionable utility that gives prospects instant wins before paying a dime.',
    productionEffort: 'Low',
    resonanceScore: 90
  },
  {
    id: 'free_tools',
    name: 'Specific Free Tools',
    tagline: 'Interactive calculators, speed audits & diagnostic checkers',
    valueDescription: 'Sticky, high-utility tools providing personalized diagnostic data and ongoing return visits.',
    productionEffort: 'High',
    resonanceScore: 95
  }
];

// ---------------------------------------------------------------------------
// CONVERSION MECHANISM CLOSING TACTICS (Card 6)
// ---------------------------------------------------------------------------
export interface ConversionTacticOption {
  id: string;
  name: string;
  tagline: string;
  category: 'Trial & Experience' | 'Live Closing' | 'Incentive & Proof';
  description: string;
  conversionBoostPct: number;
  cacImpactPct: number;
  isPromotional?: boolean;
}

export const CONVERSION_TACTICS: ConversionTacticOption[] = [
  {
    id: 'ct_free_trial',
    name: 'Free Trial (14-Day Full Access)',
    tagline: 'Self-serve hands-on test drive',
    category: 'Trial & Experience',
    description: 'Prospects experience core value without risk. Converts high-intent users with automated onboarding nudges.',
    conversionBoostPct: 18.5,
    cacImpactPct: -10
  },
  {
    id: 'ct_client_demo',
    name: 'Client Demo (1-on-1 Walkthrough)',
    tagline: 'Tailored executive demonstration',
    category: 'Live Closing',
    description: 'Dedicated screen-share addressing specific client objections, team workflows, and custom data migration.',
    conversionBoostPct: 24.0,
    cacImpactPct: 12
  },
  {
    id: 'ct_webinar',
    name: 'Live Interactive Webinar',
    tagline: 'One-to-many masterclass + direct pitch',
    category: 'Live Closing',
    description: 'Educational presentation delivering 45m of genuine insight followed by a structured offer rollout with live Q&A.',
    conversionBoostPct: 15.0,
    cacImpactPct: -5
  },
  {
    id: 'ct_discount_offer',
    name: 'Promotional Discount Offer',
    tagline: 'Time-limited flash pricing & coupon incentives',
    category: 'Incentive & Proof',
    description: 'High-urgency introductory price cut to push on-the-fence prospects over the finish line. Eerodes margin if overused.',
    conversionBoostPct: 21.0,
    cacImpactPct: 0,
    isPromotional: true
  },
  {
    id: 'ct_sales_inbound',
    name: 'Inbound Sales Closing Strategy',
    tagline: '<5 minute response SLA & expert qualification',
    category: 'Live Closing',
    description: 'Dedicated inbound specialist routing warm leads immediately to phone/chat while intent is at its peak.',
    conversionBoostPct: 28.0,
    cacImpactPct: 15
  },
  {
    id: 'ct_case_study',
    name: 'Case Study & ROI Analysis',
    tagline: 'Proof-heavy customer before/after metrics',
    category: 'Incentive & Proof',
    description: 'Verifiable data showing exact dollar and hour savings achieved by an identical customer peer.',
    conversionBoostPct: 16.5,
    cacImpactPct: -8
  },
  {
    id: 'ct_freemium_plg',
    name: 'Freemium PLG (Product-Led Growth)',
    tagline: 'Permanent free tier with natural usage gates',
    category: 'Trial & Experience',
    description: 'Low-barrier entry tier allowing bottom-up adoption that naturally upgrades as team usage expands.',
    conversionBoostPct: 14.0,
    cacImpactPct: -18
  }
];

// ---------------------------------------------------------------------------
// REPEAT BUSINESS TACTICS (Card 7)
// ---------------------------------------------------------------------------
export interface RepeatTacticOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  ltvBoostPct: number;
  marginImpactPct: number;
}

export const REPEAT_TACTICS: RepeatTacticOption[] = [
  {
    id: 'rb_cross_sell',
    name: 'Cross-Sell Offer',
    tagline: 'Complementary product & tool bundles',
    description: 'Intelligently recommends adjacent tools that expand utility right after initial purchase.',
    ltvBoostPct: 16.0,
    marginImpactPct: 3.5
  },
  {
    id: 'rb_upsell',
    name: 'Upsell Offer',
    tagline: 'Tier upgrade to Pro / Unlimited capacity',
    description: 'Triggers when user reaches 80% usage threshold, offering higher speed, seats, and advanced automation.',
    ltvBoostPct: 22.0,
    marginImpactPct: 8.0
  },
  {
    id: 'rb_down_sell',
    name: 'Down-Sell Retention Offer',
    tagline: 'Lightweight maintenance tier for churn risks',
    description: 'Presents an affordable preservation package when a customer clicks cancel, saving 35% of churners.',
    ltvBoostPct: 9.5,
    marginImpactPct: -2.0
  },
  {
    id: 'rb_long_term_retainer',
    name: 'Long-Term Retainer Support',
    tagline: 'Guaranteed ongoing advisory, SLA & maintenance',
    description: 'Converts project buyers into predictable recurring monthly retainer accounts with guaranteed priority response.',
    ltvBoostPct: 32.0,
    marginImpactPct: 12.0
  },
  {
    id: 'rb_addon_features',
    name: 'Add-On Bonus Features',
    tagline: 'Modular feature unlocks and custom packs',
    description: 'A la carte plugins, API capacity boosters, and niche asset packs purchased without full tier upgrades.',
    ltvBoostPct: 13.5,
    marginImpactPct: 5.0
  }
];

// ---------------------------------------------------------------------------
// REFERRAL ENGINE TACTICS (Card 8)
// ---------------------------------------------------------------------------
export interface ReferralTacticOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cacReductionPct: number;
  monthlyCost: number;
}

export const REFERRAL_TACTICS: ReferralTacticOption[] = [
  {
    id: 'ref_supplier_events',
    name: 'Supplier Collaboration Events',
    tagline: 'Joint industry summits & co-hosted vendor panels',
    description: 'Partners with upstream/downstream software suppliers to co-produce virtual summits, sharing mutual prospect pools.',
    cacReductionPct: 18.0,
    monthlyCost: 250
  },
  {
    id: 'ref_adjacent_deals',
    name: "Adjacent Companies' Referral Deals",
    tagline: 'Reciprocal referral agreements with non-competing tools',
    description: 'Mutual partner introductions with tools used right before or after yours in the customer workflow.',
    cacReductionPct: 24.0,
    monthlyCost: 150
  },
  {
    id: 'ref_community_sponsorship',
    name: 'Sponsorship for Local Communities',
    tagline: 'Direct grants for regional meetups & student hackathons',
    description: 'High grassroots goodwill and organic developer advocacy by sponsoring pizza, prizes, and venue costs.',
    cacReductionPct: 12.0,
    monthlyCost: 300
  },
  {
    id: 'ref_affiliate_marketing',
    name: 'Affiliated Marketing Program',
    tagline: 'Tiered rev-share for trusted niche creators',
    description: 'Equips 50+ vetted industry bloggers and YouTubers with unique tracking links and 20% recurring commissions.',
    cacReductionPct: 20.0,
    monthlyCost: 180
  },
  {
    id: 'ref_beta_community',
    name: 'Exclusive Power User Beta Community Group',
    tagline: 'Insider access to latest features & roadmap',
    description: 'Top 100 power users test unreleased features in private Slack/Discord, generating explosive word-of-mouth reviews.',
    cacReductionPct: 26.0,
    monthlyCost: 50
  },
  {
    id: 'ref_brand_collabs',
    name: 'Brand Content Collaboration Efforts',
    tagline: 'Joint research reports & co-branded resource drops',
    description: 'Publishing comprehensive industry benchmark reports co-signed with reputable industry brands.',
    cacReductionPct: 16.0,
    monthlyCost: 200
  },
  {
    id: 'ref_guest_podcasts',
    name: "Participating in Other Brands' Podcast/Video Content",
    tagline: 'Founder guest tours on authoritative media channels',
    description: 'Pitching founder war stories and contrarian frameworks onto top 20 industry podcasts and YouTube shows.',
    cacReductionPct: 22.0,
    monthlyCost: 0
  }
];

