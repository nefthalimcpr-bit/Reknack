import React, { useState, useMemo } from 'react';
import { BusinessAction, Employee, ManagerProfile, SystemTool, ActionCategory } from '../types/zeroBasedTypes';
import { ActionExecutionEngine } from '../engines/actionExecutionEngine';
import { 
  Zap, 
  Users, 
  Wrench, 
  TrendingUp, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Award, 
  Activity,
  Layers,
  Clock,
  ArrowUpRight,
  UserCheck,
  UserPlus,
  Compass,
  Radio,
  Share2,
  Sliders,
  Target,
  DollarSign
} from 'lucide-react';

interface Props {
  actions: BusinessAction[];
  employees: Employee[];
  systemTools: SystemTool[];
  manager: ManagerProfile;
  onUpdateAction: (updatedAction: BusinessAction) => void;
  onUpdateTool: (updatedTool: SystemTool) => void;
  onHireFreelancer?: (employeeId: string) => void;
  onUpdateManager?: (updatedManager: ManagerProfile) => void;
  onExecuteCycle?: (summary: { totalRevenue: number; totalLeads: number; totalToolCost: number }) => void;
}

export const ActionAllocationDashboard: React.FC<Props> = ({
  actions,
  employees,
  systemTools,
  manager,
  onUpdateAction,
  onUpdateTool,
  onHireFreelancer,
  onUpdateManager,
  onExecuteCycle
}) => {
  const [selectedActionId, setSelectedActionId] = useState<string>(actions[0]?.id || '');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [adminSpecializationFilter, setAdminSpecializationFilter] = useState<'ALL' | 'HR' | 'FINANCE'>('ALL');
  const [marketingSpecializationFilter, setMarketingSpecializationFilter] = useState<'ALL' | 'CAMPAIGNS' | 'COMMUNITY' | 'SALES'>('ALL');
  const [stageFilter, setStageFilter] = useState<string>('ALL');
  const [showToolsDrawer, setShowToolsDrawer] = useState<boolean>(false);

  const activeAction = useMemo(() => {
    return actions.find(a => a.id === selectedActionId) || actions[0];
  }, [actions, selectedActionId]);

  // Separate Core Team vs Freelancers
  const coreTeam = useMemo(() => employees.filter(e => !e.isFreelancer), [employees]);
  const freelancers = useMemo(() => employees.filter(e => e.isFreelancer), [employees]);

  // Assigned employees for active action
  const assignedEmployees = useMemo(() => {
    return employees.filter(e => activeAction.assignedEmployeeIds.includes(e.id));
  }, [employees, activeAction]);

  // Active tools targeting this active action
  const toolsTargetingActiveAction = useMemo(() => {
    return systemTools.filter(t => 
      t.targetActionIds.includes(activeAction.id) || 
      (t.targetCategories && t.targetCategories.includes(activeAction.category))
    );
  }, [systemTools, activeAction]);

  // Effective Focus required dynamically
  const effectiveFocusNeeded = useMemo(() => {
    return ActionExecutionEngine.calculateEffectiveFocusRequired(
      activeAction,
      assignedEmployees,
      systemTools
    );
  }, [activeAction, assignedEmployees, systemTools]);

  // Overall portfolio summary
  const portfolioSummary = useMemo(() => {
    const totalAllocatedFocus = actions.reduce((acc, a) => acc + (a.allocatedManagerFocus || 0), 0);
    const unallocatedFocus = Math.max(0, manager.maxMonthlyFocusPoints - totalAllocatedFocus);

    const exec = ActionExecutionEngine.executeMonthlyActions(actions, employees, manager, systemTools);

    return {
      totalAllocatedFocus,
      unallocatedFocus,
      totalRevenue: exec.totalRevenue,
      totalLeads: exec.totalLeads,
      totalToolCost: exec.totalToolCost,
      totalFreelancerCost: exec.totalFreelancerCost,
      activeActionsCount: actions.filter(a => a.allocatedManagerFocus > 0 || a.assignedEmployeeIds.length > 0).length,
      activeToolsCount: systemTools.filter(t => t.unlocked).length
    };
  }, [actions, employees, manager, systemTools]);

  // Preview for active action
  const activePerformance = useMemo(() => {
    return ActionExecutionEngine.previewActionPerformance(
      activeAction,
      employees,
      manager,
      systemTools
    );
  }, [activeAction, employees, manager, systemTools]);

  const handleToggleTool = (tool: SystemTool) => {
    if (tool.requiredSkillLevel > manager.skillLevel) return;
    onUpdateTool({
      ...tool,
      unlocked: !tool.unlocked
    });
  };

  const handleToggleEmployee = (empId: string) => {
    const exists = activeAction.assignedEmployeeIds.includes(empId);
    const updatedEmpIds = exists
      ? activeAction.assignedEmployeeIds.filter(id => id !== empId)
      : [...activeAction.assignedEmployeeIds, empId];

    onUpdateAction({ ...activeAction, assignedEmployeeIds: updatedEmpIds });
  };

  const handleFocusChange = (val: number) => {
    onUpdateAction({ ...activeAction, allocatedManagerFocus: val });
  };

  const handleLevelUpManager = () => {
    if (!onUpdateManager) return;
    if (manager.skillLevel >= 10) return;
    onUpdateManager({
      ...manager,
      skillLevel: manager.skillLevel + 1,
      maxMonthlyFocusPoints: manager.maxMonthlyFocusPoints + 5,
      availableFocusPoints: manager.availableFocusPoints + 5
    });
  };

  const filteredActions = useMemo(() => {
    return actions.filter(a => {
      const matchCat = categoryFilter === 'ALL' || a.category === categoryFilter;
      const matchStage = stageFilter === 'ALL' || (a.funnelStages && a.funnelStages.includes(stageFilter as any));
      
      let matchAdmin = true;
      if (categoryFilter === 'ADMINISTRATION') {
        if (adminSpecializationFilter !== 'ALL') {
          matchAdmin = a.adminSpecialization === adminSpecializationFilter;
        }
      }

      let matchMarketing = true;
      if (categoryFilter === 'MARKETING') {
        if (marketingSpecializationFilter !== 'ALL') {
          matchMarketing = a.marketingSpecialization === marketingSpecializationFilter;
        }
      }

      return matchCat && matchStage && matchAdmin && matchMarketing;
    });
  }, [actions, categoryFilter, stageFilter, adminSpecializationFilter, marketingSpecializationFilter]);

  const categories: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: 'All Categories' },
    { id: 'MARKETING', label: 'Marketing & Community' },
    { id: 'OPERATIONS', label: 'Operations' },
    { id: 'ADMINISTRATION', label: 'Administration (HR & Finance)' }
  ];

  const stages: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: 'All Funnel Stages' },
    { id: 'AWARENESS', label: 'Awareness' },
    { id: 'NURTURE', label: 'Nurture' },
    { id: 'CONVERSION', label: 'Conversion' },
    { id: 'RETENTION', label: 'Retention' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* HEADER HERO BAR */}
      <div className="p-5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600">
              <Zap size={18} />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-[var(--ink)] font-poppins tracking-tight">
                Zero-Cost & Manager Focus Allocation Engine
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Unifying the Classic Action Deck, Multi-Action Automation Tools, Core Staff & On-Demand Sprint Freelancers.
              </p>
            </div>
          </div>
        </div>

        {/* Manager Capacity, Tools & Output Stats */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Skill Level Badge */}
          <div className="p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/15 text-blue-600 flex items-center justify-center font-extrabold text-sm">
              L{manager.skillLevel}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                Manager Skill
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[var(--ink)]">Level {manager.skillLevel}/10</span>
                {onUpdateManager && manager.skillLevel < 10 && (
                  <button
                    onClick={handleLevelUpManager}
                    className="text-[10px] px-2 py-0.5 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold transition-colors"
                  >
                    + Level Up
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Focus Points Tank */}
          <div className="p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-600 flex items-center justify-center font-extrabold text-sm">
              <Clock size={16} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                Focus Capacity (MFP)
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-amber-600 font-mono">
                  {portfolioSummary.totalAllocatedFocus} / {manager.maxMonthlyFocusPoints} MFP
                </span>
                <span className="text-[10px] text-[var(--ink-muted)]">
                  ({portfolioSummary.unallocatedFocus} free)
                </span>
              </div>
            </div>
          </div>

          {/* Multi-Action Tool Deck Toggle */}
          <button
            onClick={() => setShowToolsDrawer(!showToolsDrawer)}
            className={`p-3 rounded-xl border-2 transition-all flex items-center gap-3 text-left ${
              showToolsDrawer || portfolioSummary.activeToolsCount > 0
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800'
                : 'bg-[var(--bg)] border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink-muted)]'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-700 flex items-center justify-center font-extrabold text-sm">
              <Wrench size={16} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider block">
                Ecosystem Tools
              </span>
              <span className="text-xs font-black font-mono">
                {portfolioSummary.activeToolsCount} / {systemTools.length} Active
              </span>
            </div>
          </button>

          {/* Monthly Output */}
          <div className="p-3 bg-purple-500/10 border-2 border-purple-500/30 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-500/20 text-purple-700 flex items-center justify-center font-extrabold text-sm">
              <TrendingUp size={16} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-900 block">
                Projected Output
              </span>
              <div className="flex items-center gap-2 font-mono text-xs font-black text-purple-900">
                <span>+${portfolioSummary.totalRevenue.toLocaleString()}</span>
                <span>•</span>
                <span>+{portfolioSummary.totalLeads} Leads</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ECOSYSTEM TOOLS OVERVIEW DRAWER / ACCORDION */}
      {showToolsDrawer && (
        <div className="p-5 bg-gradient-to-r from-emerald-500/5 via-blue-500/5 to-purple-500/5 border-2 border-emerald-500/30 rounded-2xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <div className="flex items-center gap-2">
              <Wrench size={18} className="text-emerald-600" />
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)] font-poppins">
                  All Multi-Action Ecosystem Tools & Automation Suites
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">
                  These tools reduce focus hours and boost output across multiple marketing and operations actions simultaneously.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowToolsDrawer(false)}
              className="text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)] px-2.5 py-1 bg-[var(--surface)] border border-[var(--border)] rounded-lg"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {systemTools.map(tool => {
              const isLocked = tool.requiredSkillLevel > manager.skillLevel;
              const isTargetingActive = tool.targetActionIds.includes(activeAction.id);

              return (
                <div
                  key={tool.id}
                  className={`p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                    isLocked
                      ? 'bg-[var(--surface-muted)] border-dashed border-[var(--border)] opacity-65'
                      : tool.unlocked
                      ? 'bg-[var(--surface)] border-emerald-500 shadow-sm'
                      : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-[var(--ink)]">{tool.name}</span>
                        {isLocked && <Lock size={12} className="text-rose-500" />}
                        {isTargetingActive && (
                          <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-blue-500/15 text-blue-800">
                            Current Action Match
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono font-black text-[var(--ink)]">${tool.monthlyCost}/mo</span>
                    </div>

                    <p className="text-[11px] text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                      {tool.description}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <span className="text-emerald-600 font-bold">
                        -{Math.round((1 - tool.focusReductionMultiplier) * 100)}% Focus
                      </span>
                      <span>•</span>
                      <span className="text-purple-600 font-bold">
                        +{Math.round((tool.performanceMultiplier - 1) * 100)}% Output
                      </span>
                    </div>

                    <div className="pt-2 border-t border-[var(--border)] text-[9px] text-[var(--ink-muted)]">
                      <span className="font-bold uppercase tracking-wider block mb-0.5">Impacts Actions ({tool.targetActionIds.length}):</span>
                      <div className="flex flex-wrap gap-1">
                        {tool.targetActionIds.map(actId => {
                          const matchingAction = actions.find(a => a.id === actId);
                          return (
                            <span key={actId} className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-[8px]">
                              {matchingAction ? matchingAction.title.split('(')[0].trim() : actId}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2">
                    {isLocked ? (
                      <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                        <Lock size={11} /> Requires Skill Level {tool.requiredSkillLevel}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleToggleTool(tool)}
                        className={`w-full py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                          tool.unlocked
                            ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                            : 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/30 hover:bg-emerald-500/20'
                        }`}
                      >
                        {tool.unlocked ? (
                          <>
                            <CheckCircle2 size={13} />
                            <span>Active (${tool.monthlyCost}/mo)</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={13} />
                            <span>Equip Suite (${tool.monthlyCost}/mo)</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FILTER CONTROLS: CATEGORIES & FUNNEL STAGES */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setCategoryFilter(cat.id);
                  if (cat.id !== 'ADMINISTRATION') {
                    setAdminSpecializationFilter('ALL');
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  categoryFilter === cat.id
                    ? 'bg-[var(--ink)] text-white shadow-sm'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mr-1 hidden sm:inline">
              Funnel:
            </span>
            {stages.map(stg => (
              <button
                key={stg.id}
                onClick={() => setStageFilter(stg.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap ${
                  stageFilter === stg.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {stg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tailored Specialization Sub-Filter when in Administration */}
        {categoryFilter === 'ADMINISTRATION' && (
          <div className="flex items-center gap-2 p-2 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-in fade-in duration-200 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] px-1">
              Admin Discipline:
            </span>
            <button
              onClick={() => setAdminSpecializationFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                adminSpecializationFilter === 'ALL'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              All Administration (6)
            </button>
            <button
              onClick={() => setAdminSpecializationFilter('HR')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                adminSpecializationFilter === 'HR'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-[var(--bg)] text-rose-800 hover:bg-rose-500/10'
              }`}
            >
              <Users size={12} />
              <span>HR & Talent Tailored (3)</span>
            </button>
            <button
              onClick={() => setAdminSpecializationFilter('FINANCE')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                adminSpecializationFilter === 'FINANCE'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[var(--bg)] text-emerald-800 hover:bg-emerald-500/10'
              }`}
            >
              <TrendingUp size={12} />
              <span>Finance & Economics Tailored (3)</span>
            </button>
          </div>
        )}
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: ACTION ROSTER (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Action Catalog ({filteredActions.length} Actions)
            </span>
            <span className="text-[10px] text-[var(--ink-muted)]">
              Click to configure focus & tools
            </span>
          </div>

          <div className="space-y-3 max-h-[850px] overflow-y-auto pr-1">
            {filteredActions.map(action => {
              const isLocked = action.requiredManagerSkillLevel > manager.skillLevel;
              const isSelected = action.id === activeAction.id;
              const hasFocus = action.allocatedManagerFocus > 0;
              const staffCount = action.assignedEmployeeIds.length;
              const activeToolsForThis = systemTools.filter(
                t => t.unlocked && (t.targetActionIds.includes(action.id) || (t.targetCategories && t.targetCategories.includes(action.category)))
              );

              return (
                <div
                  key={action.id}
                  onClick={() => {
                    if (!isLocked) setSelectedActionId(action.id);
                  }}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    isLocked
                      ? 'opacity-60 bg-[var(--surface-muted)] border-dashed border-[var(--border)] cursor-not-allowed'
                      : isSelected
                      ? 'bg-[var(--surface)] border-blue-500 shadow-[0_6px_0_var(--border)] ring-1 ring-blue-500/30'
                      : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)] shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[var(--ink)] font-poppins">
                          {action.title}
                        </span>
                        {isLocked && <Lock size={12} className="text-rose-500 shrink-0" />}
                      </div>

                      {/* Funnel Stage & Specialization Badges */}
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-800 border border-blue-500/20">
                          {action.category}
                        </span>
                        {action.category === 'ADMINISTRATION' && action.adminSpecialization === 'HR' && (
                          <span className="text-[8px] font-bold px-1.5 py-0.2 rounded bg-rose-500/15 text-rose-800 border border-rose-500/30 flex items-center gap-1">
                            <Users size={9} /> HR & Talent
                          </span>
                        )}
                        {action.category === 'ADMINISTRATION' && action.adminSpecialization === 'FINANCE' && (
                          <span className="text-[8px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-800 border border-emerald-500/30 flex items-center gap-1">
                            <TrendingUp size={9} /> Finance
                          </span>
                        )}
                        {action.funnelStages?.map(stage => (
                          <span 
                            key={stage}
                            className={`text-[8px] font-bold px-1.5 py-0.2 rounded ${
                              stage === 'AWARENESS' ? 'bg-amber-500/15 text-amber-800' :
                              stage === 'NURTURE' ? 'bg-purple-500/15 text-purple-800' :
                              stage === 'CONVERSION' ? 'bg-emerald-500/15 text-emerald-800' :
                              'bg-indigo-500/15 text-indigo-800'
                            }`}
                          >
                            {stage}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        action.upfrontCost === 0
                          ? 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-800 border border-amber-500/20'
                      }`}>
                        {action.upfrontCost === 0 ? '$0/mo' : `$${action.upfrontCost}/mo`}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[var(--ink-muted)] line-clamp-2 leading-relaxed mb-2.5">
                    {action.description}
                  </p>

                  {/* Badges & Meta */}
                  {isLocked ? (
                    <div className="p-2 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center gap-1.5 text-[10px] font-bold text-rose-800">
                      <Lock size={11} />
                      <span>Unlocks at Manager Skill Level {action.requiredManagerSkillLevel} (Current: L{manager.skillLevel})</span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className={`px-1.5 py-0.5 rounded font-mono font-semibold ${
                          hasFocus ? 'bg-amber-500/15 text-amber-800 font-bold' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}>
                          {action.allocatedManagerFocus} MFP
                        </span>
                        <span className={`px-1.5 py-0.5 rounded font-mono font-semibold ${
                          staffCount > 0 ? 'bg-purple-500/15 text-purple-800 font-bold' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}>
                          {staffCount} Staff
                        </span>
                        {activeToolsForThis.length > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 font-mono font-semibold">
                            {activeToolsForThis.length} Tools Active
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-[var(--ink-muted)]">
                        Base: {action.baseFocusHoursRequired} MFP
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: ACTION TUNING STUDIO (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] space-y-5">
            
            {/* Active Action Headline */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-800 border border-blue-500/20">
                    {activeAction.category}
                  </span>
                  {activeAction.category === 'ADMINISTRATION' && activeAction.adminSpecialization === 'HR' && (
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-rose-500/15 text-rose-800 border border-rose-500/30 flex items-center gap-1">
                      <Users size={11} /> HR & Talent Tailored Action
                    </span>
                  )}
                  {activeAction.category === 'ADMINISTRATION' && activeAction.adminSpecialization === 'FINANCE' && (
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30 flex items-center gap-1">
                      <TrendingUp size={11} /> Finance & Economics Tailored Action
                    </span>
                  )}
                  {activeAction.funnelStages?.map(stg => (
                    <span key={stg} className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-500/15 text-purple-800">
                      {stg}
                    </span>
                  ))}
                  <h3 className="text-base font-extrabold text-[var(--ink)] font-poppins">
                    {activeAction.title}
                  </h3>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                  {activeAction.description}
                </p>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <span className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
                  Upfront Direct Cost
                </span>
                <span className="text-sm font-black text-[var(--ink)] font-mono">
                  {activeAction.upfrontCost === 0 ? '$0 / Zero-Cost' : `$${activeAction.upfrontCost}/mo`}
                </span>
              </div>
            </div>

            {/* EFFECTIVE FOCUS CALCULATION CALLOUT */}
            <div className="p-4 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Layers size={14} className="text-blue-600" />
                  <span>Effective Focus Points (MFP) Engine</span>
                </span>
                <span className="text-xs font-mono font-black text-blue-600">
                  Target Needed: {effectiveFocusNeeded} MFP
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-[9px] text-[var(--ink-muted)] uppercase block">Base Focus</span>
                  <span className="font-bold text-[var(--ink)]">{activeAction.baseFocusHoursRequired} MFP</span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-[9px] text-[var(--ink-muted)] uppercase block">Tool Automations</span>
                  <span className={`font-bold ${toolsTargetingActiveAction.some(t => t.unlocked) ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {toolsTargetingActiveAction.some(t => t.unlocked)
                      ? `${toolsTargetingActiveAction.filter(t => t.unlocked).length} Active`
                      : '0 Active'}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-[9px] text-[var(--ink-muted)] uppercase block">Delegation Offset</span>
                  <span className="font-bold text-purple-600">
                    -{Math.max(0, activeAction.baseFocusHoursRequired - effectiveFocusNeeded)} MFP
                  </span>
                </div>
              </div>

              {effectiveFocusNeeded === 0 ? (
                <div className="text-[11px] text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-lg flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
                  <span className="font-medium">
                    <strong>100% Automated & Delegated:</strong> This action runs autonomously with 0 personal Manager Focus Points!
                  </span>
                </div>
              ) : (
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Allocate <strong className="text-[var(--ink)] font-mono">{effectiveFocusNeeded} MFP</strong> to maximize operational yield, or delegate aligned staff/contractors below to absorb this focus.
                </p>
              )}
            </div>

            {/* MANAGER FOCUS SLIDER */}
            <div className="p-4 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Clock size={14} className="text-amber-500" />
                  <span>Allocate Personal Manager Focus:</span>
                </span>
                <span className="font-mono text-sm font-black text-amber-600">
                  {activeAction.allocatedManagerFocus} MFP
                </span>
              </div>

              <input
                type="range"
                min="0"
                max={Math.min(manager.maxMonthlyFocusPoints, activeAction.allocatedManagerFocus + portfolioSummary.unallocatedFocus)}
                value={activeAction.allocatedManagerFocus}
                onChange={e => handleFocusChange(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[10px] text-[var(--ink-muted)] font-mono">
                <span>0 MFP</span>
                <span className="font-bold text-blue-600">Target: {effectiveFocusNeeded} MFP</span>
                <span>Max Available: {activeAction.allocatedManagerFocus + portfolioSummary.unallocatedFocus} MFP</span>
              </div>
            </div>

            {/* EMBEDDED ECOSYSTEM TOOLS IMPACTING THIS ACTION */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
                    <Wrench size={14} className="text-emerald-600" />
                    <span>Multi-Action Tool Upgrades For This Action ({toolsTargetingActiveAction.length})</span>
                  </h4>
                  <p className="text-[10px] text-[var(--ink-muted)]">
                    Equipping these tools accelerates this action AND other linked campaigns simultaneously.
                  </p>
                </div>
                <button
                  onClick={() => setShowToolsDrawer(true)}
                  className="text-[10px] font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <span>View All Tools</span>
                  <ArrowUpRight size={11} />
                </button>
              </div>

              {toolsTargetingActiveAction.length === 0 ? (
                <div className="p-3 bg-[var(--surface-muted)] border border-[var(--border)] rounded-xl text-xs text-[var(--ink-muted)]">
                  No automated tools currently target this specific action.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {toolsTargetingActiveAction.map(tool => {
                    const isLocked = tool.requiredSkillLevel > manager.skillLevel;
                    return (
                      <div
                        key={tool.id}
                        className={`p-3 rounded-xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          isLocked
                            ? 'bg-[var(--surface-muted)] border-dashed border-[var(--border)] opacity-60'
                            : tool.unlocked
                            ? 'bg-emerald-500/10 border-emerald-500/50 shadow-sm'
                            : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--ink)]">{tool.name}</span>
                            {isLocked && <Lock size={12} className="text-rose-500" />}
                            <span className="text-[10px] font-mono font-bold text-[var(--ink)]">${tool.monthlyCost}/mo</span>
                          </div>
                          <p className="text-[10px] text-[var(--ink-muted)] line-clamp-1">
                            {tool.description}
                          </p>
                          <div className="flex items-center gap-2 text-[9px] font-mono text-emerald-800">
                            <span>-{Math.round((1 - tool.focusReductionMultiplier) * 100)}% Focus Relief</span>
                            <span>•</span>
                            <span>+{Math.round((tool.performanceMultiplier - 1) * 100)}% Performance Boost</span>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {isLocked ? (
                            <span className="text-[9px] font-bold text-rose-600 flex items-center gap-1">
                              <Lock size={10} /> Needs Level {tool.requiredSkillLevel}
                            </span>
                          ) : (
                            <button
                              onClick={() => handleToggleTool(tool)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                                tool.unlocked
                                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                                  : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-900 border border-emerald-500/30'
                              }`}
                            >
                              {tool.unlocked ? (
                                <>
                                  <CheckCircle2 size={12} />
                                  <span>Active</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles size={12} />
                                  <span>Upgrade (${tool.monthlyCost}/mo)</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* STAFF DELEGATION & SKILL ALIGNMENT */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
                    <Users size={14} className="text-purple-600" />
                    <span>Staff Delegation & Skill Alignment</span>
                  </h4>
                  <p className="text-[10px] text-[var(--ink-muted)]">
                    Skill matches grant +25% efficiency; preference matches grant +15% morale bonus.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-purple-600 font-bold">
                  {assignedEmployees.length} Assigned
                </span>
              </div>

              {/* SECTION A: PERMANENT CORE ACTIVE TEAM */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                  Core Active Team (Salaried)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {coreTeam.map(emp => {
                    const isAssigned = activeAction.assignedEmployeeIds.includes(emp.id);
                    const isSkillMatch = emp.primarySkill === activeAction.category;
                    const isSpecializationMatch = activeAction.category === 'ADMINISTRATION' &&
                      activeAction.adminSpecialization &&
                      emp.adminSpecialization === activeAction.adminSpecialization;
                    const isPrefMatch = emp.preferenceCategory === activeAction.category;

                    return (
                      <div
                        key={emp.id}
                        onClick={() => handleToggleEmployee(emp.id)}
                        className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-left ${
                          isAssigned
                            ? 'bg-purple-500/10 border-purple-500/50 shadow-sm'
                            : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <span className="text-xs font-bold text-[var(--ink)] block">
                              {emp.name}
                            </span>
                            <span className="text-[10px] text-[var(--ink-muted)] block">
                              {emp.role}
                            </span>
                            {emp.adminSpecialization && (
                              <span className="text-[9px] font-bold text-purple-700 block mt-0.5">
                                Tailored: {emp.adminSpecialization === 'HR' ? 'HR & Talent' : 'Finance & Economics'}
                              </span>
                            )}
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                            isAssigned ? 'bg-purple-600 text-white' : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)]'
                          }`}>
                            {isAssigned ? '✓ Assigned' : '+ Delegate'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-[var(--ink-muted)] mt-2 pt-1.5 border-t border-[var(--border)]">
                          <span className="font-mono">{emp.assignedHours}h / {emp.availableHours}h</span>
                          <div className="flex gap-1 flex-wrap">
                            {isSpecializationMatch ? (
                              <span className="px-1.5 py-0.2 rounded bg-purple-600 text-white font-bold text-[9px]">
                                ★ {activeAction.adminSpecialization} Specialist (+45%)
                              </span>
                            ) : isSkillMatch ? (
                              <span className="px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-800 font-bold text-[9px]">
                                ★ Admin Match (+20%)
                              </span>
                            ) : null}
                            {isPrefMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-800 font-bold text-[9px]">
                                ♥ Pref +15%
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION B: ON-DEMAND FREELANCERS & CONTRACTORS */}
              <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                      On-Demand Freelancers & Contractors (1-Month Deals)
                    </span>
                    <p className="text-[10px] text-[var(--ink-muted)]">
                      Hire on a monthly basis to inject specialist hours into campaigns and unlock rapid execution.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {freelancers.map(free => {
                    const isContracted = free.isContractActive;
                    const isAssigned = activeAction.assignedEmployeeIds.includes(free.id);
                    const isSkillMatch = free.primarySkill === activeAction.category;
                    const isSpecializationMatch = activeAction.category === 'ADMINISTRATION' &&
                      activeAction.adminSpecialization &&
                      free.adminSpecialization === activeAction.adminSpecialization;
                    const isPrefMatch = free.preferenceCategory === activeAction.category;

                    return (
                      <div
                        key={free.id}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          isAssigned
                            ? 'bg-purple-500/10 border-purple-500/50 shadow-sm'
                            : isContracted
                            ? 'bg-[var(--surface)] border-[var(--border)]'
                            : 'bg-[var(--surface-muted)] border-dashed border-[var(--border)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <span className="text-xs font-bold text-[var(--ink)] block">
                              {free.name}
                            </span>
                            <span className="text-[10px] text-[var(--ink-muted)] block">
                              {free.role} • ${free.monthlyContractCost}/mo
                            </span>
                            {free.adminSpecialization && (
                              <span className="text-[9px] font-bold text-purple-700 block mt-0.5">
                                Tailored: {free.adminSpecialization === 'HR' ? 'HR & Talent' : 'Finance & Economics'}
                              </span>
                            )}
                          </div>

                          {isContracted ? (
                            <button
                              onClick={() => handleToggleEmployee(free.id)}
                              className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-colors ${
                                isAssigned 
                                  ? 'bg-purple-600 text-white' 
                                  : 'bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:bg-purple-50'
                              }`}
                            >
                              {isAssigned ? '✓ Assigned' : '+ Delegate'}
                            </button>
                          ) : (
                            <button
                              onClick={() => onHireFreelancer && onHireFreelancer(free.id)}
                              className="px-2 py-1 rounded text-[9px] font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 flex items-center gap-1 shadow-sm transition-colors"
                            >
                              <UserPlus size={11} />
                              <span>Hire (${free.monthlyContractCost})</span>
                            </button>
                          )}
                        </div>

                        <p className="text-[10px] text-[var(--ink-muted)] line-clamp-1 mb-1">
                          {free.desc}
                        </p>

                        <div className="flex items-center justify-between text-[10px] text-[var(--ink-muted)] pt-1.5 border-t border-[var(--border)]">
                          <span className="font-mono">
                            {isContracted ? '20h Available' : 'Available for hire'}
                          </span>
                          <div className="flex gap-1 flex-wrap">
                            {isSpecializationMatch ? (
                              <span className="px-1.5 py-0.2 rounded bg-purple-600 text-white font-bold text-[9px]">
                                ★ {activeAction.adminSpecialization} Specialist (+45%)
                              </span>
                            ) : isSkillMatch ? (
                              <span className="px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-800 font-bold text-[9px]">
                                ★ Admin Match (+20%)
                              </span>
                            ) : null}
                            {isPrefMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-800 font-bold text-[9px]">
                                ♥ Pref +15%
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* LIVE PREVIEW PERFORMANCE OUTPUT */}
            <div className="p-4 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-emerald-500/10 border-2 border-blue-500/30 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Activity size={14} className="text-blue-600" />
                  <span>Action Projected Output Metrics</span>
                </span>
                <span className="text-xs font-mono font-bold text-blue-800">
                  Efficiency: {activePerformance.efficiencyScore}%
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-[9px] font-bold text-[var(--ink-muted)] uppercase block">Revenue Output</span>
                  <span className="text-sm font-black font-mono text-emerald-600">
                    +${activePerformance.revenueGenerated.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-[9px] font-bold text-[var(--ink-muted)] uppercase block">Leads / Deals</span>
                  <span className="text-sm font-black font-mono text-blue-600">
                    +{activePerformance.leadsGenerated}
                  </span>
                </div>
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-[9px] font-bold text-[var(--ink-muted)] uppercase block">
                    {activePerformance.awarenessReach ? 'Awareness Reach' : 'Execution Score'}
                  </span>
                  <span className="text-sm font-black font-mono text-purple-600">
                    {activePerformance.awarenessReach 
                      ? `${activePerformance.awarenessReach.toLocaleString()} Views` 
                      : `${activePerformance.efficiencyScore}/100`}
                  </span>
                </div>
              </div>
            </div>

            {/* EXECUTE CYCLE BUTTON */}
            {onExecuteCycle && (
              <button
                onClick={() => onExecuteCycle({
                  totalRevenue: portfolioSummary.totalRevenue,
                  totalLeads: portfolioSummary.totalLeads,
                  totalToolCost: portfolioSummary.totalToolCost + portfolioSummary.totalFreelancerCost
                })}
                className="w-full py-3 bg-[var(--ink)] hover:opacity-90 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Commit & Execute Monthly Action Focus</span>
                <ArrowUpRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
