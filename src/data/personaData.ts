export interface PersonaIntelligence {
  id: string;
  segmentId: string;
  label: string;
  size: string;
  crmPercentage: number;
  priority: string;
  corePain: string;
  searchPains: string[];
  buyingTriggers: string;
  unlockRequirement: {
    description: string;
    levelRequired?: number;
    turnRequired?: number;
    revenueRequired?: number;
    mqlRequired?: number;
  };
  positioning: {
    angle: string;
    headlineHook: string;
    resonanceQuote: string;
  };
  tiedProductProfiles: {
    productName: string;
    productType: string;
    recommendedPricing: string;
    productFit: string;
  }[];
  crmMetrics: {
    avgRevenueGenerated: number;
    projectedDeals: number;
    winRatePct: number;
    avgDealSize: number;
    cacBenchmark: number;
    ltvBenchmark: number;
  };
  seasonality: {
    peakQuarter: string;
    buyingCadence: string;
    urgencyWindow: string;
  };
  effectiveChannelsAndGatheringHubs: {
    channel: string;
    gatheringStyle: string;
    recommendedTactic: string;
    resonanceScore: number;
  }[];
  customerFeedbackQuotes: {
    author: string;
    role: string;
    quote: string;
    sentiment: 'positive' | 'actionable_critique' | 'high_intent';
    suggestedAction: string;
  }[];
}

export const PERSONA_INTELLIGENCE_DATA: Record<string, PersonaIntelligence> = {
  persona_millennials_0: {
    id: 'persona_millennials_0',
    segmentId: 'millennials',
    label: 'Remote Tech Team Lead & Engineering Director',
    size: '40% of segment',
    crmPercentage: 40,
    priority: 'Primary Solo Focus',
    corePain: 'Context switching and disjointed tools dragging down sprint velocity and team morale.',
    searchPains: [
      'remote team sprint tracking',
      'reduce dev context switching',
      'engineering workflow automation',
      'async standup software'
    ],
    buyingTriggers: 'Self-serve 14-day free trial, transparent pricing, seamless Slack/GitHub integrations.',
    unlockRequirement: {
      description: 'Default Solo Focus Persona (Unlocked by Default)'
    },
    positioning: {
      angle: 'Operational Velocity & Frictionless Dev Tool Consolidation',
      headlineHook: 'Reclaim 10+ hours per dev every sprint with automated async workflows.',
      resonanceQuote: '"If it takes a 30-minute sales demo just to see the interface or pricing, our engineering leads drop off immediately."'
    },
    tiedProductProfiles: [
      {
        productName: 'Collaborative Sprint Sandbox Free Trial',
        productType: '14-Day Self-Serve Onboarding',
        recommendedPricing: '$0 Upfront (converts to $49/seat/mo)',
        productFit: 'Exceptional (98% match) - eliminates procurement hurdles and allows bottom-up dev adoption.'
      },
      {
        productName: 'Engineering Velocity Architecture Audit',
        productType: 'Diagnostic Consultation Tier',
        recommendedPricing: '$2,450 Fixed Engagement',
        productFit: 'High (89% match) - addresses technical debt for engineering directors scaling past 20 devs.'
      }
    ],
    crmMetrics: {
      avgRevenueGenerated: 48500,
      projectedDeals: 24,
      winRatePct: 32.5,
      avgDealSize: 2020,
      cacBenchmark: 185,
      ltvBenchmark: 4200
    },
    seasonality: {
      peakQuarter: 'Q1 (Jan-Feb Sprint Resets) & Q3 (September Growth Sprints)',
      buyingCadence: 'Quarterly tool stack audits; tactical licenses expensed directly on corporate credit card.',
      urgencyWindow: 'Mid-month retrospective cycles when sprint blockers and missed deadlines surface.'
    },
    effectiveChannelsAndGatheringHubs: [
      {
        channel: 'Discord Dev Servers & Tech Subreddits (r/devops, r/programming)',
        gatheringStyle: 'Peer benchmark breakdowns, open-source repos, and blunt tool comparisons.',
        recommendedTactic: 'Organic Social, Short-Form Hooks & Executive Authority with Loom tech teardowns.',
        resonanceScore: 94
      },
      {
        channel: 'Hacker News & GitHub Discussions',
        gatheringStyle: 'Architecture deep dives, benchmark proofs, zero-bullshit technical transparency.',
        recommendedTactic: 'High-Intent Search with direct technical problem-solving search keywords.',
        resonanceScore: 91
      }
    ],
    customerFeedbackQuotes: [
      {
        author: 'Marcus Vance',
        role: 'Director of Platform Eng, CloudScale',
        quote: '"The 14-day sandbox let our tech leads test the webhook integrations in 15 minutes without booking a sales call. That instant proof was the exact reason we signed."',
        sentiment: 'positive',
        suggestedAction: 'Keep self-serve sandbox front-and-center on top-of-funnel landing pages.'
      },
      {
        author: 'Elena R.',
        role: 'Staff Eng Lead, DistributedIO',
        quote: '"We loved the workflow clarity, but our procurement team held up the card payment because SOC2 documentation was buried in the footer."',
        sentiment: 'actionable_critique',
        suggestedAction: 'Surface SOC2 compliance and security badges directly next to the pricing toggle.'
      }
    ]
  },

  persona_millennials_1: {
    id: 'persona_millennials_1',
    segmentId: 'millennials',
    label: 'Mid-Career Creative Operator & Agency PM',
    size: '34% of segment',
    crmPercentage: 34,
    priority: 'High Retention',
    corePain: 'Manual revision ping-pong and endless email approval chains eating into client profit margins.',
    searchPains: [
      'client review cycle approval tool',
      'creative revision portal',
      'lower agency churn',
      'automated proofing tool'
    ],
    buyingTriggers: 'Case studies showing 48-hour delivery SLA, plug-and-play client templates, white-label client portal.',
    unlockRequirement: {
      description: 'Requires Insight Level 2 or Month 2 Simulation (≥100 MQLs achieved)',
      levelRequired: 2,
      turnRequired: 2,
      mqlRequired: 100
    },
    positioning: {
      angle: 'Client Retention & Agency Gross Margin Protection',
      headlineHook: 'Cut client revision cycles in half and eliminate billable scope creep permanently.',
      resonanceQuote: '"Every extra round of client email feedback directly slashes our net retainer margin by 15%."'
    },
    tiedProductProfiles: [
      {
        productName: 'Turnkey Agency Client Portal Swipe Files',
        productType: 'Modular Template Pack & Workflow Integration',
        recommendedPricing: '$890 One-Time Setup + $120/mo',
        productFit: 'High (92% match) - gives PMs an instant ready-to-deploy workflow without internal dev work.'
      },
      {
        productName: 'Agency Retainer Scaler Retainer Program',
        productType: 'Done-With-You Implementation Sprint',
        recommendedPricing: '$4,800 / Quarter',
        productFit: 'Solid (85% match) - targets multi-client digital agencies battling PM turnover.'
      }
    ],
    crmMetrics: {
      avgRevenueGenerated: 36200,
      projectedDeals: 16,
      winRatePct: 28.0,
      avgDealSize: 2260,
      cacBenchmark: 245,
      ltvBenchmark: 5600
    },
    seasonality: {
      peakQuarter: 'Q4 (Client Budget Exhaustion) & Q2 (Summer Agency Campaign Ramps)',
      buyingCadence: 'Bi-annual software reviews; approved by Agency Partners or COO.',
      urgencyWindow: 'End-of-month invoice deliveries when billable overages cause client friction.'
    },
    effectiveChannelsAndGatheringHubs: [
      {
        channel: 'Specialized Agency Slack Groups, LinkedIn Thought Leadership & Substack',
        gatheringStyle: 'Operator teardowns, pricing benchmark surveys, agency workflow roundtables.',
        recommendedTactic: 'Behavioral Automated Email Nurture Sequences with agency client templates.',
        resonanceScore: 93
      },
      {
        channel: 'Creative Director Podcasting & YouTube Case Studies',
        gatheringStyle: 'Visual workflow breakdowns, Figma-to-production walk-throughs.',
        recommendedTactic: 'High-Intent Paid Search for agency proofing & revision management.',
        resonanceScore: 88
      }
    ],
    customerFeedbackQuotes: [
      {
        author: 'Sarah Chen',
        role: 'Operations VP, Forge Creative',
        quote: '"Once we automated client sign-off rounds with the templates, our average turnaround went from 6 days to 48 hours. Our PM stress dropped drastically."',
        sentiment: 'positive',
        suggestedAction: 'Showcase the "48-Hour Approval Turnaround" metric in email lead magnets.'
      },
      {
        author: 'Liam O\'Connor',
        role: 'Founder, Pixel & Code Agency',
        quote: '"Your baseline pricing fits, but we needed custom client branding before we could roll it out to our Fortune 500 accounts."',
        sentiment: 'actionable_critique',
        suggestedAction: 'Offer a 1-click custom domain/white-label add-on in the Core Offer tier.'
      }
    ]
  },

  persona_millennials_2: {
    id: 'persona_millennials_2',
    segmentId: 'millennials',
    label: 'Solo Growth Consultant & Freelancer',
    size: '26% of segment',
    crmPercentage: 26,
    priority: 'Viral Advocacy',
    corePain: 'Feast-or-famine income swings, manual lead prospecting fatigue, lack of predictable retainer deals.',
    searchPains: [
      'b2b lead generation software',
      'predictable consulting retainer offer',
      'automated cold outbound playbook',
      'client onboarding checklist'
    ],
    buyingTriggers: 'Low upfront cost, performance-based guarantees, done-for-you swipe files, fast time-to-value.',
    unlockRequirement: {
      description: 'Requires Insight Level 3 or Month 3 Simulation (≥$50,000 Revenue generated)',
      levelRequired: 3,
      turnRequired: 3,
      revenueRequired: 50000
    },
    positioning: {
      angle: 'Predictable Monthly Recurring Retainers & Cold Pipeline Automation',
      headlineHook: 'Turn volatile freelance consulting gigs into $5k/mo predictable advisory retainers.',
      resonanceQuote: '"I don\'t have a marketing department. If a tactic requires 20 hours a week to manage, I will never do it."'
    },
    tiedProductProfiles: [
      {
        productName: 'Solo Growth Advisory Engine Blueprint',
        productType: 'Self-Guided Growth Framework + Automation Stack',
        recommendedPricing: '$497 Lifetime or $49/mo',
        productFit: 'Very High (95% match) - instant ROI within the first closed retainer client.'
      },
      {
        productName: 'High-Ticket DM & Loom Audit Script Vault',
        productType: 'Conversion Asset Swipe Bundle',
        recommendedPricing: '$199 One-Time',
        productFit: 'High (90% match) - solves outbound anxiety with proven video audit templates.'
      }
    ],
    crmMetrics: {
      avgRevenueGenerated: 27800,
      projectedDeals: 35,
      winRatePct: 41.2,
      avgDealSize: 795,
      cacBenchmark: 110,
      ltvBenchmark: 2400
    },
    seasonality: {
      peakQuarter: 'Q1 (New Year Independent Business Launch) & Q3 (Post-Summer Rebound)',
      buyingCadence: 'Impulse investments during dry pipeline months; highly responsive to direct ROI guarantees.',
      urgencyWindow: 'End of freelance contracts when looking for next client engagements.'
    },
    effectiveChannelsAndGatheringHubs: [
      {
        channel: 'X/Twitter Growth Threads, Indie Hackers & YouTube Solo Founder Channels',
        gatheringStyle: 'Transparent revenue reports, cold DM teardowns, solo business automation tips.',
        recommendedTactic: 'Direct Sales Pipeline & Consultations with personalized Loom video audits.',
        resonanceScore: 96
      },
      {
        channel: 'Substack Solopreneur Newsletters & Gumroad Communities',
        gatheringStyle: 'Template downloads, swipe vaults, quick actionable tutorials.',
        recommendedTactic: 'Organic Social, Short-Form Hooks & Executive Authority with viral ROI frameworks.',
        resonanceScore: 92
      }
    ],
    customerFeedbackQuotes: [
      {
        author: 'Derrick M.',
        role: 'Independent Product Marketing Consultant',
        quote: '"The Loom audit framework booked me 4 discovery calls in my first week. Closed a $4,500/mo retainer using the exact script provided."',
        sentiment: 'high_intent',
        suggestedAction: 'Feature Derrick\'s testimonial as an above-the-fold social proof banner.'
      },
      {
        author: 'Aria K.',
        role: 'Freelance Growth Strategist',
        quote: '"I wanted a monthly subscription rather than the annual commit so I could test it during a slow month first."',
        sentiment: 'actionable_critique',
        suggestedAction: 'Keep month-to-month flexibility visible with clear 30-day money-back guarantee.'
      }
    ]
  }
};
