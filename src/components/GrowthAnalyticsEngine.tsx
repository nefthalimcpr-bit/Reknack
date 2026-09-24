import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  BarChart3,
  Layers,
  Users,
  Mail,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Calendar,
  DollarSign,
  Activity,
  RefreshCw,
  History,
  Info,
  ShieldCheck,
  MousePointerClick,
  Share2,
  Zap,
  ExternalLink,
  BookmarkPlus,
  Table as TableIcon,
  LayoutGrid,
  ChevronRight,
  Briefcase,
  Crosshair,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import {
  TARGET_SEGMENTS_DATA,
  ACTIVE_STRATEGIES_DATA,
  PILLAR_METRICS_DATA,
  DEFAULT_PRESET_SCENARIOS,
  getPillarChannelsData
} from '../data/analyticsData';
import { 
  TargetSegment, 
  PillarChannelData, 
  SimulationRunResponse 
} from '../types/analytics';
import { BusinessAction } from '../types/zeroBasedTypes';
import { GameState } from '../types';

type EngineMode = 'matrix' | 'attribution' | 'scenarios';
type MatrixDisplayMode = 'both' | 'table' | 'cards';

interface GrowthAnalyticsEngineProps {
  businessActions?: BusinessAction[];
  selectedActions?: string[];
  selectedTools?: string[];
  gameState?: GameState;
  onNavigateTab?: (tabName: string) => void;
}

export const GrowthAnalyticsEngine: React.FC<GrowthAnalyticsEngineProps> = ({
  businessActions = [],
  selectedActions = [],
  selectedTools = [],
  gameState,
  onNavigateTab
}) => {
  // Navigation & Segment selection
  const [activeMode, setActiveMode] = useState<EngineMode>('matrix');
  const [matrixDisplayMode, setMatrixDisplayMode] = useState<MatrixDisplayMode>('both');
  
  // Read initial segment from localStorage or fallback to default
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_target_segment');
      if (saved && TARGET_SEGMENTS_DATA.some(s => s.id === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'seg_88f92a1b-3c4d';
  });

  const handleSelectSegment = (id: string) => {
    setSelectedSegmentId(id);
    try {
      localStorage.setItem('lead_engine_target_segment', id);
    } catch {
      // ignore
    }
  };

  const activeSegment: TargetSegment =
    TARGET_SEGMENTS_DATA.find((s) => s.id === selectedSegmentId) || TARGET_SEGMENTS_DATA[0];

  // Pillar channels data generated for current target segment + active actions
  const basePillarChannels: PillarChannelData[] = getPillarChannelsData(
    selectedSegmentId,
    selectedActions
  );

  // User-selected primary tackle KPI per pillar channel (persisted for upcoming goal engine)
  const [selectedPrimaryKpis, setSelectedPrimaryKpis] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('lead_engine_primary_kpis');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      social_awareness: 'soc_eng_rate',
      web_lead_capture: 'web_leads',
      paid_advertising: 'paid_cpa',
      email_nurture: 'em_open',
      direct_sales_pipeline: 'sales_consults'
    };
  });

  const handleTogglePrimaryKpi = (channelId: string, kpiId: string) => {
    setSelectedPrimaryKpis((prev) => {
      const updated = { ...prev, [channelId]: kpiId };
      try {
        localStorage.setItem('lead_engine_primary_kpis', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Enhance pillar channels with player's selected primary KPI to tackle
  const pillarChannels = basePillarChannels.map((pillar) => {
    const selectedKpiId = selectedPrimaryKpis[pillar.id];
    const foundKpi = pillar.kpis.find((k) => k.id === selectedKpiId);
    if (foundKpi) {
      return {
        ...pillar,
        primaryMetric: foundKpi.name,
        primaryValue: foundKpi.value,
        activePrimaryKpiId: foundKpi.id,
      };
    }
    return {
      ...pillar,
      activePrimaryKpiId: pillar.kpis[0]?.id || '',
    };
  });

  // Saved scenarios state (initial seeded scenarios + user saved)
  const [savedScenarios, setSavedScenarios] = useState<SimulationRunResponse[]>([
    {
      scenario_id: 'scen_baseline_midmarket',
      scenario_name: 'Mid-Market Omnichannel Scale Benchmark',
      target_segment: 'Mid-Market Enterprise',
      target_segment_id: 'seg_88f92a1b-3c4d',
      baseline_metrics: {
        monthly_leads: 120,
        scheduled_consultations: 18,
        estimated_revenue: 36000,
        cac: 277.77,
      },
      projected_metrics: {
        monthly_leads: 175,
        scheduled_consultations: 29,
        estimated_revenue: 58000,
        cac: 215.50,
      },
      delta_highlights: {
        lead_growth: '+45.8%',
        revenue_growth: '+61.1%',
        cac_efficiency: '-22.4%',
      },
      confidence_level: 'High (88%)',
      ai_executive_summary: {
        overview: 'Expanding paid intent search and SDR personalized video audits yields immediate high-intent pipeline expansion.',
        strategic_risks: ['Sales engineer calendar saturation above 25 demos/week.'],
        recommended_guardrails: ['Deploy pre-demo qualification rubric before booking calendar slots.']
      },
      timestamp: new Date().toISOString()
    },
    {
      scenario_id: 'scen_enterprise_vip',
      scenario_name: 'Enterprise Executive Roundtable Cadence',
      target_segment: 'Enterprise Buyers',
      target_segment_id: 'seg_77e81a0a-2b3c',
      baseline_metrics: {
        monthly_leads: 65,
        scheduled_consultations: 12,
        estimated_revenue: 76500,
        cac: 1250.00,
      },
      projected_metrics: {
        monthly_leads: 92,
        scheduled_consultations: 21,
        estimated_revenue: 135000,
        cac: 980.00,
      },
      delta_highlights: {
        lead_growth: '+41.5%',
        revenue_growth: '+76.5%',
        cac_efficiency: '-21.6%',
      },
      confidence_level: 'Very High (92%)',
      ai_executive_summary: {
        overview: 'C-suite private dinners combined with SOC2 migration blueprints accelerate enterprise decision velocity.',
        strategic_risks: ['High upfront event cost requires strict multi-stakeholder follow-through.'],
        recommended_guardrails: ['Enforce 14-day SLA on bespoke boardroom proposal delivery.']
      },
      timestamp: new Date(Date.now() - 86400000 * 2).toISOString()
    }
  ]);

  const [newScenarioName, setNewScenarioName] = useState<string>('');
  const [showSaveModal, setShowSaveModal] = useState<boolean>(false);

  const handleSaveCurrentSnapshot = () => {
    const name = newScenarioName.trim() || `${activeSegment.name} Strategy Snapshot`;
    const newScenario: SimulationRunResponse = {
      scenario_id: `scen_${Date.now()}`,
      scenario_name: name,
      target_segment: activeSegment.name,
      target_segment_id: activeSegment.id,
      baseline_metrics: {
        monthly_leads: activeSegment.baseline.monthlyLeads,
        scheduled_consultations: activeSegment.baseline.scheduledConsultations,
        estimated_revenue: activeSegment.baseline.estimatedRevenue,
        cac: activeSegment.baseline.cac,
      },
      projected_metrics: {
        monthly_leads: Math.round(activeSegment.baseline.monthlyLeads * 1.25),
        scheduled_consultations: Math.round(activeSegment.baseline.scheduledConsultations * 1.3),
        estimated_revenue: Math.round(activeSegment.baseline.estimatedRevenue * 1.28),
        cac: Math.round(activeSegment.baseline.cac * 0.88),
      },
      delta_highlights: {
        lead_growth: '+25.0%',
        revenue_growth: '+28.0%',
        cac_efficiency: '-12.0%',
      },
      confidence_level: 'High (85%)',
      ai_executive_summary: {
        overview: `Strategy snapshot captured for ${activeSegment.name} based on active 5-pillar levers and marketing actions.`,
        strategic_risks: ['Channel fatigue if creative refresh is not scheduled monthly.'],
        recommended_guardrails: ['Maintain balanced focus score in Lead Engine Plan.']
      },
      timestamp: new Date().toISOString()
    };

    setSavedScenarios(prev => [newScenario, ...prev]);
    setNewScenarioName('');
    setShowSaveModal(false);
  };

  // Channel icon helper
  const getChannelIcon = (id: string) => {
    switch (id) {
      case 'social_awareness':
        return Share2;
      case 'web_lead_capture':
        return MousePointerClick;
      case 'paid_advertising':
        return DollarSign;
      case 'email_nurture':
        return Mail;
      case 'direct_sales_pipeline':
      default:
        return Activity;
    }
  };

  // Trajectory badge helper
  const renderTrajectoryBadge = (trajectory: PillarChannelData['overallTrajectory'], rate: number) => {
    switch (trajectory) {
      case 'high_growth':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
            <ArrowUpRight className="w-3.5 h-3.5" />
            +{rate}% High Growth
          </span>
        );
      case 'moderate_growth':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-blue-500/10 text-blue-700 border border-blue-500/20">
            <ArrowUpRight className="w-3.5 h-3.5" />
            +{rate}% Steady Growth
          </span>
        );
      case 'stable':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-slate-500/10 text-slate-700 border border-slate-500/20">
            <TrendingUp className="w-3.5 h-3.5" />
            +{rate}% Stable
          </span>
        );
      case 'declining':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-amber-500/10 text-amber-700 border border-amber-500/20">
            <ArrowDownRight className="w-3.5 h-3.5" />
            {rate}% Softening
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Banner */}
      <div className="p-6 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-500/10 text-blue-600 border border-blue-500/30">
                Marketing & Sales Analytics
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-700 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Lead Engine Plan Grounded
              </span>
            </div>
            <h1 className="text-xl lg:text-2xl font-black tracking-tight text-[var(--ink)]">
              Growth Analytics Engine
            </h1>
            <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-3xl">
              Consolidated Five-Pillar performance matrix for marketing and sales channels. Track primary KPIs, trajectory direction, and the concrete actions driving growth or bottlenecks.
            </p>
          </div>

          {/* Engine Mode Switcher */}
          <div className="flex items-center bg-[var(--canvas)] p-1 rounded-xl border border-[var(--border)] self-start lg:self-auto shadow-sm">
            <button
              onClick={() => setActiveMode('matrix')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'matrix'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              5-Pillar Matrix
            </button>
            <button
              onClick={() => setActiveMode('attribution')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'attribution'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Attribution Split
            </button>
            <button
              onClick={() => setActiveMode('scenarios')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'scenarios'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <History className="w-4 h-4" />
              Saved Scenarios ({savedScenarios.length})
            </button>
          </div>
        </div>

        {/* Lead Engine Plan Target Segment Connection Bar */}
        <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
              <Target className="w-4 h-4 text-blue-600" />
              <span>Target Segment:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TARGET_SEGMENTS_DATA.map((seg) => {
                const isSelected = selectedSegmentId === seg.id;
                return (
                  <button
                    key={seg.id}
                    onClick={() => handleSelectSegment(seg.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-slate-400'}`}></span>
                    {seg.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={() => onNavigateTab?.('Business')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--canvas)] hover:bg-blue-500/10 text-blue-600 hover:text-blue-700 text-xs font-bold border border-blue-500/30 transition-all"
              title="Open Lead Engine Plan & Strategic Levers"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Lead Engine Plan & Levers</span>
              <ExternalLink className="w-3 h-3" />
            </button>
            {activeMode === 'matrix' && (
              <button
                onClick={() => setShowSaveModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>Save Scenario</span>
              </button>
            )}
          </div>
        </div>

        {/* Selected Segment Context Banner */}
        <div className="mt-3.5 p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[var(--ink-muted)]">
            <span className="font-bold text-[var(--ink)]">{activeSegment.name}:</span>
            <span>{activeSegment.tagline}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
            <span>TAM: <strong className="text-[var(--ink)]">${(activeSegment.tam / 1000000).toFixed(0)}M</strong></span>
            <span>Avg Deal: <strong className="text-[var(--ink)]">${activeSegment.icp.avgDealSize.toLocaleString()}</strong></span>
            <span>Sales Cycle: <strong className="text-[var(--ink)]">{activeSegment.icp.salesCycleDays} Days</strong></span>
          </div>
        </div>
      </div>

      {/* Save Scenario Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[var(--surface)] p-6 rounded-2xl border-2 border-[var(--border)] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-[var(--ink)] flex items-center gap-2">
                <BookmarkPlus className="w-4 h-4 text-emerald-600" />
                Save Strategy Scenario
              </h3>
              <button
                onClick={() => setShowSaveModal(false)}
                className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              Store current 5-Pillar Matrix KPIs, trajectories, and impact drivers for <strong>{activeSegment.name}</strong> as an auditable historical scenario.
            </p>
            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">Scenario Label</label>
              <input
                type="text"
                value={newScenarioName}
                onChange={(e) => setNewScenarioName(e.target.value)}
                placeholder={`e.g., Q4 ${activeSegment.name} Expansion`}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink)] focus:outline-hidden focus:border-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-3.5 py-2 text-xs font-bold rounded-xl border border-[var(--border)] text-[var(--ink-muted)] hover:bg-[var(--canvas)]"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCurrentSnapshot}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
              >
                Confirm & Save Scenario
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODE 1: UNIFIED FIVE-PILLAR MATRIX (MARKETING & SALES) */}
      {/* ========================================================= */}
      {activeMode === 'matrix' && (
        <div className="space-y-6">
          {/* Controls Bar: View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-[var(--ink)] tracking-wider">
                Unified Category: Marketing & Sales
              </span>
              <span className="text-[10px] text-[var(--ink-muted)] hidden md:inline">
                • 5 Core Funnel Pillars with KPIs, Trajectories & Action Impact Drivers
              </span>
            </div>

            <div className="flex items-center gap-1 bg-[var(--canvas)] p-1 rounded-xl border border-[var(--border)] self-start sm:self-auto">
              <button
                onClick={() => setMatrixDisplayMode('both')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  matrixDisplayMode === 'both'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                All Views
              </button>
              <button
                onClick={() => setMatrixDisplayMode('table')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  matrixDisplayMode === 'table'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                Table Only
              </button>
              <button
                onClick={() => setMatrixDisplayMode('cards')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  matrixDisplayMode === 'cards'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Cards Only
              </button>
            </div>
          </div>

          {/* Active Objectives: Primary KPIs to Tackle (Fed into Upcoming Milestone Goals) */}
          <div className="p-4 bg-[var(--surface)] rounded-2xl border-2 border-blue-500/30 shadow-[0_4px_0_var(--border)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white flex items-center gap-1">
                    <Crosshair className="w-3 h-3" />
                    Focus Target Objectives
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-[var(--ink)]">
                    Primary KPIs Selected to Tackle (Milestone Objectives)
                  </h3>
                </div>
                <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                  Toggle any KPI in the cards below to adjust the primary objective to tackle for each channel.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-500/10 px-2.5 py-1 rounded-xl border border-blue-500/20 self-start md:self-auto flex items-center gap-1">
                <Target className="w-3 h-3 text-blue-600" />
                5 Channel Targets Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {pillarChannels.map((p, pIdx) => (
                <div key={p.id} className="p-2.5 rounded-xl bg-[var(--canvas)] border border-blue-500/20 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-[var(--ink-muted)] block truncate">
                      Pillar {pIdx + 1}: {p.title}
                    </span>
                    <span className="text-xs font-black text-[var(--ink)] block truncate mt-0.5">
                      {p.primaryMetric}
                    </span>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-[var(--border)] flex items-center justify-between">
                    <span className="text-sm font-mono font-black text-blue-600">
                      {p.primaryValue}
                    </span>
                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-700 border border-blue-500/20">
                      Target
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1. EXECUTIVE CONSOLIDATED 5-PILLAR TRAJECTORY TABLE */}
          {(matrixDisplayMode === 'both' || matrixDisplayMode === 'table') && (
            <div className="p-5 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-base font-black text-[var(--ink)] flex items-center gap-2">
                    <TableIcon className="w-4 h-4 text-blue-600" />
                    Five-Pillar Marketing & Sales Trajectory Matrix
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Side-by-side performance summary comparing current KPIs, trajectory direction, and primary impact factors.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-600 border border-blue-500/20 self-start sm:self-auto">
                  Target: {activeSegment.name}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b-2 border-[var(--border)] text-[var(--ink-muted)] font-mono uppercase text-[10px]">
                      <th className="pb-3 font-bold">Marketing & Sales Pillar</th>
                      <th className="pb-3 font-bold">Primary KPI (Target to Tackle)</th>
                      <th className="pb-3 font-bold">Baseline</th>
                      <th className="pb-3 font-bold">KPI Trajectory</th>
                      <th className="pb-3 font-bold min-w-[220px]">What Impacted This KPI (Actions / Levers)</th>
                      <th className="pb-3 font-bold">Lead Engine Alignment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] font-medium text-[var(--ink)]">
                    {pillarChannels.map((pillar, idx) => {
                      const Icon = getChannelIcon(pillar.id);
                      const primaryGrowthDriver = pillar.impactDrivers.growthDrivers[0];
                      return (
                        <tr
                          key={pillar.id}
                          className="hover:bg-[var(--canvas)] transition-colors"
                        >
                          {/* Pillar Name & Subtitle */}
                          <td className="py-4 font-bold">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 border border-blue-500/20 shrink-0">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-[10px] font-mono text-[var(--ink-muted)] block uppercase">
                                  Pillar {idx + 1}
                                </span>
                                <span className="text-xs font-black text-[var(--ink)] block">
                                  {pillar.title}
                                </span>
                                <span className="text-[10px] text-[var(--ink-muted)] block">
                                  {pillar.channelSubtitle}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Primary KPI */}
                          <td className="py-4">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-black text-sm text-[var(--ink)] block">
                                {pillar.primaryValue}
                              </span>
                              <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-blue-500/10 text-blue-700 border border-blue-500/20">
                                Tackle Target
                              </span>
                            </div>
                            <span className="text-[10px] text-[var(--ink-muted)] block">
                              {pillar.primaryMetric}
                            </span>
                          </td>

                          {/* Baseline */}
                          <td className="py-4 font-mono text-xs text-[var(--ink-muted)]">
                            {pillar.kpis[0]?.baseline || 'N/A'}
                          </td>

                          {/* Trajectory */}
                          <td className="py-4">
                            {renderTrajectoryBadge(pillar.overallTrajectory, pillar.growthRatePercent)}
                          </td>

                          {/* What Impacted This KPI */}
                          <td className="py-4">
                            <div className="space-y-1">
                              {primaryGrowthDriver && (
                                <div className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                  <span>{primaryGrowthDriver.actionName}</span>
                                </div>
                              )}
                              <p className="text-[11px] text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                                {primaryGrowthDriver?.impactDescription || pillar.statusSummary}
                              </p>
                            </div>
                          </td>

                          {/* Lead Engine Alignment */}
                          <td className="py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink)]">
                              <CheckCircle2 className="w-3 h-3 text-blue-600" />
                              {pillar.leadEngineTie.activeLevers[0] || 'Grounded'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. DEEP-DIVE PERFORMANCE CARDS FOR ALL 5 PILLARS */}
          {(matrixDisplayMode === 'both' || matrixDisplayMode === 'cards') && (
            <div className="space-y-6">
              {pillarChannels.map((pillar, index) => {
                const Icon = getChannelIcon(pillar.id);

                return (
                  <div
                    key={pillar.id}
                    className="p-6 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] space-y-5"
                  >
                    {/* Pillar Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 border border-blue-500/20">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--canvas)] border border-[var(--border)] text-blue-600 uppercase">
                              Pillar {index + 1} of 5
                            </span>
                            <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                              Category: {pillar.category}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-black text-[var(--ink)] mt-0.5">
                            {pillar.title}
                          </h3>
                          <p className="text-xs text-[var(--ink-muted)]">
                            {pillar.channelSubtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-blue-500/10 text-blue-700 border border-blue-500/20">
                          <Target className="w-3.5 h-3.5 text-blue-600" />
                          <span>Tackle: <strong className="text-[var(--ink)]">{pillar.primaryMetric}</strong></span>
                        </span>
                        {renderTrajectoryBadge(pillar.overallTrajectory, pillar.growthRatePercent)}
                      </div>
                    </div>

                    {/* KPI Metrics Grid with Primary Tackle Toggles */}
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)] block">
                            Key Performance Indicators (KPIs)
                          </span>
                          <span className="text-[10px] text-[var(--ink-muted)] hidden sm:inline">
                            • Click card or button to select primary target to tackle
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-500/10 px-2.5 py-0.5 rounded-lg border border-blue-500/20 self-start sm:self-auto flex items-center gap-1">
                          <Crosshair className="w-3 h-3" />
                          <span>Active Target: {pillar.primaryMetric} ({pillar.primaryValue})</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {pillar.kpis.map((kpi) => {
                          const isPrimaryTackle = (pillar as any).activePrimaryKpiId === kpi.id;
                          return (
                            <div
                              key={kpi.id}
                              onClick={() => handleTogglePrimaryKpi(pillar.id, kpi.id)}
                              className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                                isPrimaryTackle
                                  ? 'bg-blue-500/10 border-blue-500 shadow-md ring-2 ring-blue-500/30'
                                  : 'bg-[var(--canvas)] border-[var(--border)] hover:border-blue-300 hover:bg-[var(--surface)]'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span className={`text-[10px] font-bold uppercase tracking-wider block truncate ${
                                    isPrimaryTackle ? 'text-blue-700 font-black' : 'text-[var(--ink-muted)]'
                                  }`}>
                                    {kpi.name}
                                  </span>
                                  {isPrimaryTackle && (
                                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-black bg-blue-600 text-white shadow-xs shrink-0">
                                      <Target className="w-2.5 h-2.5" />
                                      Primary
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-baseline gap-1.5 mt-1">
                                  <span className="text-lg font-black font-mono text-[var(--ink)]">
                                    {kpi.value}
                                  </span>
                                  <span className="text-[10px] font-mono text-[var(--ink-muted)] line-through">
                                    {kpi.baseline}
                                  </span>
                                </div>
                              </div>

                              <div className="mt-2 pt-2 border-t border-[var(--border)]">
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`text-[10px] font-mono font-bold flex items-center gap-0.5 ${
                                      kpi.deltaPercent >= 0 ? 'text-emerald-700' : 'text-amber-700'
                                    }`}
                                  >
                                    {kpi.deltaPercent >= 0 ? (
                                      <ArrowUpRight className="w-3 h-3" />
                                    ) : (
                                      <ArrowDownRight className="w-3 h-3" />
                                    )}
                                    {kpi.deltaPercent >= 0 ? `+${kpi.deltaPercent}%` : `${kpi.deltaPercent}%`}
                                  </span>
                                  <span className="text-[9px] text-[var(--ink-muted)] text-right truncate max-w-[110px]" title={kpi.description}>
                                    {kpi.description}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleTogglePrimaryKpi(pillar.id, kpi.id);
                                  }}
                                  className={`w-full mt-2.5 py-1 px-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 transition-all ${
                                    isPrimaryTackle
                                      ? 'bg-blue-600 text-white shadow-xs'
                                      : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)] hover:text-blue-600 hover:border-blue-400'
                                  }`}
                                >
                                  {isPrimaryTackle ? (
                                    <>
                                      <Check className="w-3 h-3" />
                                      <span>Primary Target to Tackle</span>
                                    </>
                                  ) : (
                                    <>
                                      <Target className="w-3 h-3" />
                                      <span>Set as Target to Tackle</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Middle Section: Trajectory History Chart + Lead Engine Alignment */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      {/* Left: Trajectory History Visualizer */}
                      <div className="lg:col-span-7 p-4 bg-[var(--canvas)] rounded-xl border border-[var(--border)]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                            <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                            Monthly KPI Trajectory vs Benchmark
                          </span>
                          <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                            Net Trend: +{pillar.growthRatePercent}%
                          </span>
                        </div>
                        <div className="h-40 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={pillar.trajectoryHistory}>
                              <defs>
                                <linearGradient id={`grad_${pillar.id}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                              <XAxis dataKey="period" tick={{ fontSize: 10 }} />
                              <YAxis tick={{ fontSize: 10 }} />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: 'var(--surface)',
                                  borderColor: 'var(--border)',
                                  borderRadius: '8px',
                                  fontSize: '11px',
                                }}
                              />
                              <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#2563eb"
                                strokeWidth={2.5}
                                fillOpacity={1}
                                fill={`url(#grad_${pillar.id})`}
                                name="Achieved Metric"
                              />
                              <Area
                                type="monotone"
                                dataKey="benchmark"
                                stroke="#94a3b8"
                                strokeWidth={1.5}
                                strokeDasharray="3 3"
                                fill="none"
                                name="Benchmark Target"
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Right: Lead Engine Plan Tie-back */}
                      <div className="lg:col-span-5 p-4 bg-[var(--canvas)] rounded-xl border border-[var(--border)] flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-blue-600">
                            <Target className="w-3.5 h-3.5" />
                            <span>Lead Engine Plan Tie-Back</span>
                          </div>
                          <h4 className="text-xs font-black text-[var(--ink)] leading-snug">
                            Target Audience: {pillar.leadEngineTie.targetSegmentName}
                          </h4>
                          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
                            Aligned with persona hook: <em>"{pillar.leadEngineTie.avatarHookAlignment}"</em>
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)] block">
                            Active Strategic Levers:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.leadEngineTie.activeLevers.map((lever, lIdx) => (
                              <span
                                key={lIdx}
                                className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)]"
                              >
                                {lever}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-2.5 rounded-lg bg-blue-500/5 border border-blue-500/20 text-[10px] text-blue-700">
                          <strong>Strategic Recommendation:</strong> {pillar.leadEngineTie.recommendation}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Section: What Impacted These KPIs (Growth Drivers & Bottlenecks) */}
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-[var(--ink-muted)] block mb-2">
                        What Impacted These KPIs (Actions & Decisions Taken)
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {/* Growth Drivers */}
                        <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                          <span className="text-[10px] font-bold text-emerald-700 uppercase flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Positive Growth Drivers (Actions & Levers)
                          </span>
                          <div className="space-y-2">
                            {pillar.impactDrivers.growthDrivers.map((driver, dIdx) => (
                              <div key={dIdx} className="text-xs">
                                <div className="flex items-center gap-1.5 font-bold text-[var(--ink)]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  <span>{driver.actionName}</span>
                                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[var(--surface)] border border-[var(--border)] text-emerald-700">
                                    {driver.leverType}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[var(--ink-muted)] pl-3 mt-0.5 leading-relaxed">
                                  {driver.impactDescription}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottlenecks & Optimization Levers */}
                        <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2">
                          <span className="text-[10px] font-bold text-amber-700 uppercase flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            Identified Bottlenecks & Capacity Limits
                          </span>
                          <div className="space-y-2">
                            {pillar.impactDrivers.bottlenecks.map((bottleneck, bIdx) => (
                              <div key={bIdx} className="text-xs">
                                <div className="flex items-center gap-1.5 font-bold text-[var(--ink)]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                  <span>{bottleneck.actionName}</span>
                                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[var(--surface)] border border-[var(--border)] text-amber-700">
                                    {bottleneck.leverType}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[var(--ink-muted)] pl-3 mt-0.5 leading-relaxed">
                                  {bottleneck.impactDescription}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* MODE 2: ATTRIBUTION SPLIT (CROSS-SEGMENT ATTRIBUTION) */}
      {/* ========================================================= */}
      {activeMode === 'attribution' && (
        <div className="space-y-6">
          <div className="p-5 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-black text-[var(--ink)] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  Cross-Segment Attribution & Unit Economics Split
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Compare actual acquisition velocity, customer acquisition costs, and estimated TAM capture across all target audiences.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-600 border border-blue-500/20 self-start sm:self-auto">
                All Target Audiences
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-[var(--border)] text-[var(--ink-muted)] font-mono uppercase text-[10px]">
                    <th className="pb-3 font-bold">Target Segment</th>
                    <th className="pb-3 font-bold">Estimated TAM</th>
                    <th className="pb-3 font-bold">Monthly Leads</th>
                    <th className="pb-3 font-bold">Scheduled Consults</th>
                    <th className="pb-3 font-bold">Ad CPA</th>
                    <th className="pb-3 font-bold">Blended CAC</th>
                    <th className="pb-3 font-bold">Monthly Revenue</th>
                    <th className="pb-3 font-bold">Sales Cycle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-medium text-[var(--ink)]">
                  {TARGET_SEGMENTS_DATA.map((seg) => {
                    const isSelected = selectedSegmentId === seg.id;
                    return (
                      <tr
                        key={seg.id}
                        onClick={() => handleSelectSegment(seg.id)}
                        className={`hover:bg-[var(--canvas)] cursor-pointer transition-colors ${
                          isSelected ? 'bg-blue-500/5' : ''
                        }`}
                      >
                        <td className="py-3.5 font-bold flex items-center gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${
                              isSelected ? 'bg-blue-600 ring-2 ring-blue-400' : 'bg-slate-400'
                            }`}
                          ></span>
                          <span className={isSelected ? 'text-blue-600 font-black' : ''}>
                            {seg.name}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono">${(seg.tam / 1000000).toFixed(0)}M</td>
                        <td className="py-3.5 font-mono">{seg.baseline.monthlyLeads}</td>
                        <td className="py-3.5 font-mono">{seg.baseline.scheduledConsultations}</td>
                        <td className="py-3.5 font-mono">${seg.baseline.adCpa}</td>
                        <td className="py-3.5 font-mono font-bold text-blue-600">${seg.baseline.cac.toFixed(0)}</td>
                        <td className="py-3.5 font-mono font-bold text-emerald-700">
                          ${seg.baseline.estimatedRevenue.toLocaleString()}
                        </td>
                        <td className="py-3.5 font-mono">{seg.icp.salesCycleDays} days</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Segment Comparison Visual Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
              <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider mb-3">
                Monthly Revenue Contribution Split ($)
              </h4>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={TARGET_SEGMENTS_DATA.map((s) => ({
                      name: s.name.split(' ')[0],
                      Revenue: s.baseline.estimatedRevenue,
                      Spend: s.baseline.adSpend,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Projected Revenue ($)" />
                    <Bar dataKey="Spend" fill="#64748b" radius={[4, 4, 0, 0]} name="Ad Spend Budget ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-5 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
              <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider mb-3">
                CAC vs Average Deal Size (Unit Economics Payback)
              </h4>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={TARGET_SEGMENTS_DATA.map((s) => ({
                      name: s.name.split(' ')[0],
                      CAC: s.baseline.cac,
                      DealSize: s.icp.avgDealSize,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="CAC" fill="#ef4444" radius={[4, 4, 0, 0]} name="Acquisition Cost (CAC $)" />
                    <Bar dataKey="DealSize" fill="#2563eb" radius={[4, 4, 0, 0]} name="Avg Deal Size ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODE 3: SAVED SCENARIOS & STRATEGY BENCHMARK HISTORY */}
      {/* ========================================================= */}
      {activeMode === 'scenarios' && (
        <div className="space-y-4">
          <div className="p-5 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-black text-[var(--ink)] flex items-center gap-2">
                  <History className="w-4 h-4 text-blue-600" />
                  Saved Strategy Scenarios & Performance History
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Review previously recorded strategic scenarios, inspect projected vs baseline KPI trajectories, and audit strategy confidence scores.
                </p>
              </div>

              <button
                onClick={() => setShowSaveModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all self-start sm:self-auto"
              >
                <BookmarkPlus className="w-4 h-4" />
                <span>Save New Scenario</span>
              </button>
            </div>

            {savedScenarios.length === 0 ? (
              <div className="p-8 text-center text-xs text-[var(--ink-muted)]">
                No saved scenarios recorded yet. Click "Save Scenario" above to capture a snapshot of your current 5-Pillar matrix.
              </div>
            ) : (
              <div className="space-y-3">
                {savedScenarios.map((scen, idx) => (
                  <div
                    key={scen.scenario_id || idx}
                    className="p-4 rounded-xl bg-[var(--canvas)] border border-[var(--border)] hover:border-blue-500 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-black text-[var(--ink)]">{scen.scenario_name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-blue-600 font-bold">
                          {scen.target_segment}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {scen.confidence_level}
                        </span>
                        {scen.timestamp && (
                          <span className="text-[10px] text-[var(--ink-muted)]">
                            {new Date(scen.timestamp).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)] font-mono pt-1">
                        <span>
                          Monthly Leads: <strong className="text-[var(--ink)]">{scen.projected_metrics.monthly_leads}</strong>{' '}
                          <span className="text-emerald-700 font-bold">({scen.delta_highlights.lead_growth})</span>
                        </span>
                        <span>
                          Consultations: <strong className="text-[var(--ink)]">{scen.projected_metrics.scheduled_consultations}</strong>
                        </span>
                        <span>
                          Projected Rev:{' '}
                          <strong className="text-emerald-700 font-bold">
                            ${scen.projected_metrics.estimated_revenue.toLocaleString()}
                          </strong>{' '}
                          ({scen.delta_highlights.revenue_growth})
                        </span>
                        <span>
                          CAC: <strong className="text-[var(--ink)]">${scen.projected_metrics.cac.toFixed(0)}</strong>{' '}
                          <span className="text-emerald-700 font-bold">({scen.delta_highlights.cac_efficiency})</span>
                        </span>
                      </div>

                      {scen.ai_executive_summary && (
                        <p className="text-[11px] text-[var(--ink-muted)] pt-1 max-w-2xl leading-relaxed">
                          {scen.ai_executive_summary.overview}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                      <button
                        onClick={() => {
                          if (scen.target_segment_id) {
                            handleSelectSegment(scen.target_segment_id);
                          }
                          setActiveMode('matrix');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold transition-all shadow-xs"
                      >
                        Inspect in 5-Pillar Matrix
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
