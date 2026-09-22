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
