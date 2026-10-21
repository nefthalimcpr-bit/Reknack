export interface SubMarket {
  id: string;
  name: string;
  description: string;
  expectedAov: number;
  priorityLevel: 'High' | 'Medium' | 'Growth';
}

export interface TargetSegment {
  id: string;
  name: string;
  tagline: string;
  tam: number; // in USD or account count
  accountCount: number;
  subMarkets?: SubMarket[];
  icp: {
    firmographics: string;
    decisionMakers: string;
    painPoints: string[];
    avgDealSize: number;
    salesCycleDays: number;
  };
  baseline: {
    adSpend: number;
    adCpa: number;
    emailCtr: number;
    emailOpenRate: number;
    outreachVolumeDaily: number;
    leadToConsultationRate: number;
    consultationToCloseRate: number;
    monthlyTraffic: number;
    monthlyLeads: number;
    scheduledConsultations: number;
    estimatedRevenue: number;
    cac: number;
  };
}

export interface ActiveStrategy {
  id: string;
  name: string;
  channel: 'Paid Ads' | 'Social' | 'Email' | 'Outreach' | 'Events';
  targetSegmentId: string;
  status: 'Active' | 'Paused' | 'Simulated';
  monthlyBudget: number;
  tactics: string[];
}

export interface PillarMetrics {
  social: {
    followersGrowth: number;
    followersTotal: number;
    engagementRate: number; // percentage
    commentsMonthly: number;
    clicksToWeb: number;
    topPerformingPostType: string;
  };
  web: {
    organicTraffic: number;
    paidTraffic: number;
    offerClicks: number;
    leadmagnetDownloads: number;
    buynowConversions: number;
    topConvertedOffer: string;
  };
  paidAds: {
    adSpend: number;
    impressions: number;
    clicks: number;
    ctr: number; // percentage
    conversions: number;
    cpa: number;
    roas: number;
    topAdCreative: string;
  };
  email: {
    activeCampaigns: number;
    activeSequences: number;
    openRate: number; // percentage
    ctr: number; // percentage
    mostBoughtOffer: string;
  };
  salesPipeline: {
    eventRegistrations: number;
    eventAttendees: number;
    outreachMessagesSent: number;
    scheduledConsultations: number;
    nurturedLeadsFollowup: number;
    crmQualifiedLeads: number;
    crmLeadQualityScore: number; // 1-10
    leadToOppRate: number; // percentage
  };
}

export interface PillarImpactDriver {
  actionName: string;
  category: string;
  impactDescription: string;
  leverType: 'Action Selected' | 'Lead Engine Lever' | 'Team Skill Match' | 'Tool Automation' | 'Resource Bottleneck';
  isPositive: boolean;
}

export interface PillarKPIItem {
  id: string;
  name: string;
  value: string | number;
  baseline: string | number;
  deltaPercent: number;
  unit?: string;
  status: 'positive' | 'neutral' | 'negative';
  description?: string;
}

export interface PillarChannelData {
  id: 'social_awareness' | 'web_lead_capture' | 'paid_advertising' | 'email_nurture' | 'direct_sales_pipeline';
  title: string;
  channelSubtitle: string;
  category: 'Marketing & Sales';
  statusSummary: string;
  overallTrajectory: 'high_growth' | 'moderate_growth' | 'stable' | 'declining';
  growthRatePercent: number;
  primaryMetric: string;
  primaryValue: string;
  kpis: PillarKPIItem[];
  trajectoryHistory: Array<{
    period: string;
    value: number;
    benchmark: number;
    growthPercent: number;
  }>;
  impactDrivers: {
    growthDrivers: PillarImpactDriver[];
    bottlenecks: PillarImpactDriver[];
  };
  leadEngineTie: {
    targetSegmentName: string;
    avatarHookAlignment: string;
    activeLevers: string[];
    recommendation: string;
  };
}

export interface SimulationAdjustment {
  channel: string;
  variable: string;
  current_value: number;
  simulated_value: number;
  percentage_change?: number;
}

export interface SimulationRunRequest {
  target_segment_id: string;
  scenario_name: string;
  adjustments: SimulationAdjustment[];
}

export interface SimulationRunResponse {
  scenario_id: string;
  scenario_name: string;
  target_segment: string;
  target_segment_id: string;
  baseline_metrics: {
    monthly_leads: number;
    scheduled_consultations: number;
    estimated_revenue: number;
    cac: number;
    traffic?: number;
    conversion_rate?: number;
  };
  projected_metrics: {
    monthly_leads: number;
    scheduled_consultations: number;
    estimated_revenue: number;
    cac: number;
    traffic?: number;
    conversion_rate?: number;
  };
  delta_highlights: {
    lead_growth: string;
    revenue_growth: string;
    cac_efficiency: string;
    consultation_growth?: string;
  };
  confidence_level: string;
  ai_executive_summary?: {
    overview: string;
    strategic_risks: string[];
    recommended_guardrails: string[];
  };
  timestamp?: string;
}
