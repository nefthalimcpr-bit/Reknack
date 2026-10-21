export type RoleSpecializationId = 'pmm' | 'demand_gen' | 'growth';

export interface ConceptDefinition {
  id: string;
  term: string;
  shortFormula?: string;
  definition: string;
  practicalInsight: string;
  relevantTab: 'Offers' | 'Campaign' | 'Target Market' | 'Tactics' | 'Analytics' | 'Business' | 'Review';
}

export interface LearningGoal {
  id: string;
  goalNumber: number;
  title: string;
  phase: 1 | 2 | 3;
  targetTab: 'Offers' | 'Campaign' | 'Target Market' | 'Tactics' | 'Analytics' | 'Business' | 'Review';
  conceptTerm: string;
  description: string;
  executionInstruction: string;
  restraint: string;
  isPhase1Ready: boolean;
  requiredSimulations?: number;
}

export interface RoleSpecialization {
  id: RoleSpecializationId;
  title: string;
  shortTitle: string;
  tagline: string;
  coreFocus: string;
  primaryBossMetric: string;
  passivePerk: {
    name: string;
    description: string;
    badge: string;
  };
  operationalLiability: {
    name: string;
    description: string;
    badge: string;
  };
  concepts: ConceptDefinition[];
  goals: LearningGoal[];
}

export const ROLE_SPECIALIZATIONS: Record<RoleSpecializationId, RoleSpecialization> = {
  pmm: {
    id: 'pmm',
    title: 'Product Marketing Manager',
    shortTitle: 'PMM',
    tagline: 'Connecting product capability to monetization and buyer resonance.',
    coreFocus: 'Pricing strategies, buyer persona pain-point alignment, offer elasticity, and gross margin protection.',
    primaryBossMetric: 'Gross Margin % & Avatar Offer Fit Multiplier',
    passivePerk: {
      name: 'Pricing Power',
      description: '+15% willingness-to-pay across all avatars; lower conversion resistance to premium pricing tiers.',
      badge: '+15% Price Power'
    },
    operationalLiability: {
      name: 'Ad Delivery Lag',
      description: '-20% baseline velocity on paid ad campaigns if the messaging framework is not explicitly aligned in Card 2.',
      badge: '-20% Ad Velocity if Unaligned'
    },
    concepts: [
      {
        id: 'c_price_elasticity',
        term: 'Price Elasticity of Demand',
        shortFormula: 'Elasticity = (% Change in Quantity) / (% Change in Price)',
        definition: 'Measures how sensitively target buyers react to price increases. In Reknack, price-sensitive avatars (e.g. Millennials) will sharply decrease conversions unless compensated by strong brand trust or high-value bonuses.',
        practicalInsight: 'Test whether a $100 price increase raises total revenue ($P * Q) or collapses lead conversion before adjusting core catalog tiers.',
        relevantTab: 'Offers'
      },
      {
        id: 'c_gross_margin',
        term: 'Gross Margin Protection',
        shortFormula: 'Gross Margin % = ((Revenue - Direct COGS) / Revenue) * 100',
        definition: 'The percentage of revenue retained after direct delivery and software costs. Heavy promotional discounts, high affiliate splits, and expensive guarantees erode gross margin.',
        practicalInsight: 'Keep gross margins above 65% so your marketing engine has sufficient cashflow to reinvest in customer acquisition.',
        relevantTab: 'Offers'
      },
      {
        id: 'c_offer_resonance',
        term: 'Offer Resonance & Copy Frameworks',
        definition: 'Matching specific buyer psychology hooks (Problem-Agitation-Solution, Before-After-Bridge, StoryBrand) directly to the target persona’s verified pain point.',
        practicalInsight: 'An offer with high resonance cuts middle-of-funnel hesitation, raising the Offer Fit Multiplier up to 1.45x.',
        relevantTab: 'Target Market'
      },
      {
        id: 'c_risk_reversal',
        term: 'Risk-Reversal Guarantees',
        definition: 'Eliminating the perceived purchase risk from the buyer and placing it onto the seller via unconditional 30-day money-back, performance milestones, or double-guarantees.',
        practicalInsight: 'Crucial for high-ticket products ($250+). Guarantees reverse friction but carry a 3–5% margin erosion risk if onboarding is weak.',
        relevantTab: 'Offers'
      }
    ],
    goals: [
      {
        id: 'pmm_g1',
        goalNumber: 1,
        title: 'Dynamic Pricing Strategy Design',
        phase: 1,
        targetTab: 'Offers',
        conceptTerm: 'Dynamic Pricing',
        description: 'Formulate dynamic pricing and packaging strategies benchmarked against avatar purchasing power.',
        executionInstruction: 'Configure an active offer in the Offers Tab and toggle Card 12 growth levers (Annual Prepayment 15% discount or Usage Tiers) while keeping margin ≥ 65%.',
        restraint: 'Discounts capped at 10% maximum during scaling turns.',
        isPhase1Ready: true,
        requiredSimulations: 8
      },
      {
        id: 'pmm_g2',
        goalNumber: 2,
        title: 'Offer Resonance Mapping',
        phase: 1,
        targetTab: 'Target Market',
        conceptTerm: 'Offer Resonance',
        description: 'Map target avatar pain points and buyer profiles to high-resonance offer architectures that reduce conversion friction.',
        executionInstruction: 'Align your chosen target avatar in Target Market with a matching message framework (PAS, BAB, StoryBrand) in Card 2.',
        restraint: 'Must focus exclusively on 1 primary target segment at a time.',
        isPhase1Ready: true,
        requiredSimulations: 6
      },
      {
        id: 'pmm_g3',
        goalNumber: 3,
        title: 'Price Elasticity Diagnosis',
        phase: 1,
        targetTab: 'Offers',
        conceptTerm: 'Price Elasticity',
        description: 'Test and diagnose market demand elasticity by evaluating how price adjustments impact conversion rates across distinct segments.',
        executionInstruction: 'Test pricing variations ($49 vs $149 vs $299) and observe the conversion lift or drop-off in campaign projections.',
        restraint: 'Cannot deploy risk-reversal guarantees during the test turn.',
        isPhase1Ready: true,
        requiredSimulations: 10
      },
      {
        id: 'pmm_g4',
        goalNumber: 4,
        title: 'Channel & Persona Alignment',
        phase: 1,
        targetTab: 'Campaign',
        conceptTerm: 'Channel Affinity',
        description: 'Align GTM channel selection with target avatar channel density to maximize campaign cohesion multipliers.',
        executionInstruction: 'Set your active campaign channel strictly to a channel marked as "High Affinity" for your active target avatar.',
        restraint: 'Paid ad platform spend cap forces at least 1 organic or newsletter channel.',
        isPhase1Ready: true,
        requiredSimulations: 7
      },
      {
        id: 'pmm_g5',
        goalNumber: 5,
        title: 'Psychological Pricing Application',
        phase: 2,
        targetTab: 'Offers',
        conceptTerm: 'Price Anchoring',
        description: 'Leverage pricing tactics (anchoring, bundling, loss leaders) while safeguarding long-term brand trust and minimum price floors.',
        executionInstruction: 'Introduce high-value stackable bonuses and price anchoring to lift perceived value without discounting.',
        restraint: 'Fake bonuses trigger brand trust degradation penalties.',
        isPhase1Ready: false
      },
      {
        id: 'pmm_g6',
        goalNumber: 6,
        title: 'Offer Friction Countermeasures',
        phase: 1,
        targetTab: 'Offers',
        conceptTerm: 'Risk Reversal',
        description: 'Measure and counteract offer friction by deploying trust-building assets (case studies, webinars, guarantees) prior to high-ticket sales.',
        executionInstruction: 'Attach a Card 6 Risk-Reversal Guarantee to eliminate the high-ticket friction warning on an offer priced over $200.',
        restraint: 'Guarantees incur a 3.5% margin erosion liability in the simulation.',
        isPhase1Ready: true,
        requiredSimulations: 8
      },
      {
        id: 'pmm_g7',
        goalNumber: 7,
        title: 'Competitive SMP Analysis',
        phase: 2,
        targetTab: 'Target Market',
        conceptTerm: 'Competitive Positioning',
        description: 'Conduct competitive Segmentation, Messaging, and Positioning (SMP) analysis to capitalize on competitor weaknesses.',
        executionInstruction: 'Equip counter-keywords that exploit competitor slow-delivery or high-friction weaknesses.',
        restraint: 'Claiming unmatched speed without automation tools penalizes founder trust.',
        isPhase1Ready: false
      },
      {
        id: 'pmm_g8',
        goalNumber: 8,
        title: 'Promotional vs. Brand Equity Balancing',
        phase: 2,
        targetTab: 'Business',
        conceptTerm: 'Brand Equity',
        description: 'Balance short-term promotional sales pushes against baseline price perception and brand equity integrity.',
        executionInstruction: 'Execute a promotional wave and restore full baseline pricing in the following month without losing >15% volume.',
        restraint: 'Consecutive discounts permanently decay customer willingness-to-pay.',
        isPhase1Ready: false
      },
      {
        id: 'pmm_g9',
        goalNumber: 9,
        title: 'Full Journey Adoption Mapping',
        phase: 1,
        targetTab: 'Business',
        conceptTerm: 'Lifecycle Continuum',
        description: 'Map the buyer journey from initial product awareness through onboarding, feature adoption, and expansion.',
        executionInstruction: 'Maintain at least 1 active asset across all 4 Phases of the 1-Page Marketing Plan (Cards 1–12 active).',
        restraint: 'Simultaneously active cards increase monthly operational upkeep overhead.',
        isPhase1Ready: true,
        requiredSimulations: 12
      },
      {
        id: 'pmm_g10',
        goalNumber: 10,
        title: 'Business Model Transitioning',
        phase: 3,
        targetTab: 'Offers',
        conceptTerm: 'Business Model Migration',
        description: 'Evaluate the financial and demand impact of shifting business models (e.g., One-time to Tiered SaaS or Retainer).',
        executionInstruction: 'Transition existing one-time buyers into recurring membership subscriptions while maintaining 70%+ retention.',
        restraint: 'Triggers an immediate -30% Month 1 lump-sum cashflow dip.',
        isPhase1Ready: false
      }
    ]
  },
  demand_gen: {
    id: 'demand_gen',
    title: 'Marketing Manager (Demand Gen)',
    shortTitle: 'Demand Gen',
    tagline: 'Driving predictable pipeline volume, campaign ROAS, and channel balance.',
    coreFocus: 'Full-funnel budget pacing, campaign-to-tactic alignment, blended CAC, and eliminating orphan tactics.',
    primaryBossMetric: 'Blended CAC ($) & Campaign ROAS (x)',
    passivePerk: {
      name: 'Budget Efficiency',
      description: '+20% raw MQL output on funded channels with 100% aligned tactics.',
      badge: '+20% MQL Efficiency'
    },
    operationalLiability: {
      name: 'Overhead Sensitivity',
      description: 'Tool subscription costs and team salaries generate +15% team stress if cash runway drops below $1,000.',
      badge: '+15% Stress on Low Runway'
    },
    concepts: [
      {
        id: 'c_blended_cac',
        term: 'Blended Customer Acquisition Cost (CAC)',
        shortFormula: 'Blended CAC = Total Marketing & Sales Spend / Total Customers Acquired',
        definition: 'The true average cost to acquire one customer across all paid, earned, and organic channels combined. Blended CAC must remain well below customer Lifetime Value (LTV).',
        practicalInsight: 'Combining organic SEO with direct-response ads compresses blended CAC while maintaining high customer volume.',
        relevantTab: 'Campaign'
      },
      {
        id: 'c_orphan_tactics',
        term: 'Strategy-Tactic Alignment (Orphan Tactics)',
        definition: 'An "orphan tactic" is a paid action or employee effort funded on a marketing channel that does NOT support your active campaign objective. Orphan tactics produce 0% strategic impact.',
        practicalInsight: 'Audit your Tactics tab: every funded dollar must directly advance an active campaign in the Campaign tab.',
        relevantTab: 'Campaign'
      },
      {
        id: 'c_sprint_vs_compound',
        term: 'Sprint vs. Compound Asset Portfolio',
        definition: 'Sprint tactics (paid social ads) deliver immediate leads that evaporate when budget stops. Compound assets (SEO pillars, newsletters, referral loops) build residual baseline traffic that pays dividends for months.',
        practicalInsight: 'Allocate 60% of budget to short-term sprints for cashflow, and 40% to compound evergreen assets for sustainable long-term scale.',
        relevantTab: 'Tactics'
      },
      {
        id: 'c_funnel_bottlenecks',
        term: 'Funnel Bottleneck Isolation',
        definition: 'Identifying the single weakest stage in the conversion chain (Traffic → Lead Capture → Nurture → Close → Retain). Pumping traffic into a leaking funnel burns capital without generating revenue.',
        practicalInsight: 'If lead conversion is low, fix Card 4 (Lead Magnet) and Card 5 (Nurture) before increasing Card 3 (Media Ad Spend).',
        relevantTab: 'Business'
      }
    ],
    goals: [
      {
        id: 'dg_g1',
        goalNumber: 1,
        title: 'Full-Funnel Budget Pacing',
        phase: 1,
        targetTab: 'Campaign',
        conceptTerm: 'Budget Pacing',
        description: 'Allocate monthly marketing budgets across awareness, nurture, and conversion tactics to maintain predictable lead generation.',
        executionInstruction: 'Distribute your budget across top-of-funnel ads, mid-funnel lead capture, and bottom-of-funnel retargeting while maintaining a healthy cash reserve ($200–$500).',
        restraint: '15% discretionary budget cut imposed at start of month.',
        isPhase1Ready: true,
        requiredSimulations: 8
      },
      {
        id: 'dg_g2',
        goalNumber: 2,
        title: 'Strategy-Tactic Alignment',
        phase: 1,
        targetTab: 'Campaign',
        conceptTerm: 'Orphan Tactic Elimination',
        description: 'Eliminate unaligned "orphan tactics" by ensuring 100% of tactical execution directly supports active campaign objectives.',
        executionInstruction: 'Ensure 0 orphan tactics are detected on your active campaigns table.',
        restraint: 'Must run at least 2 distinct campaigns simultaneously without orphan bleed.',
        isPhase1Ready: true,
        requiredSimulations: 6
      },
      {
        id: 'dg_g3',
        goalNumber: 3,
        title: 'Sprint vs. Compound Asset Portfolio Management',
        phase: 1,
        targetTab: 'Tactics',
        conceptTerm: 'Compound Assets',
        description: 'Balance short-term direct-response ad sprints with long-term evergreen assets (SEO, community engines) to stabilize lead flow.',
        executionInstruction: 'Generate at least 40% of your total projected MQLs from organic or compound channels (SEO, newsletter, community).',
        restraint: 'Paid ad channel costs are inflated by 25% due to platform privacy changes.',
        isPhase1Ready: true,
        requiredSimulations: 10
      },
      {
        id: 'dg_g4',
        goalNumber: 4,
        title: 'ROAS & Blended CAC Optimization',
        phase: 1,
        targetTab: 'Analytics',
        conceptTerm: 'Blended CAC',
        description: 'Manage campaign budget ceilings and focus hour allocations to maximize blended return on ad spend (ROAS) and marketing ROI.',
        executionInstruction: 'Achieve a blended ROAS of ≥ 3.8x across your active campaign portfolio.',
        restraint: 'Strict monthly revenue quota enforced ($10,000+).',
        isPhase1Ready: true,
        requiredSimulations: 8
      },
      {
        id: 'dg_g5',
        goalNumber: 5,
        title: 'Funnel Bottleneck Isolation',
        phase: 1,
        targetTab: 'Business',
        conceptTerm: 'Bottleneck Diagnostics',
        description: 'Identify and resolve top-of-funnel traffic bottlenecks before committing capital to middle- and bottom-of-funnel expansion.',
        executionInstruction: 'Resolve at least 2 flagged bottleneck warnings in the Business/Review tabs in a single simulation turn.',
        restraint: 'Founder Focus hours capped at 25 hours max.',
        isPhase1Ready: true,
        requiredSimulations: 7
      },
      {
        id: 'dg_g6',
        goalNumber: 6,
        title: 'Multi-Channel CAC Management',
        phase: 1,
        targetTab: 'Campaign',
        conceptTerm: 'Channel CAC Ceiling',
        description: 'Calculate and maintain target CAC thresholds across diverse paid, earned, and owned media channels.',
        executionInstruction: 'Maintain every individual active campaign channel CAC below $85 per MQL.',
        restraint: 'Channel switching incurs a 10% setup friction penalty on new channels.',
        isPhase1Ready: true,
        requiredSimulations: 9
      },
      {
        id: 'dg_g7',
        goalNumber: 7,
        title: 'Multi-Touch Attribution Analysis',
        phase: 2,
        targetTab: 'Analytics',
        conceptTerm: 'Attribution Modeling',
        description: 'Formulate multi-touch attribution models to identify which channel combinations yield the highest velocity MQLs.',
        executionInstruction: 'Reallocate spend from a high Last-Touch channel to a high First-Touch channel to lift total pipeline.',
        restraint: 'First-touch channels have a 1-turn delayed pipeline maturation curve.',
        isPhase1Ready: false
      },
      {
        id: 'dg_g8',
        goalNumber: 8,
        title: 'Macro & Seasonality Adaptation',
        phase: 2,
        targetTab: 'Business',
        conceptTerm: 'Seasonality Index',
        description: 'Adjust marketing messaging and channel spend dynamically in response to macro market shifts, regulation, and seasonality.',
        executionInstruction: 'Adapt campaign flighting to match the current quarterly seasonality factor (Q1–Q4).',
        restraint: 'Off-peak quarters suffer a 15% baseline conversion drag.',
        isPhase1Ready: false
      },
      {
        id: 'dg_g9',
        goalNumber: 9,
        title: 'Sales Capacity Synchronization',
        phase: 2,
        targetTab: 'Campaign',
        conceptTerm: 'Sales Capacity SLA',
        description: 'Synchronize marketing campaign pacing to ensure lead generation volume matches sales team follow-up capacity.',
        executionInstruction: 'Keep generated MQL volume within ±15% of team handling capacity to prevent lead rotting.',
        restraint: 'Surplus leads rot with a 65% conversion decay penalty.',
        isPhase1Ready: false
      },
      {
        id: 'dg_g10',
        goalNumber: 10,
        title: 'Causal Variance Decomposition',
        phase: 1,
        targetTab: 'Review',
        conceptTerm: 'Why It Moved Analysis',
        description: 'Analyze cause-and-effect performance variance ("Why It Moved" diagnostics) to refine campaign strategy turn-over-turn.',
        executionInstruction: 'Audit Elena Vance’s monthly CMO review report and correctly identify the primary driver of revenue movement.',
        restraint: 'High team stress (>70%) truncates CMO guidance details.',
        isPhase1Ready: true,
        requiredSimulations: 12
      }
    ]
  },
  growth: {
    id: 'growth',
    title: 'Growth Lead / Growth Marketer',
    shortTitle: 'Growth',
    tagline: 'Engineering rapid, non-linear growth through viral loops, retention, and experimentation.',
    coreFocus: 'Audience ad fatigue, TAM saturation curves, viral K-factors, diminishing returns, and PLG expansion.',
    primaryBossMetric: 'Viral K-Factor (>0.20) & Compounding LTV:CAC (>3.5x)',
    passivePerk: {
      name: 'Viral Loop Catalyst',
      description: '+25% viral K-factor and +30% referral velocity on Card 9 advocacy triggers.',
      badge: '+25% Viral K-Factor'
    },
    operationalLiability: {
      name: 'Ad Fatigue Vulnerability',
      description: 'Audience ad fatigue builds 1.5x faster when scaling paid ad channels beyond $2,500/mo.',
      badge: '1.5x Ad Fatigue Rate'
    },
    concepts: [
      {
        id: 'c_ad_fatigue',
        term: 'Audience Ad Fatigue & Saturation Decay',
        shortFormula: 'CTR Decay = Base CTR * (1 - (Ad Fatigue % / 100))',
        definition: 'When the same target audience is repeatedly exposed to identical creative or ads, CTR drops precipitously while CPMs and CAC climb. The audience grows blind to the message.',
        practicalInsight: 'When avatar ad fatigue crosses 40%, cycle off paid social channels into organic nurture, community drops, or creative refreshes.',
        relevantTab: 'Target Market'
      },
      {
        id: 'c_viral_k_factor',
        term: 'Viral K-Factor & Referral Velocity',
        shortFormula: 'K = Invites Sent per Customer * Conversion Rate of Invite',
        definition: 'The viral coefficient ($K$) measures how many new users each paying customer brings in. A K-factor of 0.25 means 100 customers bring 25 free customers ($0 CAC), dramatically boosting LTV:CAC.',
        practicalInsight: 'Deploy two-sided referral incentives in Card 9 to turn satisfied customers into an active unpaid sales force.',
        relevantTab: 'Offers'
      },
      {
        id: 'c_diminishing_returns',
        term: 'Law of Diminishing Marginal Returns',
        definition: 'As more capital is poured into a single channel, each additional dollar produces fewer incremental leads. Scaling requires expanding into secondary channels before the inflection point.',
        practicalInsight: 'Spreading $2,000 across 2 complementary channels yields significantly more MQLs than dumping $2,000 into 1 saturated channel.',
        relevantTab: 'Tactics'
      },
      {
        id: 'c_retention_loops',
        term: 'Retention-Driven Acquisition Loops',
        definition: 'Customer retention is not just a defense against churn; it is your highest-leverage acquisition engine. Delighted long-term customers produce social proof, case studies, and word-of-mouth.',
        practicalInsight: 'Investing $300 in customer onboarding in Phase 3 can lower top-of-funnel CAC by 35% via compounding word-of-mouth.',
        relevantTab: 'Business'
      }
    ],
    goals: [
      {
        id: 'gw_g1',
        goalNumber: 1,
        title: 'Ad Fatigue & Trust Recovery Management',
        phase: 1,
        targetTab: 'Target Market',
        conceptTerm: 'Ad Fatigue Recovery',
        description: 'Manage audience ad fatigue and saturation decay curves by cycling between paid acquisition and organic nurture content.',
        executionInstruction: 'Reduce active avatar ad fatigue below 25% by cycling paid spend into organic value drops or community nurture.',
        restraint: 'Paid ad budget capped at $500 during recovery turns.',
        isPhase1Ready: true,
        requiredSimulations: 8
      },
      {
        id: 'gw_g2',
        goalNumber: 2,
        title: 'TAM Saturation Navigation',
        phase: 2,
        targetTab: 'Target Market',
        conceptTerm: 'TAM Saturation S-Curve',
        description: 'Navigate the non-linear S-curve of Total Addressable Market (TAM) saturation to prevent runaway CAC during scaling phases.',
        executionInstruction: 'Expand into a secondary avatar segment before your primary audience crosses 70% market penetration.',
        restraint: 'Secondary avatar starts with 0.0 initial brand trust.',
        isPhase1Ready: false
      },
      {
        id: 'gw_g3',
        goalNumber: 3,
        title: 'Viral & Referral Loop Design',
        phase: 1,
        targetTab: 'Offers',
        conceptTerm: 'Viral K-Factor',
        description: 'Design self-sustaining viral loops and referral mechanics that lower blended customer acquisition costs.',
        executionInstruction: 'Activate Card 9 Referral tactics and advocacy triggers to lift projected viral K-factor past 0.20.',
        restraint: 'Referral rewards reduce gross margin by 5%.',
        isPhase1Ready: true,
        requiredSimulations: 10
      },
      {
        id: 'gw_g4',
        goalNumber: 4,
        title: 'Disciplined Growth Experimentation',
        phase: 3,
        targetTab: 'Campaign',
        conceptTerm: 'A/B Split Testing',
        description: 'Execute structured growth experimentation frameworks that balance high-risk/high-reward channels with core acquisition drivers.',
        executionInstruction: 'Run an A/B split test with ≥ 95% statistical confidence and deploy the winning variant.',
        restraint: 'Tracking tools incur a +20% overhead fee; requires 400+ sample volume.',
        isPhase1Ready: false
      },
      {
        id: 'gw_g5',
        goalNumber: 5,
        title: 'Diminishing Returns Identification',
        phase: 1,
        targetTab: 'Tactics',
        conceptTerm: 'Diminishing Returns',
        description: 'Identify the exact tipping point where channel diminishing returns set in to reallocate growth capital proactively.',
        executionInstruction: 'Diversify spend across at least 2 channels, avoiding funding any single tactic beyond $1,200/mo.',
        restraint: 'Strict total budget ceiling enforced ($3,000 max).',
        isPhase1Ready: true,
        requiredSimulations: 7
      },
      {
        id: 'gw_g6',
        goalNumber: 6,
        title: 'PLG Funnel Optimization',
        phase: 2,
        targetTab: 'Offers',
        conceptTerm: 'Product-Led Growth (PLG)',
        description: 'Optimize product-led growth (PLG) funnels from free trial or freemium sign-ups into paid tier conversions.',
        executionInstruction: 'Deploy an onboarding tactic in Card 7 that lifts trial-to-paid conversion rate by +15%.',
        restraint: 'Free tier user load increases fixed server costs by $0.50/user.',
        isPhase1Ready: false
      },
      {
        id: 'gw_g7',
        goalNumber: 7,
        title: 'Retention-Driven Acquisition Loops',
        phase: 1,
        targetTab: 'Business',
        conceptTerm: 'Retention Flywheel',
        description: 'Build compounding growth loops where customer retention directly feeds top-of-funnel awareness and referral loops.',
        executionInstruction: 'Maintain customer churn rate below 3.5% while achieving over 100 active customers.',
        restraint: 'Customer onboarding overhead adds $150/mo fixed cost.',
        isPhase1Ready: true,
        requiredSimulations: 9
      },
      {
        id: 'gw_g8',
        goalNumber: 8,
        title: 'Acquisition vs. Retention Trade-off Analysis',
        phase: 1,
        targetTab: 'Business',
        conceptTerm: 'LTV:CAC Flywheel Balance',
        description: 'Analyze the trade-offs between rapid customer acquisition velocity and long-term cohort retention/churn rates.',
        executionInstruction: 'Achieve an LTV:CAC ratio of ≥ 3.8x with CAC Payback Period under 35 days in Card 12.',
        restraint: 'Front-end paid CAC is artificially increased by 20%.',
        isPhase1Ready: true,
        requiredSimulations: 11
      },
      {
        id: 'gw_g9',
        goalNumber: 9,
        title: 'Cross-Persona Advocacy Cascades',
        phase: 3,
        targetTab: 'Target Market',
        conceptTerm: 'Bottom-Up Land & Expand',
        description: 'Deploy cross-channel growth plays that leverage primary user advocacy to unlock secondary enterprise decision-makers.',
        executionInstruction: 'Accumulate 25+ Gen-Z power users to automatically trigger an Enterprise CFO B2B deal.',
        restraint: 'User satisfaction below 80% freezes enterprise pipeline progression.',
        isPhase1Ready: false
      },
      {
        id: 'gw_g10',
        goalNumber: 10,
        title: 'Asset Decay & Reinvestment Modeling',
        phase: 2,
        targetTab: 'Tactics',
        conceptTerm: 'Content Half-Life Decay',
        description: 'Calculate the decay rate of evergreen growth assets to schedule reinvestments before performance drops off.',
        executionInstruction: 'Maintain at least 3 evergreen assets above 80% freshness rating using minimal maintenance hours.',
        restraint: 'Maintenance hours drain founder stamina directly.',
        isPhase1Ready: false
      }
    ]
  }
};
