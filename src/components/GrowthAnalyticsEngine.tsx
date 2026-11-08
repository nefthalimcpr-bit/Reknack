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
  Check,
  Wrench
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
  getPillarChannelsData,
  normalizeSegmentId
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
  activeTargetSegment?: string;
  onSelectTargetSegment?: (segmentId: string) => void;
  onNavigateTab?: (tabName: string) => void;
  prioritizedKpis?: Record<string, { kpiName: string; kpiValue: string; channelName: string; deltaPercent?: number }>;
  onPrioritizeKpi?: (channelId: string, kpiId: string, kpiName: string, kpiValue: string, channelName: string) => void;
  onPrioritizeOpportunity?: (actionName: string, leverType: string, channelName: string) => void;
  targetChannelId?: string | null;
}

export const GrowthAnalyticsEngine: React.FC<GrowthAnalyticsEngineProps> = ({
  businessActions = [],
  selectedActions = [],
  selectedTools = [],
  gameState,
  activeTargetSegment,
  onSelectTargetSegment,
  onNavigateTab,
  prioritizedKpis = {},
  onPrioritizeKpi,
  onPrioritizeOpportunity,
  targetChannelId
}) => {
  // Navigation & Segment selection
  const [activeMode, setActiveMode] = useState<EngineMode>('matrix');
  const [matrixDisplayMode, setMatrixDisplayMode] = useState<MatrixDisplayMode>('both');
  
  // Read initial segment from props, localStorage or fallback to default
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>(() => {
    if (activeTargetSegment) {
      return normalizeSegmentId(activeTargetSegment);
    }
    try {
      const saved = localStorage.getItem('lead_engine_target_segment');
      if (saved) {
        return normalizeSegmentId(saved);
      }
    } catch {
      // ignore
    }
    return 'millennials';
  });

  // Keep synced with parent active target segment from Lead Engine / Target Market
  useEffect(() => {
    if (activeTargetSegment) {
      const norm = normalizeSegmentId(activeTargetSegment);
      setSelectedSegmentId(norm);
    }
  }, [activeTargetSegment]);

  // Focus and scroll to target channel card when requested from other tabs
  useEffect(() => {
    if (targetChannelId) {
      if (matrixDisplayMode === 'table') {
        setMatrixDisplayMode('both');
      }
      setTimeout(() => {
        const el = document.getElementById(`channel-card-${targetChannelId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
          setTimeout(() => {
            el.classList.remove('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
          }, 2000);
        }
      }, 150);
    }
  }, [targetChannelId]);

  const handleSelectSegment = (id: string) => {
    const norm = normalizeSegmentId(id);
    setSelectedSegmentId(norm);
    try {
      localStorage.setItem('lead_engine_target_segment', norm);
    } catch {
      // ignore
    }
    onSelectTargetSegment?.(norm);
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

    const targetPillar = basePillarChannels.find(p => p.id === channelId);
    const targetKpi = targetPillar?.kpis.find(k => k.id === kpiId);
    if (targetPillar && targetKpi) {
      onPrioritizeKpi?.(channelId, kpiId, targetKpi.name, targetKpi.value, targetPillar.title);
    }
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

  // Navigate & scroll directly to corresponding channel card
  const handlePillarClick = (pillarId: string) => {
    if (matrixDisplayMode === 'table') {
      setMatrixDisplayMode('both');
    }
    setTimeout(() => {
      const el = document.getElementById(`channel-card-${pillarId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-[#429E69]', 'border-[#429E69]');
        }, 1800);
      }
    }, 60);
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
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
            <ArrowUpRight className="w-3.5 h-3.5" />
            +{rate}% Steady Growth
          </span>
        );
      case 'stable':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#E1E7E4] text-[#183A27] border border-[#183A27]/20">
            <TrendingUp className="w-3.5 h-3.5" />
            +{rate}% Stable
          </span>
        );
      case 'declining':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]">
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
            <h1 className="text-xl lg:text-2xl font-black tracking-tight text-[var(--ink)] font-poppins">
              Analytics
            </h1>
            <p className="text-xs text-[var(--ink-muted)] mt-1 max-w-3xl">
              Consolidated Five-Pillar performance matrix for marketing and sales channels. Track primary KPIs, trajectory direction, and positive growth drivers & bottlenecks in direct concordance with your selected Target Market.
            </p>
          </div>

          {/* Engine Mode Switcher */}
          <div className="flex items-center bg-[var(--canvas)] p-1 rounded-xl border border-[var(--border)] self-start lg:self-auto shadow-sm">
            <button
              onClick={() => setActiveMode('matrix')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'matrix'
                  ? 'bg-[var(--ink)] text-white shadow-sm'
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
                  ? 'bg-[var(--ink)] text-white shadow-sm'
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
                  ? 'bg-[var(--ink)] text-white shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <History className="w-4 h-4" />
              Saved Scenarios ({savedScenarios.length})
            </button>
          </div>
        </div>

        {/* Target Segment Connection Bar */}
        <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
              <Target className="w-4 h-4 text-[var(--accent)]" />
              <span>Target Segment (Solo Focus):</span>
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
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm'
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
              onClick={() => onNavigateTab?.('Target Market')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--canvas)] hover:bg-[var(--accent-soft)] text-[var(--ink)] text-xs font-bold border border-[var(--border)] transition-all"
              title="Open Target Market Insights"
            >
              <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Target Market Insights</span>
              <ExternalLink className="w-3 h-3 text-[var(--ink-muted)]" />
            </button>
            {activeMode === 'matrix' && (
              <button
                onClick={() => setShowSaveModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] hover:opacity-90 text-white text-xs font-bold shadow-sm transition-all"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>Save Scenario</span>
              </button>
            )}
          </div>
        </div>

        {/* Selected Segment Context Banner with Horizontal Buyer Personas */}
        <div className="mt-3.5 p-4 rounded-xl bg-[var(--canvas)] border border-[var(--border)] space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[var(--ink)] text-sm font-poppins">{activeSegment.name}</span>
              <span className="text-[var(--ink-muted)]">• {activeSegment.tagline}</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] text-[var(--ink-muted)]">
              <span>TAM: <strong className="text-[var(--ink)]">${(activeSegment.tam / 1000000).toFixed(0)}M</strong></span>
              <span>Avg Deal: <strong className="text-[var(--ink)]">${activeSegment.icp.avgDealSize.toLocaleString()}</strong></span>
              <span>Sales Cycle: <strong className="text-[var(--ink)]">{activeSegment.icp.salesCycleDays} Days</strong></span>
            </div>
          </div>

          {/* HORIZONTAL SEGMENTATION BUYER PERSONAS */}
          {activeSegment.subMarkets && activeSegment.subMarkets.length > 0 && (
            <div className="pt-3 border-t border-[var(--border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Segmentation (Buyer Personas)
                </span>
                <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                  {activeSegment.subMarkets.length} Horizontal Personas
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {activeSegment.subMarkets.map(sub => (
                  <div
                    key={sub.id}
                    className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-between gap-3 shadow-2xs hover:border-[var(--accent)] transition-all"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"></span>
                        <span className="text-xs font-bold text-[var(--ink)] truncate font-poppins">{sub.name}</span>
                      </div>
                      <span className="text-[10px] text-[var(--ink-muted)] block truncate mt-0.5">
                        {sub.description || 'Key economic buyer persona for acquisition'}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[var(--accent-soft)] text-[var(--ink)] block">
                        ${sub.expectedAov.toLocaleString()} AOV
                      </span>
                      <span className="text-[10px] font-bold text-[var(--ink-muted)] block mt-0.5">
                        {sub.priorityLevel} Priority
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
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
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink)] focus:outline-hidden focus:border-[#429E69]"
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
                className="px-4 py-2 text-xs font-bold rounded-xl bg-[var(--accent)] hover:bg-[#2D6A4F] text-white shadow-xs"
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
              <span className="text-xs text-[var(--ink-muted)] hidden md:inline">
                • 5 Core Funnel Pillars with KPIs, Trajectories & Action Impact Drivers
              </span>
            </div>

            <div className="flex items-center gap-1 bg-[var(--canvas)] p-1 rounded-xl border border-[var(--border)] self-start sm:self-auto">
              <button
                onClick={() => setMatrixDisplayMode('both')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  matrixDisplayMode === 'both'
                    ? 'bg-[var(--accent)] text-white shadow-xs'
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
                    ? 'bg-[var(--accent)] text-white shadow-xs'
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
                    ? 'bg-[var(--accent)] text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Cards Only
              </button>
            </div>
          </div>

          {/* Active Objectives: Primary KPIs to Tackle (Fed into Upcoming Milestone Goals) */}
          <div className="p-4 bg-[var(--surface)] rounded-2xl border-2 border-[#429E69]/30 shadow-[0_4px_0_var(--border)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-[var(--accent)] text-white flex items-center gap-1">
                    <Crosshair className="w-3 h-3" />
                    Focus Target Objectives
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-[var(--ink)]">
                    Primary KPIs Selected to Tackle (Milestone Objectives)
                  </h3>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Toggle any KPI in the cards below to adjust the primary objective to tackle for each channel.
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-[#183A27] bg-[#E0F4ED] px-2.5 py-1 rounded-xl border border-[#429E69]/30 self-start md:self-auto flex items-center gap-1">
                <Target className="w-3 h-3 text-[var(--accent)]" />
                5 Channel Targets Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {pillarChannels.map((p, pIdx) => (
                <div key={p.id} className="p-2.5 rounded-xl bg-[var(--canvas)] border border-[#429E69]/20 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono uppercase text-[var(--ink-muted)] block truncate">
                      Pillar {pIdx + 1}: {p.title}
                    </span>
                    <span className="text-xs font-black text-[var(--ink)] block truncate mt-0.5">
                      {p.primaryMetric}
                    </span>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-[var(--border)] flex items-center justify-between">
                    <span className="text-sm font-mono font-black text-[#183A27]">
                      {p.primaryValue}
                    </span>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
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
                    <TableIcon className="w-4 h-4 text-[var(--accent)]" />
                    Five-Pillar Marketing & Sales Trajectory Matrix
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Side-by-side performance summary comparing current KPIs, trajectory direction, and primary impact factors.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 self-start sm:self-auto">
                  Target: {activeSegment.name}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b-2 border-[var(--border)] text-[var(--ink-muted)] font-mono uppercase text-xs">
                      <th className="pb-3 font-bold">Marketing & Sales Pillar</th>
                      <th className="pb-3 font-bold">Primary KPI</th>
                      <th className="pb-3 font-bold">Baseline & Trajectory</th>
                      <th className="pb-3 font-bold min-w-[240px]">What Impacted This KPI (Growth Levers)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] font-medium text-[var(--ink)]">
                    {pillarChannels.map((pillar, idx) => {
                      const Icon = getChannelIcon(pillar.id);
                      const primaryGrowthDriver = pillar.impactDrivers.growthDrivers[0];
                      return (
                        <tr
                          key={pillar.id}
                          onClick={() => handlePillarClick(pillar.id)}
                          className="hover:bg-[#E0F4ED]/50 transition-colors cursor-pointer group"
                          title={`Click to open Channel ${idx + 1}: ${pillar.title} card`}
                        >
                          {/* Pillar Name with Subtitle Explanation as Hover Text */}
                          <td className="py-4 font-bold">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-xl bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 shrink-0 group-hover:bg-[#183A27] group-hover:text-white transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="group/pillar relative" title={pillar.channelSubtitle}>
                                <span className="text-xs font-mono text-[var(--ink-muted)] block uppercase">
                                  Channel {idx + 1}
                                </span>
                                <span className="text-xs font-black text-[var(--ink)] block group-hover:text-[#183A27] transition-colors underline decoration-dotted decoration-[#429E69]/50 underline-offset-2">
                                  {pillar.title}
                                </span>
                                {/* Rich Hover Tooltip for Subtitle/Explanation */}
                                <div className="absolute left-0 bottom-full mb-1.5 hidden group-hover/pillar:block z-30 w-72 p-2.5 rounded-xl bg-[#183A27] text-white text-xs font-normal shadow-xl border border-[#429E69]/40 pointer-events-none">
                                  <div className="font-bold text-[#A3E3C8] text-xs mb-0.5">Channel Scope:</div>
                                  <p className="leading-relaxed">{pillar.channelSubtitle}</p>
                                  <div className="text-[11px] text-white/70 mt-1 font-mono">Click row to jump to channel card ↓</div>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Primary KPI (Prioritized Tag Removed) */}
                          <td className="py-4">
                            <span className="font-mono font-black text-sm text-[var(--ink)] block">
                              {pillar.primaryValue}
                            </span>
                            <span className="text-xs text-[var(--ink-muted)] block">
                              {pillar.primaryMetric}
                            </span>
                          </td>

                          {/* Merged Baseline & KPI Trajectory (Percentage only, no High/Steady/No Growth text) */}
                          <td className="py-4">
                            <div className="flex flex-col gap-1 items-start">
                              <span className="font-mono font-bold text-xs text-[var(--ink)]">
                                {pillar.kpis[0]?.baseline || 'N/A'}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                                {pillar.growthRatePercent >= 0 ? (
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#429E69]" />
                                ) : (
                                  <ArrowDownRight className="w-3.5 h-3.5 text-[#2D6A4F]" />
                                )}
                                {pillar.growthRatePercent >= 0 ? `+${pillar.growthRatePercent}%` : `${pillar.growthRatePercent}%`}
                              </span>
                            </div>
                          </td>

                          {/* What Impacted This KPI (Growth Levers) */}
                          <td className="py-4">
                            <div className="space-y-1">
                              {primaryGrowthDriver && (
                                <div className="text-xs font-bold text-[#183A27] flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"></span>
                                  <span>{primaryGrowthDriver.actionName}</span>
                                </div>
                              )}
                              <p className="text-xs text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                                {primaryGrowthDriver?.impactDescription || pillar.statusSummary}
                              </p>
                            </div>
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
              {pillarChannels.map((pillar) => {
                const Icon = getChannelIcon(pillar.id);

                return (
                  <div
                    key={pillar.id}
                    id={`channel-card-${pillar.id}`}
                    className="p-6 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] space-y-5 transition-all duration-300"
                  >
                    {/* Pillar Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--ink-muted)] uppercase">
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
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                          <Crosshair className="w-3.5 h-3.5 text-[var(--accent)]" />
                          <span>Prioritized: <strong className="text-[var(--ink)]">{pillar.primaryMetric}</strong></span>
                        </span>
                        {renderTrajectoryBadge(pillar.overallTrajectory, pillar.growthRatePercent)}
                      </div>
                    </div>

                    {/* KPI Metrics Grid with Prioritize Toggles */}
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-mono font-bold uppercase text-[var(--ink-muted)] block">
                            Key Performance Indicators (KPIs)
                          </span>
                          <span className="text-xs text-[var(--ink-muted)] hidden sm:inline">
                            • Click card or button to prioritize channel focus
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#183A27] bg-[#E0F4ED] px-2.5 py-0.5 rounded-lg border border-[#429E69]/30 self-start sm:self-auto flex items-center gap-1">
                          <Crosshair className="w-3 h-3" />
                          <span>Prioritized: {pillar.primaryMetric} ({pillar.primaryValue})</span>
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
                                  ? 'bg-[#E0F4ED] border-[#429E69] shadow-xs ring-2 ring-[#429E69]/30'
                                  : 'bg-[var(--canvas)] border-[var(--border)] hover:border-[#429E69]/40 hover:bg-[var(--surface)]'
                              }`}
                            >
                              <div className="group relative">
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span className={`text-xs font-bold uppercase tracking-wider block truncate ${
                                    isPrimaryTackle ? 'text-[#183A27] font-black' : 'text-[var(--ink-muted)]'
                                  }`}>
                                    {kpi.name}
                                  </span>
                                  {isPrimaryTackle && (
                                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-black bg-[var(--accent)] text-white shadow-xs shrink-0">
                                      <Target className="w-2.5 h-2.5" />
                                      Prioritized
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-baseline gap-1.5 mt-1 cursor-help">
                                  <span className="text-lg font-black font-mono text-[var(--ink)]">
                                    {kpi.value}
                                  </span>
                                  {/* Tooltip on hover showing baseline benchmark and explanation without cluttering card surface */}
                                  <div className="hidden group-hover:block absolute z-20 left-0 top-full mt-1 w-52 p-2.5 rounded-xl bg-slate-900 text-white text-[10px] shadow-2xl border border-slate-700 pointer-events-none animate-in fade-in duration-150">
                                    <div className="font-mono text-slate-300">
                                      Benchmark Baseline: <span className="line-through text-slate-400 font-bold">{kpi.baseline}</span>
                                    </div>
                                    <div className="mt-1 text-slate-300 text-[9px] leading-tight">
                                      {kpi.description}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="mt-2 pt-2 border-t border-[var(--border)]">
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`text-xs font-mono font-bold flex items-center gap-0.5 ${
                                      kpi.deltaPercent >= 0 ? 'text-[#183A27]' : 'text-[#2D6A4F]'
                                    }`}
                                  >
                                    {kpi.deltaPercent >= 0 ? (
                                      <ArrowUpRight className="w-3 h-3" />
                                    ) : (
                                      <ArrowDownRight className="w-3 h-3" />
                                    )}
                                    {kpi.deltaPercent >= 0 ? `+${kpi.deltaPercent}%` : `${kpi.deltaPercent}%`}
                                  </span>
                                  <span className="text-xs text-[var(--ink-muted)] text-right truncate max-w-[110px]" title={kpi.description}>
                                    {kpi.description}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleTogglePrimaryKpi(pillar.id, kpi.id);
                                  }}
                                  className={`w-full mt-2.5 py-1 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                                    isPrimaryTackle
                                      ? 'bg-[var(--accent)] text-white shadow-xs'
                                      : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)] hover:text-[#183A27] hover:border-[#429E69]'
                                  }`}
                                >
                                  {isPrimaryTackle ? (
                                    <>
                                      <Check className="w-3 h-3" />
                                      <span>Prioritized</span>
                                    </>
                                  ) : (
                                    <>
                                      <Target className="w-3 h-3" />
                                      <span>Prioritize</span>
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
                            <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
                            Monthly KPI Trajectory vs Benchmark
                          </span>
                          <span className="text-xs font-mono text-[var(--ink-muted)]">
                            Net Trend: +{pillar.growthRatePercent}%
                          </span>
                        </div>
                        <div className="h-40 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={pillar.trajectoryHistory}>
                              <defs>
                                <linearGradient id={`grad_${pillar.id}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#429E69" stopOpacity={0.25} />
                                  <stop offset="95%" stopColor="#429E69" stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                              <XAxis dataKey="period" tick={{ fontSize: 12 }} />
                              <YAxis tick={{ fontSize: 12 }} />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: 'var(--surface)',
                                  borderColor: 'var(--border)',
                                  borderRadius: '8px',
                                  fontSize: '12px',
                                }}
                              />
                              <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#429E69"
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
                          <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-[#183A27]">
                            <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
                            <span>Lead Engine Plan Tie-Back</span>
                          </div>
                          <h4 className="text-xs font-black text-[var(--ink)] leading-snug">
                            Target Audience: {pillar.leadEngineTie.targetSegmentName}
                          </h4>
                          <p className="text-xs text-[var(--ink-muted)] mt-1">
                            Aligned with persona hook: <em>"{pillar.leadEngineTie.avatarHookAlignment}"</em>
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-mono font-bold uppercase text-[var(--ink-muted)] block">
                            Active Strategic Levers:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.leadEngineTie.activeLevers.map((lever, lIdx) => (
                              <span
                                key={lIdx}
                                className="px-2 py-0.5 rounded-md text-xs font-bold bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)]"
                              >
                                {lever}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-2.5 rounded-lg bg-[#E0F4ED] border border-[#429E69]/30 text-xs text-[#183A27]">
                          <strong>Strategic Recommendation:</strong> {pillar.leadEngineTie.recommendation}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Section: What Impacted These KPIs (Growth Drivers & Bottlenecks) */}
                    <div>
                      <span className="text-xs font-mono font-bold uppercase text-[var(--ink-muted)] block mb-2">
                        What Impacted These KPIs (Actions & Decisions Taken)
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {/* Growth Drivers */}
                        <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                          <span className="text-xs font-bold text-emerald-700 uppercase flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Growth Levers
                          </span>
                          <div className="space-y-2">
                            {pillar.impactDrivers.growthDrivers.map((driver, dIdx) => (
                              <div key={dIdx} className="text-xs">
                                <div className="flex items-center gap-1.5 font-bold text-[var(--ink)]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  <span>{driver.actionName}</span>
                                  <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-emerald-700">
                                    {driver.leverType}
                                  </span>
                                </div>
                                <p className="text-xs text-[var(--ink-muted)] pl-3 mt-0.5 leading-relaxed">
                                  {driver.impactDescription}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottlenecks & Optimization Levers */}
                        <div className="p-3.5 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#183A27] uppercase flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 text-[var(--accent)]" />
                              Identified Opportunities
                            </span>
                            <span className="text-xs font-mono text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30 font-bold">
                              Bottlenecks to Resolve
                            </span>
                          </div>
                          <div className="space-y-2.5">
                            {pillar.impactDrivers.bottlenecks.map((bottleneck, bIdx) => (
                              <div key={bIdx} className="text-xs p-2 rounded-lg bg-[var(--surface)] border border-[#429E69]/20">
                                <div className="flex items-center justify-between gap-1.5">
                                  <div className="flex items-center gap-1.5 font-bold text-[var(--ink)]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
                                    <span>{bottleneck.actionName}</span>
                                    <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[#183A27]">
                                      {bottleneck.leverType}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => onPrioritizeOpportunity?.(bottleneck.actionName, bottleneck.leverType, pillar.title)}
                                    className="px-2 py-0.5 rounded text-xs font-bold bg-[var(--accent)] hover:bg-[#2D6A4F] text-white transition-all flex items-center gap-1 shadow-2xs"
                                    title="Prioritize this opportunity to focus your strategy and month goals"
                                  >
                                    <Crosshair className="w-2.5 h-2.5" />
                                    Prioritize
                                  </button>
                                </div>
                                <p className="text-xs text-[var(--ink-muted)] pl-3 mt-1 leading-relaxed">
                                  {bottleneck.impactDescription}
                                </p>
                              </div>
                            ))}
                          </div>
                          
                          {/* Concordance Action Shortcuts */}
                          <div className="mt-3 pt-2.5 border-t border-[#429E69]/30 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-[#183A27] uppercase tracking-wider">Resolve Opportunity:</span>
                            <button
                              type="button"
                              onClick={() => onNavigateTab?.('Offers')}
                              className="px-2 py-1 rounded-md text-xs font-bold bg-[#E0F4ED] hover:bg-[#E0F4ED]/80 text-[#183A27] border border-[#429E69]/30 transition-all flex items-center gap-1"
                            >
                              <Briefcase className="w-3 h-3 text-[var(--accent)]" /> Adjust Value Prop & Offer
                            </button>
                            <button
                              type="button"
                              onClick={() => onNavigateTab?.('Tactics')}
                              className="px-2 py-1 rounded-md text-xs font-bold bg-[#E0F4ED] hover:bg-[#E0F4ED]/80 text-[#183A27] border border-[#429E69]/30 transition-all flex items-center gap-1"
                            >
                              <Wrench className="w-3 h-3 text-[var(--accent)]" /> Assign Staff & Tools in Tactics
                            </button>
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
                  <Layers className="w-4 h-4 text-[#183A27]" />
                  Cross-Segment Attribution & Unit Economics Split
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Compare actual acquisition velocity, customer acquisition costs, and estimated TAM capture across all target audiences.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 self-start sm:self-auto">
                All Target Audiences
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-[var(--border)] text-[var(--ink-muted)] font-mono uppercase text-xs">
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
                          isSelected ? 'bg-[#E0F4ED]/50' : ''
                        }`}
                      >
                        <td className="py-3.5 font-bold flex items-center gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${
                              isSelected ? 'bg-[#429E69] ring-2 ring-[#429E69]/40' : 'bg-[#E1E7E4]'
                            }`}
                          ></span>
                          <span className={isSelected ? 'text-[#183A27] font-black' : ''}>
                            {seg.name}
                          </span>
                        </td>
                        <td className="py-3.5 font-mono">${(seg.tam / 1000000).toFixed(0)}M</td>
                        <td className="py-3.5 font-mono">{seg.baseline.monthlyLeads}</td>
                        <td className="py-3.5 font-mono">{seg.baseline.scheduledConsultations}</td>
                        <td className="py-3.5 font-mono">${seg.baseline.adCpa}</td>
                        <td className="py-3.5 font-mono font-bold text-[#183A27]">${seg.baseline.cac.toFixed(0)}</td>
                        <td className="py-3.5 font-mono font-bold text-[#183A27]">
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
                  <History className="w-4 h-4 text-[#183A27]" />
                  Saved Strategy Scenarios & Performance History
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Review previously recorded strategic scenarios, inspect projected vs baseline KPI trajectories, and audit strategy confidence scores.
                </p>
              </div>

              <button
                onClick={() => setShowSaveModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] hover:bg-[#2D6A4F] text-white text-xs font-bold shadow-sm transition-all self-start sm:self-auto"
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
                    className="p-4 rounded-xl bg-[var(--canvas)] border border-[var(--border)] hover:border-[#429E69] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-black text-[var(--ink)]">{scen.scenario_name}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[#183A27] font-bold">
                          {scen.target_segment}
                        </span>
                        <span className="text-xs font-bold text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                          {scen.confidence_level}
                        </span>
                        {scen.timestamp && (
                          <span className="text-xs text-[var(--ink-muted)]">
                            {new Date(scen.timestamp).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)] font-mono pt-1">
                        <span>
                          Monthly Leads: <strong className="text-[var(--ink)]">{scen.projected_metrics.monthly_leads}</strong>{' '}
                          <span className="text-[#183A27] font-bold">({scen.delta_highlights.lead_growth})</span>
                        </span>
                        <span>
                          Consultations: <strong className="text-[var(--ink)]">{scen.projected_metrics.scheduled_consultations}</strong>
                        </span>
                        <span>
                          Projected Rev:{' '}
                          <strong className="text-[#183A27] font-bold">
                            ${scen.projected_metrics.estimated_revenue.toLocaleString()}
                          </strong>{' '}
                          ({scen.delta_highlights.revenue_growth})
                        </span>
                        <span>
                          CAC: <strong className="text-[var(--ink)]">${scen.projected_metrics.cac.toFixed(0)}</strong>{' '}
                          <span className="text-[#183A27] font-bold">({scen.delta_highlights.cac_efficiency})</span>
                        </span>
                      </div>

                      {scen.ai_executive_summary && (
                        <p className="text-xs text-[var(--ink-muted)] pt-1 max-w-2xl leading-relaxed">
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
                        className="px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-all shadow-xs"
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
