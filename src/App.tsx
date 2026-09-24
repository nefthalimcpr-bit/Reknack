import React, { useState, useMemo } from 'react';
import { Brain, CircleDollarSign, Clock, TrendingUp, Zap, Target, Lock, Unlock, Heart, AlertCircle, Briefcase, Users, UserPlus, Wrench, Activity } from 'lucide-react';
import { SimulationResults, GameState, CatalogItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { ACTIONS, TOOLS, SEGMENTS, TEAM_MEMBERS } from './data';
import { getFeedbackResolution } from './utils';
import { ComposedChart, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import cmoAvatarUrl from './assets/images/cmo_avatar.jpg';
import teammate1Url from './assets/images/teammate_1.jpg';
import teammate2Url from './assets/images/teammate_2.jpg';
import advertisingIconUrl from './assets/images/advertising_icon.jpg';
import { GrowthAnalyticsEngine } from './components/GrowthAnalyticsEngine';
import { OnePageMarketingFramework } from './components/OnePageMarketingFramework';
import { GrandSlamOfferCard } from './components/GrandSlamOfferCard';
import { MonthlyMetricSnapshot, ActionAuditLog } from './reviewTypes';
import { AnalyticsEngine } from './analyticsEngine';
import { ReviewDashboard } from './components/ReviewDashboard';
import { ActionAllocationDashboard } from './components/ActionAllocationDashboard';
import { 
  UNIFIED_ACTION_CATALOG, 
  INITIAL_ALL_EMPLOYEES, 
  SYSTEM_TOOLS, 
  DEFAULT_MANAGER_PROFILE, 
  CORE_ACTIVE_TEAM, 
  FREELANCER_TEAM 
} from './data/actionCatalog';
import { BusinessAction, Employee, ManagerProfile, SystemTool } from './types/zeroBasedTypes';

const TABS = ['Business', 'Analytics', 'Team', 'Offers', 'Target Market', 'Tactics', 'Tools', 'Review'];
const MAX_HOURS = 160;

function getSeasonalityInfo(month: number) {
  const m = ((month - 1) % 12) + 1; // 1-12
  if (m >= 1 && m <= 3) return { q: "Q1", label: "New Year, New Start" };
  if (m >= 4 && m <= 6) return { q: "Q2", label: "Steady Momentum & Pre-Summer" };
  if (m >= 7 && m <= 9) return { q: "Q3", label: "Summer Slowdown & Back-to-School" };
  return { q: "Q4", label: "Golden Quarter / Holiday Surge" };
}

interface MonthlyMetricsTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
    color?: string;
    payload: {
      name: string;
      revenue: number;
      conversionRate: number;
      [key: string]: any;
    };
  }>;
  label?: string | number;
}

function MonthlyMetricsTooltip({ active, payload, label }: MonthlyMetricsTooltipProps) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const rowData = (payload[0]?.payload || {}) as { name?: string; revenue?: number; conversionRate?: number };
  const monthName = label ?? rowData.name;
  const revenue = rowData.revenue ?? payload.find(p => p.dataKey === 'revenue')?.value ?? 0;
  const conversionRate = rowData.conversionRate ?? payload.find(p => p.dataKey === 'conversionRate')?.value ?? 0;

  return (
    <div className="bg-[var(--surface)] p-3.5 rounded-2xl border-2 border-[var(--border)] shadow-[0_12px_24px_rgba(24,58,39,0.15)] min-w-[210px] pointer-events-none z-50">
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[var(--border)]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] font-poppins">
          Monthly Data Point
        </span>
        <span className="font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--ink)]">
          {monthName}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#429E69] ring-2 ring-[#429E69]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Revenue</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#183A27]">
            ${Number(revenue).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-[#2563EB]/20 inline-block"></span>
            <span className="text-xs font-semibold text-[var(--ink)]">Conversion Rate</span>
          </div>
          <span className="font-mono text-xs font-extrabold text-[#2563EB]">
            {Number(conversionRate).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="mt-2.5 pt-2 border-t border-[var(--border)] flex items-center justify-between text-[9px] text-[var(--ink-muted)]">
        <span>Timeline Milestone</span>
        <span className="font-bold text-[var(--accent)]">● Verified</span>
      </div>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({ 
    budget: 15000, xp: 0, turn: 1, stress: 15, unlockedTools: [],
    insightLevels: { gen_z: 1, millennials: 1, gen_x: 1, boomers: 1, b2b: 1 },
    goals: { oneMonth: null, threeMonth: null },
    kpis: { revenue: 0, mqls: 0, satisfaction: 0 },
    victoryPoints: 0,
    toolTiers: {},
    toolDiscounts: [],
    hiredTeam: [],
    freelanceHours: 0,
    advancedActions: [],
    unallocatedStats: 0
  });
  const [activeTab, setActiveTab] = useState('Business');
  const [businessSubTab, setBusinessSubTab] = useState<'marketing_framework' | 'company_overview'>('marketing_framework');
  const [loading, setLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<SimulationResults | null>(null);

  const [trendData, setTrendData] = useState([
    { name: 'M-4', revenue: 4200, conversionRate: 1.8 },
    { name: 'M-3', revenue: 5100, conversionRate: 2.1 },
    { name: 'M-2', revenue: 7800, conversionRate: 3.2 },
    { name: 'M-1', revenue: 9500, conversionRate: 3.8 },
    { name: 'M0', revenue: 12000, conversionRate: 4.5 },
  ]);

  // Form States
  const [businessPrompt, setBusinessPrompt] = useState('A B2B SaaS platform designed to help remote teams collaborate on design projects seamlessly.');
  const [stats, setStats] = useState({ strategy: 2, technical: 1, creativity: 1, persuasion: 1 });
  const [catalog, setCatalog] = useState<CatalogItem[]>([
    { 
      id: '1', name: 'Pro Subscription', price: 49, description: 'All-in-one workspace with unlimited projects.', type: 'core', seasonality: 'Steady year-round', promoBudget: 0, isActive: true,
      targetAvatarId: 'millennials',
      tangibleOutcome: 'Cut client revision turnaround from 14 days down to 48 hours with automated collaborative sprints.',
      guaranteeType: 'guar_30day',
      bonuses: [
        { id: 'b1', name: 'Plug-and-Play Design Sprint Templates', perceivedValue: 297, active: true, desc: 'Ready-to-use Figma & Miro sprint blueprints' },
        { id: 'b2', name: '1-on-1 Workflow Audit Session', perceivedValue: 497, active: false, desc: 'Private 30-min strategy review with our lead operator' }
      ],
      scarcityUrgency: 'cohort_cap',
      demandCurve: [70, 75, 80, 85, 80, 75, 70, 75, 80, 90, 95, 85],
      improvements: [
        { id: 'q1', name: 'UI/UX Overhaul', cost: 1000, isUnlocked: false, desc: 'Increases base conversion rate.' },
        { id: 'q2', name: 'Faster Onboarding', cost: 500, isUnlocked: false, desc: 'Reduces early churn.' }
      ],
      promotions: [
        { id: 'p1', type: 'discount', name: '20% Off Annual', cost: 0, isActive: false, desc: 'Converts monthly users to annual.' }
      ]
    },
    { 
      id: '2', name: 'Enterprise Setup', price: 999, description: 'Done-for-you migration, SOC-2 compliance, and dedicated team training.', type: 'core', seasonality: 'High in Q1 & Q3', promoBudget: 0, isActive: false,
      targetAvatarId: 'b2b',
      tangibleOutcome: 'Fully migrated workspace with custom SOC-2 SSO in under 72 hours or 100% refunded.',
      guaranteeType: 'guar_performance',
      bonuses: [
        { id: 'b3', name: 'Custom Security & SSO Integration Suite', perceivedValue: 997, active: true, desc: 'Turnkey Okta/Google Workspace enterprise configuration' },
        { id: 'b4', name: 'Executive Team Workshop & Certification', perceivedValue: 1200, active: true, desc: 'Live hands-on training for department leads' }
      ],
      scarcityUrgency: 'limited_onboarding',
      demandCurve: [95, 90, 80, 60, 50, 60, 85, 95, 100, 70, 60, 80],
      improvements: [],
      promotions: [
        { id: 'p2', type: 'event', name: 'Free Live Demo', cost: 200, isActive: false, desc: 'Boosts B2B leads.' }
      ]
    },
    { 
      id: '3', name: 'Priority Support', price: 19, description: '24/7 dedicated Slack connect and instant response SLA.', type: 'addon', seasonality: 'Steady year-round', promoBudget: 0, isActive: false,
      targetAvatarId: 'boomers',
      tangibleOutcome: 'Guaranteed under 15-minute response time from senior engineers 24/7.',
      guaranteeType: 'guar_keep_bonuses',
      bonuses: [
        { id: 'b5', name: 'Dedicated VIP Direct Phone Hotline', perceivedValue: 197, active: true, desc: 'Direct line to senior support engineer' }
      ],
      scarcityUrgency: 'none',
      demandCurve: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
      improvements: [],
      promotions: []
    }
  ]);
  
  const [newOffer, setNewOffer] = useState<Partial<CatalogItem>>({
    name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0, demandCurve: [50,50,50,50,50,50,50,50,50,50,50,50], improvements: [], promotions: []
  });
  
  // Selection States
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [wellnessLevel, setWellnessLevel] = useState<number>(0);

  // Month-by-Month Analytics & Review Engine State
  const [reviewSnapshots, setReviewSnapshots] = useState<MonthlyMetricSnapshot[]>([
    {
      month: 1,
      grossRevenue: 2400,
      revenueBreakdown: {
        baselineOrganic: 1700,
        marketingCampaigns: 500,
        upsellCrossSell: 200,
        oneTimeInjections: 0
      },
      startingBudget: 5000,
      budgetAddedByCompany: 1000,
      budgetGeneratedByRevenue: 1500,
      endingBudget: 5000,
      budgetAllocationRatio: {
        MARKETING: 0.45,
        OPERATIONS: 0.25,
        HR: 0.2,
        FINANCE: 0.05,
        STRATEGY: 0.05
      },
      teamBurnout: 35,
      cac: 42,
      csat: 88
    }
  ]);

  const [reviewActionLogs, setReviewActionLogs] = useState<ActionAuditLog[]>([
    {
      month: 1,
      actionId: 'act_short_form',
      category: 'MARKETING',
      label: 'Organic Short-Form Hooks',
      cost: 0,
      intendedGoal: 'Generate top-of-funnel organic audience with zero direct ad spend.',
      actualImpactSummary: 'Created initial reach spikes; established subscriber baseline.',
      tradeOffObserved: 'Required 5 team hours/mo; slow conversion incubation timeline.'
    },
    {
      month: 1,
      actionId: 'act_email_broadcast',
      category: 'MARKETING',
      label: 'Simple Email Broadcast',
      cost: 0,
      intendedGoal: 'Engage existing audience and test offer hooks.',
      actualImpactSummary: 'Consistent 24% open rate and predictable early sales conversions.',
      tradeOffObserved: 'Limited audience scale without concurrent top-of-funnel acquisition.'
    }
  ]);

  // Focus-Based Action Engine State (Unified with Classic Actions, System Tools & Freelancers)
  const [businessActions, setBusinessActions] = useState<BusinessAction[]>(UNIFIED_ACTION_CATALOG);
  const [actionEmployees, setActionEmployees] = useState<Employee[]>(INITIAL_ALL_EMPLOYEES);
  const [systemTools, setSystemTools] = useState<SystemTool[]>(SYSTEM_TOOLS);
  const [permanentPipelineStatus, setPermanentPipelineStatus] = useState<Record<string, string>>({});
  const [managerProfile, setManagerProfile] = useState<ManagerProfile>(DEFAULT_MANAGER_PROFILE);
  const [actionsSubTab, setActionsSubTab] = useState<'focus_engine' | 'classic_actions'>('focus_engine');

  const handleUpdateBusinessAction = (updated: BusinessAction) => {
    setBusinessActions(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const handleUpdateTool = (updated: SystemTool) => {
    setSystemTools(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const handleHireFreelancer = (employeeId: string) => {
    const target = actionEmployees.find(e => e.id === employeeId);
    if (!target) return;

    const isCurrentlyActive = !!target.isContractActive;
    const nextState = !isCurrentlyActive;

    if (nextState && target.monthlyContractCost) {
      if (gameState.budget < target.monthlyContractCost) {
        return;
      }
      setGameState(prev => ({
        ...prev,
        budget: Math.max(0, prev.budget - (target.monthlyContractCost || 0)),
        hiredTeam: prev.hiredTeam.includes(employeeId) ? prev.hiredTeam : [...prev.hiredTeam, employeeId]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        hiredTeam: prev.hiredTeam.filter(id => id !== employeeId)
      }));
    }

    setActionEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return {
          ...e,
          isContractActive: nextState
        };
      }
      return e;
    }));
  };

  // Synchronize gameState.hiredTeam with actionEmployees
  React.useEffect(() => {
    setActionEmployees(prev => prev.map(e => {
      if (e.isFreelancer) {
        return {
          ...e,
          isContractActive: gameState.hiredTeam.includes(e.id)
        };
      }
      return e;
    }));
  }, [gameState.hiredTeam]);

  const handleUpdateManagerProfile = (updated: ManagerProfile) => {
    setManagerProfile(updated);
  };

  const handleExecuteFocusCycle = (summary: { totalRevenue: number; totalLeads: number; totalToolCost: number }) => {
    setGameState(prev => ({
      ...prev,
      budget: Math.max(0, prev.budget + summary.totalRevenue - summary.totalToolCost),
      kpis: {
        ...prev.kpis,
        revenue: prev.kpis.revenue + summary.totalRevenue,
        mqls: prev.kpis.mqls + summary.totalLeads
      },
      xp: prev.xp + 80
    }));

    setTrendData(prev => [
      ...prev.slice(1),
      {
        name: `M${prev.length}`,
        revenue: (prev[prev.length - 1]?.revenue || 12000) + summary.totalRevenue,
        conversionRate: Math.min(10, (prev[prev.length - 1]?.conversionRate || 4.5) + 0.3)
      }
    ]);
  };

  const teamSize = 1 + gameState.hiredTeam.length;
  const wellnessCost = wellnessLevel * 10 * teamSize;

  // Calculated Resources
  const effectiveStats = useMemo(() => {
    const base = { ...stats };
    gameState.hiredTeam.forEach(tId => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      if (member && member.stats) {
        Object.entries(member.stats).forEach(([k, v]) => {
          base[k as keyof typeof base] += v;
        });
      }
    });
    return base;
  }, [stats, gameState.hiredTeam]);

  // Comprehensive Capital Cost Breakdown:
  // 1. Investment in Tools (Multi-action system suites + classic workflow tools)
  // 2. Hiring & Talent (Permanent salaried team + active sprint freelancers + hired recruitment candidates)
  // 3. Promotional Ads & Offers (Active offer promo budgets & promotions + tactics upfront ad budgets + classic actions)
  const capitalBreakdown = useMemo(() => {
    // 1. Tools Investment
    const systemToolsCost = systemTools
      .filter(t => t.unlocked)
      .reduce((sum, t) => sum + t.monthlyCost, 0);

    const classicToolsCost = selectedTools.reduce((sum, tId) => {
      const tool = TOOLS.find(x => x.id === tId);
      if (!tool) return sum;
      const isDiscounted = gameState.toolDiscounts.includes(tId);
      return sum + (isDiscounted ? Math.floor(tool.cost * 0.5) : tool.cost);
    }, 0);

    const toolsCost = systemToolsCost + classicToolsCost;

    // 2. Team & Talent (Salaried Core, Freelancers & Permanent Pipeline Hires)
    const coreTeamCost = gameState.hiredTeam.reduce((sum, tId) => {
      const member = TEAM_MEMBERS.find(m => m.id === tId);
      return sum + (member ? member.cost : 0);
    }, 0);

    const freelancerCost = actionEmployees
      .filter(e => e.isFreelancer && e.isContractActive)
      .reduce((sum, e) => sum + (e.monthlyContractCost || 0), 0);

    const permPipelineCost = Object.entries(permanentPipelineStatus).reduce((sum, [id, status]) => {
      if (status === 'Hired & Active Staff') {
        const salaries: Record<string, number> = {
          perm_growth_eng: 6500,
          perm_creative_dir: 5800,
          perm_enterprise_closer: 7200
        };
        return sum + (salaries[id] || 0);
      }
      return sum;
    }, 0);

    const talentCost = coreTeamCost + freelancerCost + permPipelineCost;

    // 3. Promotional Ads & Marketing Spend (from Offers & Tactics/Actions)
    let offersPromoCost = 0;
    catalog.filter(c => c.isActive).forEach(c => {
      offersPromoCost += (c.promoBudget || 0);
      if (c.promotions && c.promotions.length > 0) {
        c.promotions.filter(p => p.isActive).forEach(p => {
          offersPromoCost += p.cost;
        });
      }
    });

    const tacticsAdSpend = businessActions
      .filter(a => (a.allocatedManagerFocus > 0 || a.assignedEmployeeIds.length > 0) && a.upfrontCost > 0)
      .reduce((sum, a) => sum + a.upfrontCost, 0);

    const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
    const classicActionsCost = selectedActions.reduce((sum, aId) => {
      const action = allAvailableActions.find(x => x.id === aId);
      return sum + (action ? action.cost : 0);
    }, 0);

    const promoAdsCost = offersPromoCost + tacticsAdSpend + classicActionsCost;
    const totalCapitalCost = toolsCost + talentCost + promoAdsCost;

    return {
      toolsCost,
      systemToolsCost,
      classicToolsCost,
      talentCost,
      coreTeamCost,
      freelancerCost,
      permPipelineCost,
      promoAdsCost,
      offersPromoCost,
      tacticsAdSpend,
      classicActionsCost,
      totalCapitalCost
    };
  }, [
    systemTools, 
    selectedTools, 
    gameState.toolDiscounts, 
    gameState.hiredTeam, 
    actionEmployees, 
    permanentPipelineStatus, 
    catalog, 
    businessActions, 
    selectedActions, 
    gameState.advancedActions
  ]);

  const currentCosts = capitalBreakdown.totalCapitalCost;

  // Manager Focus Hours (Turn Resource Allocation is driven by Manager Focus Hours)
  const managerTotalFocusHours = managerProfile.maxMonthlyFocusPoints || 40;
  const managerAllocatedFocusHours = useMemo(() => {
    // Focus allocated in Zero-Based Tactics Engine
    const focusFromTactics = businessActions.reduce((acc, a) => acc + (a.allocatedManagerFocus || 0), 0);
    const focusFromWellness = wellnessLevel * 2;
    return focusFromTactics + focusFromWellness;
  }, [businessActions, wellnessLevel]);

  const isUsingFocusHours = managerAllocatedFocusHours > 0;
  const focusUtilizationPct = Math.min(100, Math.round((managerAllocatedFocusHours / managerTotalFocusHours) * 100));

  const currentHours = managerAllocatedFocusHours;
  const maxAvailableHours = managerTotalFocusHours;

  const canSimulate = businessPrompt.length > 10 && managerAllocatedFocusHours <= managerTotalFocusHours && gameState.budget >= currentCosts;

  const skillGaps = useMemo(() => {
    return AnalyticsEngine.analyzeSkillGaps(reviewSnapshots, reviewActionLogs);
  }, [reviewSnapshots, reviewActionLogs]);

  const updateStat = (key: keyof typeof stats) => {
    if (gameState.unallocatedStats <= 0) return;
    if (stats[key] >= 20) return;
    setStats(prev => ({ ...prev, [key]: prev[key] + 1 }));
    setGameState(prev => ({ ...prev, unallocatedStats: prev.unallocatedStats - 1 }));
  };

  const handleSimulate = async () => {
    setLoading(true);
    setSimError(null);
    try {
      const allAvailableActions = [...ACTIONS, ...gameState.advancedActions];
      const payload = {
        turn: gameState.turn,
        victoryPoints: gameState.victoryPoints,
        stress: gameState.stress,
        businessPrompt,
        stats: effectiveStats,
        team: gameState.hiredTeam.map(id => TEAM_MEMBERS.find(t => t.id === id)?.name),
        activeOffers: catalog.filter(c => c.isActive),
        goals: gameState.goals,
        actions: selectedActions.map(id => allAvailableActions.find(a => a.id === id)?.name),
        tools: selectedTools.map(id => TOOLS.find(t => t.id === id)?.name),
        segments: selectedSegments.map(id => SEGMENTS.find(s => s.id === id)?.name),
        wellnessLevel,
        wellnessCost,
        resources: { hours: currentHours, budget: currentCosts }
      };

      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) throw new Error('Simulation failed');
      const data: import('./types').SimulationResults = await response.json();
      
      if (data.execution_status && !data.execution_status.success) {
        setSimError(data.execution_status.error_message || 'Execution rejected.');
        setLoading(false);
        return;
      }

      setLastResult(data);
      setWellnessLevel(0);
      
      setTrendData(prev => {
        const newData = [...prev, {
          name: `M${gameState.turn}`,
          revenue: data.simulation_results.metrics.total_revenue,
          conversionRate: Number((data.simulation_results.metrics.conversion_rate * 100).toFixed(1))
        }];
        return newData.slice(-5);
      });

      // Track Month-by-Month Analytics Snapshot & Action Audit Logs
      const completedTurn = gameState.turn;
      const simMetrics = data.simulation_results.metrics;
      const simResource = data.simulation_results.resource_state;
      const grossRev = simMetrics.total_revenue;
      const leads = simMetrics.leads_generated;
      const remainingBudget = simResource.remaining_budget;
      const teamStress = Math.max(0, Math.min(100, simResource.stress_index));

      const campaignRev = Math.round(grossRev * 0.45);
      const baselineOrg = Math.round(grossRev * 0.35);
      const upsellRev = Math.max(0, grossRev - campaignRev - baselineOrg);
      const companyInjection = completedTurn % 3 === 0 ? 1200 : 0;
      const reinvestedBudget = Math.round(grossRev * 0.28);

      const totalSpent = Math.max(1, currentCosts);
      const toolsCost = selectedTools.reduce((acc, tid) => acc + (TOOLS.find(t => t.id === tid)?.cost || 0), 0);
      const hrCost = wellnessCost + gameState.hiredTeam.reduce((acc, tid) => acc + (TEAM_MEMBERS.find(t => t.id === tid)?.cost || 0), 0);
      const actionsCost = Math.max(0, currentCosts - toolsCost - hrCost);

      const mktRatio = Math.max(0.1, Number((actionsCost / totalSpent).toFixed(2)));
      const opsRatio = Math.max(0.1, Number((toolsCost / totalSpent).toFixed(2)));
      const hrRatio = Math.max(0.05, Number((hrCost / totalSpent).toFixed(2)));
      const remainingRatio = Math.max(0.05, Number((1 - mktRatio - opsRatio - hrRatio).toFixed(2)));

      const nextSnapshot: MonthlyMetricSnapshot = {
        month: completedTurn + 1,
        grossRevenue: grossRev,
        revenueBreakdown: {
          baselineOrganic: baselineOrg,
          marketingCampaigns: campaignRev,
          upsellCrossSell: upsellRev,
          oneTimeInjections: companyInjection
        },
        startingBudget: gameState.budget,
        budgetAddedByCompany: companyInjection,
        budgetGeneratedByRevenue: reinvestedBudget,
        endingBudget: remainingBudget,
        budgetAllocationRatio: {
          MARKETING: mktRatio,
          OPERATIONS: opsRatio,
          HR: hrRatio,
          FINANCE: Number((remainingRatio / 2).toFixed(2)),
          STRATEGY: Number((remainingRatio / 2).toFixed(2))
        },
        teamBurnout: teamStress,
        cac: Math.round(currentCosts / Math.max(1, leads)),
        csat: Math.min(96, Math.max(70, Math.round(84 + (simMetrics.conversion_rate * 100) - (teamStress * 0.12))))
      };

      setReviewSnapshots(prev => {
        const filtered = prev.filter(s => s.month !== nextSnapshot.month);
        return [...filtered, nextSnapshot];
      });

      // Audit logs for actions & tools selected this turn
      const newAuditEntries: ActionAuditLog[] = selectedActions.map(aId => {
        const action = allAvailableActions.find(a => a.id === aId);
        const category = AnalyticsEngine.categorizeAction(aId);
        return {
          month: completedTurn + 1,
          actionId: aId,
          category,
          label: action?.name || aId,
          cost: action?.cost || 0,
          intendedGoal: `Deploy ${action?.name || 'action'} to capture target audience demand and lift conversions.`,
          actualImpactSummary: `Contributed to ${leads} qualified leads and $${grossRev.toLocaleString()} gross revenue.`,
          tradeOffObserved: (action?.cost && action.cost > 0)
            ? `Allocated $${action.cost}/mo from reserves, requiring high conversion velocity.`
            : `Consumed ${action?.baseHours || 5} focus hours, constraining alternative channel tests.`
        };
      });

      selectedTools.forEach(tId => {
        const tool = TOOLS.find(t => t.id === tId);
        newAuditEntries.push({
          month: completedTurn + 1,
          actionId: tId,
          category: 'OPERATIONS',
          label: tool?.name || tId,
          cost: tool?.cost || 0,
          intendedGoal: `Improve workflow leverage via ${tool?.name || tId}.`,
          actualImpactSummary: `Reduced focus hour requirements by ${Math.round((tool?.hoursReduction || 0.3) * 100)}% on matched actions.`,
          tradeOffObserved: `Incurred $${tool?.cost || 0}/mo fixed operational overhead against liquid balance.`
        });
      });

      if (newAuditEntries.length > 0) {
        setReviewActionLogs(prev => [...prev, ...newAuditEntries]);
      }
      
      setGameState(prev => {
        const statPointsEarned = data.simulation_results.gamification.stat_points_available || 0;
        
        return {
          ...prev,
          budget: data.simulation_results.resource_state.remaining_budget,
          stress: Math.max(0, Math.min(100, data.simulation_results.resource_state.stress_index)),
          xp: prev.xp + data.simulation_results.gamification.xp_earned,
          turn: prev.turn + 1,
          unallocatedStats: prev.unallocatedStats + statPointsEarned,
          kpis: {
            ...prev.kpis,
            revenue: data.simulation_results.metrics.total_revenue,
            mqls: data.simulation_results.metrics.leads_generated,
          }
        };
      });
    } catch (error) {
      console.error(error);
      setSimError('Simulation failed: AI Rate Limit or Backend Error. Please try again in 30 seconds.');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (id: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter(x => x !== id));
    } else {
      setList([...list, id]);
    }
  };

  return (
    <div className="grid grid-cols-[240px_1fr_320px] h-screen w-full bg-[var(--bg)] text-[var(--ink)] font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="bg-[var(--surface)] border-r-2 border-[var(--border)] flex flex-col justify-between p-6 overflow-y-auto">
        <div className="flex flex-col">
          <div className="pb-8">
            <div className="bg-[var(--ink)] text-white px-2 py-1 rounded-md font-poppins font-extrabold italic text-xl inline-block">REKNACK</div>
            <p className="text-[0.65rem] font-extrabold opacity-60 mt-1 tracking-wider uppercase">MARKETING SIM V2.4</p>
          </div>
          <nav className="flex flex-col gap-2">
            {TABS.map(tab => {
              const isActive = activeTab === tab;
              const hasWarning = tab === 'Review' && (!isUsingFocusHours || gameState.budget < currentCosts);
              return (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-[0.85rem] transition-all relative ${
                    isActive 
                      ? 'bg-[var(--accent)] text-white shadow-[0_4px_12px_rgba(66,158,105,0.3)]' 
                      : 'text-[var(--ink)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {tab}
                  {hasWarning && <span className="w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse ml-auto"></span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="pt-4">
          <div className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Experience Level {Math.floor(gameState.xp / 1000) + 1}</div>
          <div className="h-2.5 bg-[var(--border)] rounded-full mt-3 relative overflow-hidden">
            <div className="absolute h-full bg-[var(--accent-vivid)] left-0 top-0 transition-all duration-500" style={{ width: `${Math.min(100, ((gameState.xp % 1000) / 1000) * 100)}%` }}></div>
          </div>
          <div className="text-[0.6rem] mt-1 font-bold">{gameState.xp % 1000} / 1000 XP</div>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="overflow-y-auto p-10 bg-[radial-gradient(circle_at_top_right,var(--accent-soft)_0%,transparent_40%)] relative">
        {/* GROWTH ANALYTICS ENGINE (FIVE-PILLAR MATRIX & ATTRIBUTION) */}
        {activeTab === 'Analytics' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <GrowthAnalyticsEngine
              businessActions={businessActions}
              selectedActions={selectedActions}
              selectedTools={selectedTools}
              gameState={gameState}
              onNavigateTab={(tabName) => {
                if (tabName === 'Business') {
                  setActiveTab('Business');
                  setBusinessSubTab('marketing_framework');
                } else {
                  setActiveTab(tabName);
                }
              }}
            />
          </div>
        )}

        {/* BUSINESS TAB */}
        {activeTab === 'Business' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Business Sub-Navigation Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] rounded-2xl">
              <div>
                <h2 className="text-base font-extrabold text-[var(--ink)] font-poppins flex items-center gap-2">
                  <Briefcase size={18} className="text-[var(--accent)]" />
                  <span>Business & Marketing Strategy</span>
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Analyze what is being done inside the company to drive key metrics and scale conversions.
                </p>
              </div>

              <div className="flex items-center gap-1.5 p-1 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl shrink-0">
                <button
                  onClick={() => setBusinessSubTab('marketing_framework')}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                    businessSubTab === 'marketing_framework'
                      ? 'bg-[var(--ink)] text-white shadow-sm'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Target size={14} />
                  <span>Lead Engine Plan</span>
                </button>

                <button
                  onClick={() => setBusinessSubTab('company_overview')}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                    businessSubTab === 'company_overview'
                      ? 'bg-[var(--ink)] text-white shadow-sm'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <TrendingUp size={14} />
                  <span>Company Context & Financials</span>
                </button>
              </div>
            </div>

            {/* Sub-View 1: Lead Engine Plan (One-Page Marketing Framework & Levers) */}
            {businessSubTab === 'marketing_framework' && (
              <div className="animate-in fade-in duration-200">
                <OnePageMarketingFramework
                  gameState={gameState}
                  stats={stats}
                  effectiveStats={effectiveStats}
                  catalog={catalog}
                  setCatalog={setCatalog}
                  selectedActions={selectedActions}
                  setSelectedActions={setSelectedActions}
                  selectedTools={selectedTools}
                  setSelectedTools={setSelectedTools}
                  selectedSegments={selectedSegments}
                  setSelectedSegments={setSelectedSegments}
                  businessPrompt={businessPrompt}
                  onNavigateTab={(tabName) => {
                    if (tabName === 'Business') {
                      setBusinessSubTab('company_overview');
                    } else {
                      setActiveTab(tabName);
                    }
                  }}
                />
              </div>
            )}

            {/* Sub-View 2: Company Context & Financials */}
            {businessSubTab === 'company_overview' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                    <Target size={16} /> Business Context
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">Define the core business you are running in this simulation. The AI engine will adjust market responses based on this product/service.</p>
                  <textarea 
                    className="w-full h-32 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] text-[var(--ink)] text-sm p-4 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                    value={businessPrompt}
                    onChange={e => setBusinessPrompt(e.target.value)}
                    placeholder="e.g. A B2B SaaS platform for remote teams..."
                  />
                </div>

                  {/* KPIs & Goals */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-4">
                      <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 tracking-wider">Current KPIs (Month {gameState.turn - 1})</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">Revenue</span>
                          <span className="text-xs font-bold text-[var(--accent-vivid)]">${gameState.kpis.revenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center pb-2">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">MQLs Generated</span>
                          <span className="text-xs font-bold text-[var(--accent)]">{gameState.kpis.mqls}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-[var(--ink-muted)] uppercase font-bold">Satisfaction Score</span>
                          <span className="text-xs font-bold text-amber-400">{gameState.kpis.satisfaction}/100</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-4">
                      <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 tracking-wider">Active Goals</h4>
                      {gameState.turn <= 3 ? (
                        <div className="text-[11px] text-[var(--ink-muted)] italic flex items-center h-full pb-4">
                          Exploration Phase: No active goals for the first 3 months. Focus on finding product-market fit. Goals will be generated at the end of Month 3.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="border-b border-2 border-[var(--border)] pb-3">
                            <div className="text-[10px] text-[var(--accent-vivid)] font-bold uppercase mb-1 tracking-wider">1-Month Target (M{gameState.turn})</div>
                            <div className="text-[10px] text-[var(--ink-muted)] mb-1">
                              Revenue: <span className="text-[var(--accent-vivid)] font-bold">${gameState.goals.oneMonth?.revenue.toLocaleString() || '0'}</span> | 
                              MQLs: <span className="text-[var(--accent)] font-bold ml-1">{gameState.goals.oneMonth?.mqls || '0'}</span>
                            </div>
                            <div className="text-[10px] text-[var(--ink-muted)] italic">{gameState.goals.oneMonth?.description}</div>
                          </div>
                          <div>
                            <div className="text-[10px] text-[var(--accent)] font-bold uppercase mb-1 tracking-wider">3-Month Target</div>
                            <div className="text-[10px] text-[var(--ink-muted)] mb-1">
                              Revenue: <span className="text-[var(--accent-vivid)] font-bold">${gameState.goals.threeMonth?.revenue.toLocaleString() || '0'}</span> | 
                              MQLs: <span className="text-[var(--accent)] font-bold ml-1">{gameState.goals.threeMonth?.mqls || '0'}</span>
                            </div>
                            <div className="text-[10px] text-[var(--ink-muted)] italic">{gameState.goals.threeMonth?.description}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Revenue & Conversion Rate Line Chart */}
                  <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">Revenue & Conversion Trajectory</h4>
                        <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">Hover over any point along the line to inspect specific monthly figures</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#429E69]"></span> Revenue ($)
                        </span>
                        <span className="flex items-center gap-1.5 text-[var(--ink)]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span> Conversion Rate (%)
                        </span>
                      </div>
                    </div>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 10, right: 15, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                          <XAxis 
                            dataKey="name" 
                            tickLine={false} 
                            axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                            tick={{ fontSize: 11, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                          />
                          <YAxis 
                            yAxisId="revenue"
                            orientation="left"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                          />
                          <YAxis 
                            yAxisId="conversionRate"
                            orientation="right"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 10, fill: '#2563EB', fontFamily: 'Space Mono, monospace' }}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip 
                            content={<MonthlyMetricsTooltip />} 
                            cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                          />
                          <Line 
                            yAxisId="revenue"
                            type="monotone" 
                            dataKey="revenue" 
                            name="Revenue"
                            stroke="#429E69" 
                            strokeWidth={3} 
                            dot={{ r: 4, fill: '#429E69', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                          <Line 
                            yAxisId="conversionRate"
                            type="monotone" 
                            dataKey="conversionRate" 
                            name="Conversion Rate"
                            stroke="#2563EB" 
                            strokeWidth={2.5} 
                            strokeDasharray="5 3"
                            dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#FFFFFF' }} 
                            activeDot={{ r: 7, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2.5 }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

              {/* TEAM TAB (Combined Team, Stats & Talent Operations) */}
              {activeTab === 'Team' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Team & Talent Operations</h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">
                      Manage founder capability stats, permanent salaried core team, on-demand sprint freelancers, and recruitment pipeline.
                    </p>
                  </div>

                  {/* 1. FOUNDER & TEAM-AUGMENTED STATS (HORIZONTAL FORMAT) */}
                  <div className="p-4 bg-[var(--surface)] rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <Activity size={15} className="text-blue-600" />
                          <span>Founder & Team-Augmented Stats</span>
                        </h4>
                        <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                          Base points earned from milestones and active recall prompts (max 20). Team members inject operational bonuses.
                        </p>
                      </div>
                      <div className="text-xs font-bold text-[var(--ink-muted)] bg-[var(--canvas)] px-3 py-1.5 rounded-xl border border-[var(--border)] self-start sm:self-auto flex items-center gap-1.5">
                        <span>Unallocated Points:</span>
                        <span className="text-[var(--accent)] font-black text-sm">{gameState.unallocatedStats}</span>
                      </div>
                    </div>

                    {/* Horizontal 4-Column Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {Object.entries(stats).map(([k, v]) => {
                        const key = k as 'strategy' | 'technical' | 'creativity' | 'persuasion';
                        const val = v as number;
                        const descriptions: Record<'strategy' | 'technical' | 'creativity' | 'persuasion', string> = {
                          strategy: 'Funnel design, pricing models, positioning, market analysis.',
                          technical: 'CRM setup, tag management, web lead capture, analytics.',
                          creativity: 'Copywriting, video assets, hooks, creative angles.',
                          persuasion: 'Sales scripts, email resonance, negotiation, conversion.'
                        };
                        const bonus = (effectiveStats[key] || 0) - val;
                        const effectiveTotal = val + bonus;
                        const progressPercent = Math.min(100, Math.round((val / 20) * 100));

                        return (
                          <div
                            key={key}
                            className="p-3.5 bg-[var(--canvas)] rounded-xl border border-[var(--border)] flex flex-col justify-between relative overflow-hidden"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-xs font-black uppercase text-[var(--ink)] tracking-wider">
                                  {key}
                                </span>
                                {bonus > 0 ? (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 border border-blue-500/20">
                                    +{bonus} Bonus
                                  </span>
                                ) : (
                                  val >= 20 && (
                                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                                      MAX
                                    </span>
                                  )
                                )}
                              </div>
                              <p className="text-[10px] text-[var(--ink-muted)] leading-tight mb-2">
                                {descriptions[key]}
                              </p>
                              
                              {/* Progress bar */}
                              <div className="w-full h-1.5 bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)] mb-2">
                                <div
                                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                                  style={{ width: `${progressPercent}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                              <div>
                                <span className="text-base font-black font-mono text-[var(--ink)] block leading-none">
                                  {effectiveTotal}
                                </span>
                                <span className="text-[9px] text-[var(--ink-muted)] block mt-0.5">
                                  Base: {val} / 20
                                </span>
                              </div>
                              <button
                                onClick={() => updateStat(key as any)}
                                disabled={gameState.unallocatedStats <= 0 || val >= 20}
                                title={val >= 20 ? 'Max base reached' : gameState.unallocatedStats <= 0 ? 'No unallocated points' : 'Allocate +1 point'}
                                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs transition-colors ${
                                  gameState.unallocatedStats > 0 && val < 20
                                    ? 'bg-blue-600 text-white shadow-xs hover:bg-blue-500'
                                    : 'bg-[var(--surface)] border border-[var(--border)] text-slate-400 cursor-not-allowed opacity-50'
                                }`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SECTION 2: PERMANENT SALARIED CORE TEAM */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                        <Users size={14} className="text-purple-600" />
                        <span>Permanent Salaried Core Team (4 Members)</span>
                      </h4>
                      <span className="text-[10px] font-mono text-[var(--ink-muted)]">Active Full-Time</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {CORE_ACTIVE_TEAM.map(member => (
                        <div 
                          key={member.id}
                          className="p-4 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-xs font-extrabold text-[var(--ink)]">{member.name}</h5>
                              <span className="text-[10px] text-[var(--ink-muted)] font-medium block">{member.role}</span>
                            </div>
                            <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/10 text-purple-800 border border-purple-500/20">
                              Core Staff
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-[10px] font-mono text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]">
                            <span>Capacity: {member.availableHours}h/mo</span>
                            <div className="flex gap-1.5 flex-wrap">
                              <span className="px-1.5 py-0.2 rounded bg-blue-500/15 text-blue-800 font-bold">
                                Skill: {member.primarySkill}
                              </span>
                              {member.adminSpecialization && (
                                <span className="px-1.5 py-0.2 rounded bg-purple-500/15 text-purple-800 font-bold">
                                  Focus: {member.adminSpecialization === 'HR' ? 'HR & Talent' : 'Finance'}
                                </span>
                              )}
                              <span className="px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-800 font-bold">
                                Pref: {member.preferenceCategory}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 2: ON-DEMAND FREELANCERS & CONTRACTORS */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                          <UserPlus size={14} className="text-amber-500" />
                          <span>On-Demand Freelancers (1-Month Sprint Deals)</span>
                        </h4>
                        <p className="text-[11px] text-[var(--ink-muted)]">
                          Hire specialists for a 1-month contract to inject 20 hours into specific actions in the Focus Engine.
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                        {gameState.hiredTeam.length} Active Contracts
                      </span>
                    </div>
                    
                    <div className="space-y-3 mt-2">
                      {FREELANCER_TEAM.map((member, memberIndex) => {
                        const isHired = gameState.hiredTeam.includes(member.id);
                        const avatarUrl = (member.id === 'tm_vid_creator' || member.id === 'tm_copywriter') ? teammate1Url : teammate2Url;
                        return (
                          <div key={member.id} className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${isHired ? 'bg-purple-500/10 border-purple-500/50' : 'bg-[var(--surface)] border-[var(--border)]'}`}>
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center gap-3">
                                <img src={avatarUrl} alt={member.name} className="w-10 h-10 rounded-full object-cover border-2 border-[var(--border)]" referrerPolicy="no-referrer" />
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h4 className={`text-sm font-bold ${isHired ? 'text-purple-900' : 'text-[var(--ink)]'}`}>{member.name}</h4>
                                    {isHired && (
                                      <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-emerald-500/15 text-emerald-800">
                                        Active in Focus Engine
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[10px] text-[var(--ink-muted)] font-bold block mt-0.5">
                                    ${member.monthlyContractCost} / 1-Mo Deal • Provides +{member.availableHours} Hours to Actions
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() => handleHireFreelancer(member.id)}
                                className={`px-3 py-1.5 text-[10px] font-bold uppercase rounded-xl border-2 transition-all ${
                                  isHired 
                                    ? 'bg-purple-600 text-white border-purple-700 shadow-sm' 
                                    : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--surface-muted)]'
                                }`}
                              >
                                {isHired ? 'Contract Active (End)' : `Hire for 1 Mo ($${member.monthlyContractCost})`}
                              </button>
                            </div>
                            <p className="text-xs text-[var(--ink-muted)] mb-3">{member.desc}</p>
                            <div className="flex gap-2 items-center flex-wrap">
                              {member.stats && Object.entries(member.stats).map(([stat, val]) => (
                                <span 
                                  key={stat} 
                                  className="text-[9px] uppercase px-2 py-0.5 rounded font-bold tracking-wider bg-blue-500/15 text-blue-800 border border-blue-500/30"
                                >
                                  +{val} {stat}
                                </span>
                              ))}
                              <span className="text-[9px] uppercase px-2 py-0.5 rounded font-bold tracking-wider bg-emerald-500/15 text-emerald-800 border border-emerald-500/30">
                                Skill: {member.primarySkill}
                              </span>
                              {member.adminSpecialization && (
                                <span className="text-[9px] uppercase px-2 py-0.5 rounded font-bold tracking-wider bg-purple-500/15 text-purple-800 border border-purple-500/30">
                                  Focus: {member.adminSpecialization === 'HR' ? 'HR & Talent' : 'Finance'}
                                </span>
                              )}
                              <span className="text-[9px] uppercase px-2 py-0.5 rounded font-bold tracking-wider bg-amber-500/15 text-amber-800 border border-amber-500/30">
                                Pref: {member.preferenceCategory}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* SECTION 4: PERMANENT TALENT ACQUISITION (HIRING PIPELINE) */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                        <UserPlus size={14} className="text-blue-600" />
                        <span>Permanent Talent Acquisition & Recruitment Pipeline</span>
                      </h4>
                      <span className="text-[10px] font-mono text-blue-600 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        Expansion Roles
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)]">
                      Scout and hire permanent salaried employees to permanently elevate team baseline capacity (+160 hrs/month) and unlock executive-tier campaign capability.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        {
                          id: 'perm_growth_eng',
                          role: 'Lead Growth & Data Engineer',
                          salary: '$6,500 / Mo Salaried',
                          capacity: '+160 Hours / Mo Baseline',
                          perks: '+4 Technical • +3 Strategy',
                          spec: 'Attribution Pipelines & Automated Analytics',
                          defaultStatus: 'Candidate Pipeline Active',
                        },
                        {
                          id: 'perm_creative_dir',
                          role: 'Head of Content & Creative Direction',
                          salary: '$5,800 / Mo Salaried',
                          capacity: '+160 Hours / Mo Baseline',
                          perks: '+4 Creativity • +2 Persuasion',
                          spec: 'Multi-Angle High-Conversion Video Loops',
                          defaultStatus: 'Executive Screening Stage',
                        },
                        {
                          id: 'perm_enterprise_closer',
                          role: 'Enterprise Sales & Partnerships Director',
                          salary: '$7,200 / Mo Salaried',
                          capacity: '+160 Hours / Mo Baseline',
                          perks: '+4 Persuasion • +3 Strategy',
                          spec: 'Mid-Market & High-Ticket Roundtables',
                          defaultStatus: 'Vetting Candidates',
                        },
                      ].map((candidate) => {
                        const status = permanentPipelineStatus[candidate.id] || candidate.defaultStatus;
                        const isScouted = status.includes('Scouted') || status.includes('Scheduled');

                        return (
                          <div
                            key={candidate.id}
                            className="p-4 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_4px_0_var(--border)] flex flex-col justify-between space-y-3"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-1 mb-1">
                                <span className="text-[9px] font-mono font-bold uppercase text-blue-600 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                                  Permanent Full-Time
                                </span>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                  isScouted ? 'bg-emerald-500/15 text-emerald-800' : 'bg-[var(--canvas)] text-[var(--ink-muted)]'
                                }`}>
                                  {status}
                                </span>
                              </div>
                              <h5 className="text-xs font-black text-[var(--ink)] mt-1">
                                {candidate.role}
                              </h5>
                              <span className="text-[10px] text-[var(--ink-muted)] font-bold block mt-0.5">
                                {candidate.salary} • {candidate.capacity}
                              </span>
                              <p className="text-[10px] text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                                Focus: {candidate.spec}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-[var(--border)] space-y-2">
                              <span className="text-[9px] font-mono font-bold block text-blue-700 bg-blue-500/10 px-2 py-0.5 rounded text-center border border-blue-500/20">
                                {candidate.perks}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setPermanentPipelineStatus(prev => {
                                    const cur = prev[candidate.id] || candidate.defaultStatus;
                                    if (cur === 'Candidate Scouted & Screened') {
                                      return { ...prev, [candidate.id]: 'Interview Round Scheduled' };
                                    } else if (cur === 'Interview Round Scheduled') {
                                      return { ...prev, [candidate.id]: 'Hired & Active Staff' };
                                    } else if (cur === 'Hired & Active Staff') {
                                      return { ...prev, [candidate.id]: candidate.defaultStatus };
                                    } else {
                                      return { ...prev, [candidate.id]: 'Candidate Scouted & Screened' };
                                    }
                                  });
                                }}
                                className={`w-full py-1.5 text-[10px] font-bold uppercase rounded-xl border-2 transition-all ${
                                  status === 'Hired & Active Staff'
                                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                                    : isScouted
                                    ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
                                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                                }`}
                              >
                                {status === 'Hired & Active Staff'
                                  ? '✓ Hired & Active (+160h/mo)'
                                  : status === 'Interview Round Scheduled'
                                  ? 'Extend Offer ($/mo)'
                                  : isScouted
                                  ? 'Schedule Interview'
                                  : 'Scout & Open Role'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] mt-6">
                    <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3 flex items-center gap-2">
                      <Heart size={14} className="text-rose-400" /> Team Wellness
                    </h4>
                    <p className="text-[10px] text-[var(--ink-muted)] mb-4">
                      Allocate focus hours to team wellness to reduce the Stress Index. Costs scale with team size ({teamSize} members).
                    </p>
                    <div className="flex items-center justify-between bg-[var(--surface)] p-3 rounded-xl border-2 border-[var(--border)]">
                      <div>
                        <span className="text-xs font-bold text-[var(--accent-vivid)] block mb-1">Wellness Initiatives: {wellnessLevel}</span>
                        <span className="text-[10px] text-[var(--ink-muted)]">
                          Cost: <span className="text-rose-400">{wellnessCost} hrs</span> • Est. Relief: <span className="text-[var(--accent-vivid)]">-{wellnessLevel * 15} Stress</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setWellnessLevel(Math.max(0, wellnessLevel - 1))}
                          className="w-8 h-8 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-soft)] transition-colors"
                        >-</button>
                        <button 
                          onClick={() => setWellnessLevel(wellnessLevel + 1)}
                          className="w-8 h-8 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-soft)] transition-colors"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* OFFERS TAB */}
              {activeTab === 'Offers' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Offers</h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">Select active offers, set promotion budgets, and leverage cross-sells to maximize revenue.</p>
                  </div>
                  
                  <div className="space-y-3">
                    {catalog.map((item, itemIdx) => (
                      <div key={item.id} className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${item.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] border-emerald-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 
                                style={itemIdx === 0 ? { color: '#183a27' } : undefined}
                                className={`text-sm font-bold ${item.isActive ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'}`}
                              >
                                {item.name}
                              </h4>
                              <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold tracking-wider ${item.type === 'core' ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)]' : 'bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400'}`}>
                                {item.type}
                              </span>
                            </div>
                            <span className="text-[10px] text-[var(--ink-muted)] font-bold block mt-1">{item.seasonality}</span>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <button
                              onClick={() => setCatalog(catalog.map(c => c.id === item.id ? { ...c, isActive: !c.isActive } : c))}
                              style={itemIdx === 0 ? { backgroundColor: '#2563eb', color: '#ffffff', borderStyle: 'solid', borderColor: '#000000' } : undefined}
                              className={`px-3 py-1 text-[10px] font-bold uppercase rounded-xl border-2 border-[var(--border)] transition-all ${item.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--ink)] border-emerald-400' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                            >
                              {item.isActive ? 'Active' : 'Inactive'}
                            </button>
                            <div className="flex items-center gap-2">
                              <span 
                                style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                                className="text-[10px] text-[var(--ink-muted)] font-bold uppercase"
                              >
                                Price $
                              </span>
                              <input 
                                type="number" 
                                style={itemIdx === 0 ? { fontSize: '16px', lineHeight: '18px', fontWeight: 'bold' } : undefined}
                                className="bg-[var(--surface)] rounded border-2 border-[var(--border)] text-[var(--ink)] text-xs p-1 w-16 text-right focus:outline-none focus:border-blue-500/50"
                                value={item.price}
                                onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, price: parseInt(e.target.value) || 0 } : c))}
                              />
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mb-3">{item.description}</p>
                        
                        <div className="mb-4">
                          <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase mb-2">Market Demand Projection (12 Mo)</h5>
                          <div className="h-16 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={item.demandCurve.map((val, idx) => ({ month: idx + 1, demand: val }))}>
                                <Tooltip 
                                  content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                      return (
                                        <div className="bg-[var(--surface)] p-2 rounded-xl border-2 border-[var(--border)] shadow-md text-[10px] font-sans">
                                          <span className="font-bold text-[var(--ink)]">Month {label}: </span>
                                          <span className="text-[var(--accent)] font-mono font-bold">{payload[0].value}% Demand</span>
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                                <Line type="monotone" dataKey="demand" stroke={item.isActive ? '#34d399' : '#64748b'} strokeWidth={2} dot={false} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {item.improvements && item.improvements.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">Quality Improvements</h5>
                            {item.improvements.map((imp, impIdx) => (
                              <div 
                                key={imp.id} 
                                style={itemIdx === 0 && impIdx === 0 ? { borderRadius: '10px' } : undefined}
                                className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]"
                              >
                                <div>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '12px', fontFamily: 'Verdana' } : undefined}
                                    className={`text-[10px] font-bold ${imp.isUnlocked ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
                                  >
                                    {imp.name}
                                  </span>
                                  <span 
                                    style={itemIdx === 0 && impIdx === 0 ? { fontSize: '10px' } : undefined}
                                    className="text-[9px] text-[var(--ink-muted)] block"
                                  >
                                    {imp.desc}
                                  </span>
                                </div>
                                <button
                                  disabled={imp.isUnlocked || gameState.budget < imp.cost}
                                  onClick={() => {
                                    setGameState(prev => ({ ...prev, budget: prev.budget - imp.cost }));
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      improvements: c.improvements.map(i => i.id === imp.id ? { ...i, isUnlocked: true } : i)
                                    } : c));
                                  }}
                                  style={itemIdx === 0 && impIdx === 0 ? { fontStyle: 'italic', fontWeight: 'bold', fontFamily: 'Poppins' } : undefined}
                                  className={`px-2 py-1 text-[9px] font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${imp.isUnlocked ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-[var(--accent)] border-blue-500/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {imp.isUnlocked ? 'Unlocked' : `Unlock ($${imp.cost})`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.promotions && item.promotions.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <h5 className="text-[10px] font-bold text-[var(--ink-muted)] uppercase">Promotions & Offers</h5>
                            {item.promotions.map(promo => (
                              <div key={promo.id} className="flex justify-between items-center bg-[var(--surface)] p-2 rounded border-2 border-[var(--border)]">
                                <div>
                                  <span className={`text-[10px] font-bold ${promo.isActive ? 'text-amber-400' : 'text-[var(--ink-muted)]'}`}>{promo.name}</span>
                                  <span className="text-[9px] text-[var(--ink-muted)] block">{promo.desc}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setCatalog(catalog.map(c => c.id === item.id ? {
                                      ...c,
                                      promotions: c.promotions.map(p => p.id === promo.id ? { ...p, isActive: !p.isActive } : p)
                                    } : c));
                                  }}
                                  className={`px-2 py-1 text-[9px] font-bold uppercase rounded border-2 border-[var(--border)] transition-all ${promo.isActive ? 'bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400 border-amber-500/30' : 'bg-[var(--surface)] text-[var(--ink-muted)] border-2 border-[var(--border)] hover:bg-[var(--accent-soft)]'}`}
                                >
                                  {promo.isActive ? 'Active' : `Activate ($${promo.cost}/mo)`}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {item.isActive && (
                          <div 
                            style={itemIdx === 0 ? { borderStyle: 'none' } : undefined}
                            className="pt-3 border-t border-2 border-[var(--border)] flex items-center justify-between"
                          >
                            <label 
                              style={itemIdx === 0 ? { fontSize: '16px' } : undefined}
                              className="text-[10px] font-bold text-[var(--ink-muted)] uppercase"
                            >
                              Promo Budget / Mo ($)
                            </label>
                            <input 
                              type="number" 
                              style={itemIdx === 0 ? { lineHeight: '18px', fontSize: '16px', fontWeight: 'bold', fontStyle: 'normal' } : undefined}
                              className="bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--accent-vivid)] text-sm p-1.5 w-24 text-right focus:outline-none focus:border-blue-500/50"
                              value={item.promoBudget}
                              onChange={e => setCatalog(catalog.map(c => c.id === item.id ? { ...c, promoBudget: parseInt(e.target.value) || 0 } : c))}
                            />
                          </div>
                        )}

                        {/* Alex Hormozi $100M Grand Slam Offer Architecture */}
                        <GrandSlamOfferCard 
                          item={item}
                          onUpdateItem={(updated) => {
                            setCatalog(catalog.map(c => c.id === updated.id ? updated : c));
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="bg-[var(--surface)] p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] mt-6">
                    <h4 className="text-xs font-bold text-[var(--ink)] uppercase mb-3">Add New Offer</h4>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <input 
                          type="text" placeholder="Name" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                          value={newOffer.name} onChange={e => setNewOffer({...newOffer, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <input 
                          type="number" placeholder="Price" 
                          className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                          value={newOffer.price || ''} onChange={e => setNewOffer({...newOffer, price: parseInt(e.target.value)})}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <select 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.type} onChange={e => setNewOffer({...newOffer, type: e.target.value as 'core'|'addon'})}
                      >
                        <option value="core">Core Product</option>
                        <option value="addon">Add-on / Upsell</option>
                      </select>
                      <input 
                        type="text" placeholder="Seasonality (e.g. Peak in Q2)" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.seasonality} onChange={e => setNewOffer({...newOffer, seasonality: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <input 
                        type="text" placeholder="Description" 
                        className="w-full bg-[var(--surface)] rounded-xl border-2 border-[var(--border)] text-[var(--ink)] text-xs p-2 focus:outline-none focus:border-blue-500/50"
                        value={newOffer.description} onChange={e => setNewOffer({...newOffer, description: e.target.value})}
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (newOffer.name && newOffer.price) {
                          setCatalog([...catalog, { ...newOffer, id: Date.now().toString(), isActive: true, promoBudget: 0 } as CatalogItem]);
                          setNewOffer({ name: '', price: 0, description: '', type: 'core', seasonality: '', promoBudget: 0 });
                        }
                      }}
                      className="w-full bg-[var(--accent)] text-[var(--surface)] hover:bg-[var(--accent-soft)] text-[var(--ink)]/40 border-2 border-[var(--border)] border-blue-500/50 text-[var(--accent)] font-bold text-xs uppercase py-2 rounded-xl transition-colors"
                    >
                      Create Offer
                    </button>
                  </div>
                </div>
              )}

              {/* TARGET MARKET TAB */}
              {activeTab === 'Target Market' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Target Market & Insights</h3>
                  <p className="text-xs text-[var(--ink-muted)]">Select segments to target. Successfully servicing a segment unlocks deeper behavioral and seasonal insights.</p>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {SEGMENTS.map((item, itemIdx) => {
                      const isSelected = selectedSegments.includes(item.id);
                      const currentLevel = gameState.insightLevels[item.id] || 1;
                      const isFirstSegment = itemIdx === 0;
                      
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => toggleSelection(item.id, selectedSegments, setSelectedSegments)}
                          className={`p-5 rounded-2xl border-2 border-[var(--border)] cursor-pointer transition-all ${isSelected ? 'bg-[var(--accent)] text-[var(--surface)] border-blue-500/50' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)]'}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className={`text-sm font-bold uppercase ${isFirstSegment ? 'text-[#183a27]' : isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>{item.name}</h4>
                              <p className={`text-[11px] mt-1 ${isFirstSegment ? 'text-[#183a27] text-[14px]' : 'text-[var(--ink-muted)]'}`}>{item.desc}</p>
                            </div>
                            <div className="flex items-center gap-1 bg-[var(--surface)] px-2 py-1 rounded-md border-2 border-[var(--border)]">
                              <span className="text-[10px] text-[var(--ink-muted)] font-bold uppercase">Insight LVL</span>
                              <span className="text-[10px] text-[var(--accent)] font-black">{currentLevel}</span>
                            </div>
                          </div>
                          
                          <div className={`mt-4 space-y-2 pt-3 ${isFirstSegment ? 'border-0 border-none' : 'border-t border-2 border-[var(--border)]'}`}>
                            {[1, 2, 3].map(level => {
                              const isUnlocked = currentLevel >= level;
                              if (isFirstSegment && level === 2) {
                                return (
                                  <div key={level} className="bg-[#b9ffe7] p-1 rounded-xl">
                                    <div className="p-2.5 rounded-xl flex gap-3 items-start bg-[#9ee3bc] border border-[#183a27]">
                                      {isUnlocked ? <Unlock size={14} className="text-[#183a27] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[#183a27] mt-0.5 shrink-0" />}
                                      <div className="flex flex-col">
                                        <span className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-[#183a27]">
                                          Channel Response
                                        </span>
                                        <span className="text-[11px] leading-relaxed text-[#183a27]">
                                          {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                              if (isFirstSegment && level === 1) {
                                return (
                                  <div key={level} className={`p-2.5 rounded-xl flex gap-3 items-start border-2 border-[#d4dae7] ${isUnlocked ? 'bg-[var(--accent)] text-[var(--surface)]' : 'bg-[var(--surface)] opacity-40'}`}>
                                    {isUnlocked ? <Unlock size={14} className="text-[#ffffff] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[#ffffff] mt-0.5 shrink-0" />}
                                    <div className="flex flex-col">
                                      <span className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-[#183a27]">
                                        Core Behavior
                                      </span>
                                      <p className="text-[11px] leading-relaxed text-[#183a27]">
                                        {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                      </p>
                                    </div>
                                  </div>
                                );
                              }
                              return (
                                <div key={level} className={`p-2.5 rounded-xl flex gap-3 items-start ${isUnlocked ? 'bg-[var(--accent)] text-[var(--surface)] border-2 border-[var(--border)] border-blue-500/20' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] opacity-40'}`}>
                                  {isUnlocked ? <Unlock size={14} className="text-[var(--accent)] mt-0.5 shrink-0" /> : <Lock size={14} className="text-[var(--ink-muted)] mt-0.5 shrink-0" />}
                                  <div className="flex flex-col">
                                    <span className={`text-[9px] font-bold uppercase tracking-wider mb-0.5 ${isUnlocked ? 'text-[var(--accent)]/70' : 'text-[var(--ink-muted)]'}`}>
                                      {level === 1 ? 'Core Behavior' : level === 2 ? 'Channel Response' : 'Seasonality & Mastery'}
                                    </span>
                                    <span className={`text-[11px] leading-relaxed ${isUnlocked ? 'text-blue-100' : 'text-[var(--ink-muted)]'}`}>
                                      {isUnlocked ? (item as any).insights[level] : 'Service this segment effectively to uncover deeper insights.'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TACTICS TAB */}
              {activeTab === 'Tactics' && (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Sub-tab Navigation */}
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActionsSubTab('focus_engine')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                          actionsSubTab === 'focus_engine'
                            ? 'bg-[var(--ink)] text-white shadow-sm'
                            : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <Zap size={14} className={actionsSubTab === 'focus_engine' ? 'text-amber-400' : 'text-amber-500'} />
                        <span>Zero-Cost & Focus Engine (MFP)</span>
                      </button>
                      <button
                        onClick={() => setActionsSubTab('classic_actions')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                          actionsSubTab === 'classic_actions'
                            ? 'bg-[var(--ink)] text-white shadow-sm'
                            : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <Briefcase size={14} />
                        <span>Classic Action Deck</span>
                      </button>
                    </div>

                    <span className="text-[10px] font-mono text-[var(--ink-muted)] hidden sm:inline-block">
                      {actionsSubTab === 'focus_engine' ? 'Manager Focus Allocation Mode' : 'General Task Selection Mode'}
                    </span>
                  </div>

                  {/* SUB-VIEW 1: ZERO-COST & MANAGER FOCUS ALLOCATION ENGINE */}
                  {actionsSubTab === 'focus_engine' && (
                    <ActionAllocationDashboard
                      actions={businessActions}
                      employees={actionEmployees}
                      systemTools={systemTools}
                      manager={managerProfile}
                      onUpdateAction={handleUpdateBusinessAction}
                      onUpdateTool={handleUpdateTool}
                      onHireFreelancer={handleHireFreelancer}
                      onUpdateManager={handleUpdateManagerProfile}
                      onExecuteCycle={handleExecuteFocusCycle}
                    />
                  )}

                  {/* SUB-VIEW 2: CLASSIC TASK ROSTER */}
                  {actionsSubTab === 'classic_actions' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-2">
                            <Zap size={16} /> Core Actions
                          </h3>
                          <p className="text-xs text-[var(--ink-muted)] mt-1">Select functional marketing tasks to execute this month.</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        {[...ACTIONS, ...gameState.advancedActions].map(item => {
                          const reqStats = (item as any).reqStats || {};
                          const missingStats = Object.entries(reqStats).map(([stat, reqValue]) => {
                            const current = effectiveStats[stat as keyof typeof effectiveStats] || 0;
                            if (current < (reqValue as number)) {
                              return `${stat.toUpperCase()} (${current}/${reqValue})`;
                            }
                            return null;
                          }).filter(Boolean);
                          
                          const isLocked = missingStats.length > 0;
                          const isSelected = selectedActions.includes(item.id);
                          const isAdvanced = gameState.advancedActions.some(a => a.id === item.id);
                          return (
                            <div 
                              key={item.id} 
                              onClick={() => {
                                if (!isLocked) {
                                  toggleSelection(item.id, selectedActions, setSelectedActions);
                                }
                              }}
                              className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 border-[var(--border)] transition-all ${isLocked ? 'opacity-50 cursor-not-allowed bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)]' : isSelected ? 'bg-emerald-600/20 border-emerald-500/50 cursor-pointer' : 'bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] hover:border-2 border-[var(--border)] cursor-pointer'}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className={`text-xs font-bold uppercase ${isLocked ? 'text-[var(--ink-muted)]' : isSelected ? 'text-[var(--accent-vivid)]' : 'text-[var(--ink)]'} flex items-center gap-2`}>
                                  {item.id === 'act_organic_social' && <img src={advertisingIconUrl} alt="Ad icon" className="w-4 h-4 rounded-full object-cover" />}
                                  {isLocked && <Lock size={12} />} {item.name} {isAdvanced && <span className="ml-2 bg-[var(--accent-soft)] text-[var(--ink)] text-amber-400 px-1.5 py-0.5 rounded text-[8px]">PRO</span>}
                                </h4>
                                <span className={`text-[10px] font-bold ${isLocked ? 'text-slate-600' : 'text-[var(--accent-vivid)]'}`}>${item.cost}/mo</span>
                              </div>
                              <p className="text-[11px] text-[var(--ink-muted)]">{item.desc}</p>
                              
                              {isLocked ? (
                                <div className="mt-3">
                                  <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider block mb-1">Requires higher stats:</span>
                                  <div className="flex gap-2 flex-wrap">
                                    {missingStats.map((miss, idx) => (
                                      <span key={idx} className="bg-rose-500/10 text-rose-400 border-2 border-[var(--border)] border-rose-500/20 px-1.5 py-0.5 rounded text-[8px] font-bold">
                                        {miss}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <p className="text-[10px] text-[var(--ink-muted)] mt-3 font-bold uppercase tracking-wider">Takes {item.baseHours} hours/mo</p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TOOLS TAB (EMBEDDED MULTI-ACTION AUTOMATION SUITES) */}
              {activeTab === 'Tools' && (
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="p-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-[var(--ink)] uppercase tracking-widest flex items-center gap-2">
                        <Wrench size={16} className="text-emerald-600" />
                        <span>Multi-Action Automation Suites & Tools</span>
                      </h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        These tools are locked by Manager Skill Level and provide compounding focus reductions and performance multipliers across multiple actions simultaneously.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('Tactics');
                        setActionsSubTab('focus_engine');
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--ink)] text-white hover:opacity-90 transition-all shrink-0 flex items-center gap-1.5"
                    >
                      <Zap size={13} className="text-amber-400" />
                      <span>Configure in Focus Engine</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {systemTools.map(item => {
                      const isLocked = item.requiredSkillLevel > managerProfile.skillLevel;
                      const isEquipped = item.unlocked;

                      return (
                        <div 
                          key={item.id} 
                          className={`p-4 rounded-2xl shadow-[0_8px_0_var(--border)] border-2 transition-all flex flex-col justify-between ${
                            isLocked 
                              ? 'opacity-60 bg-[var(--surface-muted)] border-dashed border-[var(--border)]' 
                              : isEquipped 
                              ? 'bg-emerald-500/10 border-emerald-500' 
                              : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xs font-black uppercase text-[var(--ink)] flex items-center gap-1.5">
                                  {isLocked && <Lock size={12} className="text-rose-500" />}
                                  <span>{item.name}</span>
                                </h4>
                                <span className="text-[10px] text-[var(--ink-muted)] font-mono block mt-0.5">
                                  ${item.monthlyCost} / mo
                                </span>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                                isLocked 
                                  ? 'bg-rose-500/15 text-rose-700' 
                                  : isEquipped 
                                  ? 'bg-emerald-600 text-white' 
                                  : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                              }`}>
                                {isLocked ? `Locked (Lvl ${item.requiredSkillLevel})` : isEquipped ? 'Equipped' : 'Available'}
                              </span>
                            </div>

                            <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">{item.description}</p>
                            
                            <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-800 pt-1">
                              <span className="font-bold">-{Math.round((1 - item.focusReductionMultiplier) * 100)}% Focus Hours</span>
                              <span>•</span>
                              <span className="font-bold">+{Math.round((item.performanceMultiplier - 1) * 100)}% Output Boost</span>
                            </div>

                            <div className="pt-2 border-t border-[var(--border)] text-[9px] text-[var(--ink-muted)]">
                              <span className="font-bold uppercase tracking-wider block mb-1">Impacts Multiple Actions ({item.targetActionIds.length}):</span>
                              <div className="flex flex-wrap gap-1">
                                {item.targetActionIds.map(actId => {
                                  const matchingAction = businessActions.find(a => a.id === actId);
                                  return (
                                    <span key={actId} className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-[8px]">
                                      {matchingAction ? matchingAction.title.split('(')[0].trim() : actId}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-2">
                            {isLocked ? (
                              <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                                <Lock size={12} />
                                <span>Unlocks at Manager Skill Level {item.requiredSkillLevel}</span>
                              </span>
                            ) : (
                              <button
                                onClick={() => handleUpdateTool({ ...item, unlocked: !item.unlocked })}
                                className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                                  isEquipped
                                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                                    : 'bg-emerald-500/15 text-emerald-900 border border-emerald-500/30 hover:bg-emerald-500/25'
                                }`}
                              >
                                {isEquipped ? '✓ Active Subscription' : `Equip Suite ($${item.monthlyCost}/mo)`}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              
              {/* REVIEW TAB */}
              {activeTab === 'Review' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Comprehensive Month-by-Month Analytics & Skill Gap Review Engine */}
                  <ReviewDashboard 
                    data={{
                      snapshots: reviewSnapshots,
                      actionLogs: reviewActionLogs,
                      identifiedSkillGaps: skillGaps
                    }}
                  />

                  {/* Resource Verification & CMO Briefing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest">Turn Resource Allocation</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          isUsingFocusHours 
                            ? 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/30' 
                            : 'bg-amber-500/15 text-amber-800 border border-amber-500/30'
                        }`}>
                          {isUsingFocusHours ? '● Focus Hours Active' : '○ Focus Hours Idle'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 pb-3 border-b border-[var(--border)]">
                        <div>
                          <div className="meta-label mb-1">Manager Focus Hours</div>
                          <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent-vivid)]">
                            {managerAllocatedFocusHours} / {managerTotalFocusHours}h
                          </div>
                          <div className="text-[10px] font-mono text-[var(--ink-muted)] mt-0.5">
                            {isUsingFocusHours ? `${focusUtilizationPct}% capacity deployed` : 'Not currently using focus hours'}
                          </div>
                        </div>
                        <div>
                          <div className="meta-label mb-1">Total Capital Cost</div>
                          <div className="text-[1.75rem] font-poppins font-extrabold text-[var(--accent)]">
                            ${currentCosts.toLocaleString()}
                          </div>
                          <div className="text-[10px] font-mono text-[var(--ink-muted)] mt-0.5">
                            Auto-deducted this turn
                          </div>
                        </div>
                      </div>

                      {/* Capital Cost Composition breakdown */}
                      <div className="pt-3 space-y-1.5 text-xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-1">
                          Capital Cost Composition:
                        </span>
                        <div className="flex items-center justify-between text-[11px] text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            <span>Investment in Tools & Suites:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.toolsCost.toLocaleString()}/mo</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                            <span>Team, Freelancers & Hires:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.talentCost.toLocaleString()}/mo</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[var(--ink)]">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span>Promotional Ads & Offers Budget:</span>
                          </span>
                          <span className="font-mono font-bold">${capitalBreakdown.promoAdsCost.toLocaleString()}/mo</span>
                        </div>
                      </div>
                    </div>

                    {lastResult ? (
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6">
                        <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] mb-2 tracking-widest">CMO Briefing</h4>
                        <div className="bg-[var(--bg)] rounded-xl p-4 border-2 border-[var(--border)]">
                          <p className="text-sm text-[var(--ink)] font-bold mb-2">{lastResult.cmo_briefing.monthly_goal}</p>
                          <p className="text-sm text-[var(--ink)] leading-relaxed mb-4">{lastResult.cmo_briefing.feedback_and_encouragement}</p>
                          <div className="bg-[var(--accent-soft)] p-3 rounded-lg border-2 border-[var(--border)] text-sm text-[var(--ink)]">
                            <span className="font-bold">Strategic Insight: </span>
                            {lastResult.cmo_briefing.strategic_insight}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[var(--surface)] border-2 border-[var(--border)] shadow-[0_8px_0_var(--border)] rounded-[20px] p-6 flex flex-col justify-center">
                        <h4 className="text-[10px] uppercase font-bold text-[var(--ink-muted)] mb-1 tracking-widest">CMO Directive</h4>
                        <p className="text-xs text-[var(--ink-muted)]">Run your turn simulation to unlock Elena Vance's monthly goal and strategic briefing.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            
      </main>

      {/* KPI Panel */}
      <aside className="bg-[var(--surface)] border-l-2 border-[var(--border)] p-6 flex flex-col gap-5 overflow-y-auto">
        <div className="flex items-center gap-3 bg-[var(--bg)] p-4 rounded-xl border-2 border-[var(--border)]">
          <img src={cmoAvatarUrl} alt="Elena Vance" className="w-12 h-12 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] object-cover" referrerPolicy="no-referrer" />
          <div className="flex flex-col">
            <div className="text-[0.85rem] font-extrabold text-[var(--ink)] leading-tight">Elena Vance</div>
            <div className="text-[0.6rem] font-bold uppercase text-[var(--accent)] leading-tight mt-1">Chief Marketing Officer</div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="p-4 rounded-2xl bg-[var(--accent-soft)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Budget</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">${gameState.budget.toLocaleString()}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Capital Cost</span>
              <span className={`text-[9px] font-mono font-bold ${isUsingFocusHours ? 'text-emerald-700' : 'text-amber-600'}`}>
                {isUsingFocusHours ? `${managerAllocatedFocusHours}h Focus` : '0h Focus'}
              </span>
            </div>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">
              ${currentCosts.toLocaleString()}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)]">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Stress Index</span>
            <span className={`text-[1.4rem] font-extrabold block leading-none mt-1 font-poppins ${gameState.stress > 70 ? 'text-rose-500' : 'text-[var(--ink)]'}`}>{gameState.stress}%</span>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg)] border-b-4 border-[var(--border)] relative group">
            <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block">Turn</span>
            <span className="text-[1.4rem] font-extrabold text-[var(--ink)] block leading-none mt-1 font-poppins">Month {gameState.turn} ({getSeasonalityInfo(gameState.turn).q})</span>
          </div>
        </div>

        {/* Growth & Performance Trend Line Chart with Custom Tooltip */}
        <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl p-4 shadow-[0_8px_0_var(--border)]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)] block tracking-wider">Performance Trend</span>
              <span className="text-[10px] text-[var(--ink-muted)] font-mono">Monthly Metrics</span>
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-[#429E69]">
                <span className="w-2 h-2 rounded-full bg-[#429E69]"></span> Rev
              </span>
              <span className="flex items-center gap-1 text-[#2563EB]">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span> CVR
              </span>
            </div>
          </div>
          
          <div className="h-32 w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(24, 58, 39, 0.08)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={{ stroke: 'rgba(24, 58, 39, 0.15)' }} 
                  tick={{ fontSize: 10, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                />
                <YAxis 
                  yAxisId="revenue"
                  orientation="left"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 9, fill: 'var(--ink-muted)', fontFamily: 'Space Mono, monospace' }}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`}
                />
                <YAxis 
                  yAxisId="conversionRate"
                  orientation="right"
                  hide={true}
                />
                <Tooltip 
                  content={<MonthlyMetricsTooltip />} 
                  cursor={{ stroke: 'rgba(24, 58, 39, 0.2)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
                />
                <Line 
                  yAxisId="revenue"
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue"
                  stroke="#429E69" 
                  strokeWidth={3} 
                  dot={{ r: 3.5, fill: '#429E69', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#429E69', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
                <Line 
                  yAxisId="conversionRate"
                  type="monotone" 
                  dataKey="conversionRate" 
                  name="Conversion Rate"
                  stroke="#2563EB" 
                  strokeWidth={2} 
                  strokeDasharray="4 3"
                  dot={{ r: 3.5, fill: '#2563EB', strokeWidth: 1.5, stroke: '#FFFFFF' }} 
                  activeDot={{ r: 6, fill: '#2563EB', stroke: '#FFFFFF', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#b9ffe7] border-2 border-[var(--border)] rounded-3xl p-6 mt-2 shadow-[0_8px_0_var(--border)]">
          <span className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">Quarterly Outlook</span>
          <p className="text-[0.75rem] mt-2 leading-relaxed text-[var(--ink-muted)]">
            <span className="font-bold text-[var(--ink)]">{getSeasonalityInfo(gameState.turn).q}: {getSeasonalityInfo(gameState.turn).label}</span><br/>
            Demand modifiers are active for this quarter based on business type.
          </p>
        </div>

        <button 
          onClick={handleSimulate}
          disabled={loading || !canSimulate}
          className="mt-auto bg-[var(--accent-vivid)] text-white border-none p-5 rounded-2xl font-poppins font-extrabold uppercase shadow-[0_6px_0_var(--ink)] transition-transform hover:translate-y-1 active:translate-y-2 active:shadow-[0_2px_0_var(--ink)] hover:shadow-[0_4px_0_var(--ink)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? 'Simulating...' : 'Run Simulation'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
        {simError && <div className="text-rose-500 font-bold text-xs p-2 bg-rose-100 rounded-lg mt-2">{simError}</div>}
      </aside>
    </div>
  );
}

