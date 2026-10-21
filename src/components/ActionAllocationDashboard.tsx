import React, { useState, useMemo } from 'react';
import { BusinessAction, Employee, ManagerProfile, SystemTool, ActionCategory } from '../types/zeroBasedTypes';
import { ActionExecutionEngine, calculateFreedFocusCredit, checkEmployeeAllocation } from '../engines/actionExecutionEngine';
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
  DollarSign,
  AlertCircle,
  Heart
} from 'lucide-react';

interface Props {
  actions: BusinessAction[];
  employees: Employee[];
  systemTools: SystemTool[];
  manager: ManagerProfile;
  isSimplifiedMode?: boolean;
  wellnessLevel?: number;
  onUpdateWellnessLevel?: (level: number) => void;
  wellnessCost?: number;
  teamSize?: number;
  onNavigateTab?: (tab: string) => void;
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
  isSimplifiedMode = true,
  wellnessLevel = 0,
  onUpdateWellnessLevel,
  wellnessCost = 0,
  teamSize = 1,
  onNavigateTab,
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
  const [showToolsDrawer, setShowToolsDrawer] = useState<boolean>(false);

  const activeAction = useMemo(() => {
    return actions.find(a => a.id === selectedActionId) || actions[0];
  }, [actions, selectedActionId]);

  // Separate Core Team vs Freelancers
  const coreTeam = useMemo(() => employees.filter(e => !e.isFreelancer), [employees]);
  const freelancers = useMemo(() => employees.filter(e => e.isFreelancer), [employees]);

  // Matching Freelancers strictly relevant to active tactic
  const matchingFreelancers = useMemo(() => {
    return freelancers.filter(free => {
      const actId = activeAction.id.toLowerCase();
      const actName = (activeAction.name || '').toLowerCase();
      const actDesc = (activeAction.desc || '').toLowerCase();
      const cat = activeAction.category;

      // Video creator: exclude for email sequences, direct messaging, B2B inbound, operations, admin
      if (free.id === 'tm_video_creator') {
        if (
          actId.includes('email') || 
          actId.includes('direct_message') || 
          actId.includes('b2b_inbound') || 
          actId.includes('crm') || 
          cat === 'OPERATIONS' || 
          cat === 'ADMINISTRATION'
        ) {
          return false;
        }
        return (
          actId.includes('short_form') || 
          actId.includes('video') || 
          actId.includes('podcast') || 
          actId.includes('creative') || 
          actName.includes('video') || 
          actDesc.includes('video') || 
          actDesc.includes('visual')
        );
      }

      if (free.id === 'tm_growth_eng') {
        if (actId.includes('video') || actId.includes('short_form') || actId.includes('podcast')) return false;
        return (
          cat === 'OPERATIONS' || 
          actId.includes('autom') || 
          actId.includes('email') || 
          actId.includes('tracking') || 
          actId.includes('crm') || 
          actDesc.includes('automation') || 
          actDesc.includes('pipeline') || 
          actDesc.includes('backend')
        );
      }

      if (free.id === 'tm_copywriter') {
        if (cat === 'OPERATIONS' && !actId.includes('email') && !actId.includes('copy')) return false;
        return (
          actId.includes('email') || 
          actId.includes('copy') || 
          actId.includes('direct_message') || 
          actId.includes('lead_magnet') || 
          actId.includes('landing') || 
          actDesc.includes('copy') || 
          actDesc.includes('messaging') || 
          actDesc.includes('content')
        );
      }

      if (free.id === 'tm_sales_closer') {
        return (
          actId.includes('sales') || 
          actId.includes('closer') || 
          actId.includes('b2b') || 
          actId.includes('inbound') || 
          actId.includes('direct_message') || 
          actDesc.includes('sales') || 
          actDesc.includes('demo') || 
          actDesc.includes('closing')
        );
      }

      if (free.id === 'tm_strategist') {
        return (
          cat === 'ADMINISTRATION' || 
          actId.includes('strat') || 
          actId.includes('pricing') || 
          actId.includes('audit') || 
          actDesc.includes('strategy') || 
          actDesc.includes('economics')
        );
      }

      return free.primarySkill === activeAction.category;
    });
  }, [freelancers, activeAction]);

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

  // Tool Synergy Cascades: Freed Manager Focus Points calculated from active tools
  const freedFocusFromTools = useMemo(() => {
    return calculateFreedFocusCredit(actions, systemTools, employees);
  }, [actions, systemTools, employees]);

  // Overall portfolio summary
  const portfolioSummary = useMemo(() => {
    const totalAllocatedFocus = actions.reduce((acc, a) => acc + (a.allocatedManagerFocus || 0), 0);
    // Tool Synergy Cascades: Freed focus credited back to player's available pool before validation
    const effectiveMaxFocus = manager.maxMonthlyFocusPoints + freedFocusFromTools;
    const unallocatedFocus = Math.max(0, effectiveMaxFocus - totalAllocatedFocus);

    const exec = ActionExecutionEngine.executeMonthlyActions(actions, employees, manager, systemTools);

    return {
      totalAllocatedFocus,
      effectiveMaxFocus,
      freedFocusFromTools,
      unallocatedFocus,
      totalRevenue: exec.totalRevenue,
      totalLeads: exec.totalLeads,
      totalToolCost: exec.totalToolCost,
      totalFreelancerCost: exec.totalFreelancerCost,
      activeActionsCount: actions.filter(a => (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds && a.assignedEmployeeIds.length > 0)).length,
      activeToolsCount: systemTools.filter(t => t.unlocked).length
    };
  }, [actions, employees, manager, systemTools, freedFocusFromTools]);

  // Preview for active action
  const activePerformance = useMemo(() => {
    return ActionExecutionEngine.previewActionPerformance(
      activeAction,
      employees,
      manager,
      systemTools
    );
  }, [activeAction, employees, manager, systemTools]);

  // Restriction helpers: only Marketing & Community tactics and tools can be activated
  const isMarketingAction = (action: BusinessAction) => {
    return action.category === 'MARKETING';
  };

  const isMarketingTool = (tool: SystemTool) => {
    if (tool.targetCategories && tool.targetCategories.includes('MARKETING')) return true;
    return tool.targetActionIds.some(actId => {
      const act = actions.find(a => a.id === actId);
      return act && act.category === 'MARKETING';
    });
  };

  const handleToggleTool = (tool: SystemTool) => {
    if (!isMarketingTool(tool)) return;
    if (tool.requiredSkillLevel > manager.skillLevel) return;
    onUpdateTool({
      ...tool,
      unlocked: !tool.unlocked
    });
  };

  const handleToggleEmployee = (empId: string) => {
    const emp = employees.find(e => e.id === empId);
    if (!emp) return;
    // Core team constraint: only Elena Vance can be used. David Kim and other core staff are locked!
    if (!emp.isFreelancer && emp.name !== 'Elena Vance') {
      return;
    }
    const exists = activeAction.assignedEmployeeIds.includes(empId);
    const updatedEmpIds = exists
      ? activeAction.assignedEmployeeIds.filter(id => id !== empId)
      : [...activeAction.assignedEmployeeIds, empId];

    onUpdateAction({ 
      ...activeAction, 
      assignedEmployeeIds: updatedEmpIds,
      assignedStaffId: updatedEmpIds[0]
    });
  };

  const handleFocusChange = (val: number) => {
    if (!isMarketingAction(activeAction)) return;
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

      return matchCat && matchAdmin && matchMarketing;
    });
  }, [actions, categoryFilter, adminSpecializationFilter, marketingSpecializationFilter]);

  const categories: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: 'All Categories' },
    { id: 'MARKETING', label: 'Marketing & Community' },
    { id: 'OPERATIONS', label: 'Operations' },
    { id: 'ADMINISTRATION', label: 'Administration (HR & Finance)' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* HEADER HERO BAR */}
      <div className="p-5 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_6px_0_var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[#183A27]">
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
            <div className="w-9 h-9 rounded-lg bg-[#E0F4ED] text-[#183A27] flex items-center justify-center font-extrabold text-sm border border-[#429E69]/20">
              L{manager.skillLevel}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                Manager Skill
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[var(--ink)]">Level {manager.skillLevel}/10</span>
                {onUpdateManager && manager.skillLevel < 10 && (
                  <button
                    onClick={handleLevelUpManager}
                    className="text-xs px-2 py-0.5 bg-[var(--accent)] hover:bg-[#2D6A4F] text-white rounded font-bold transition-colors shadow-2xs"
                  >
                    + Level Up
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Focus Points Tank */}
          <div className="p-3 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#E0F4ED] text-[#183A27] flex items-center justify-center font-extrabold text-sm border border-[#429E69]/20">
              <Clock size={16} />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                Focus Capacity (MFP)
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#183A27] font-mono">
                  {portfolioSummary.totalAllocatedFocus} / {portfolioSummary.effectiveMaxFocus} MFP
                </span>
                <span className="text-xs text-[var(--ink-muted)]">
                  ({portfolioSummary.unallocatedFocus} free)
                </span>
              </div>
              {portfolioSummary.freedFocusFromTools > 0 && (
                <span className="text-xs font-bold text-[var(--accent)] block">
                  +{portfolioSummary.freedFocusFromTools} MFP tool synergy credited
                </span>
              )}
            </div>
          </div>

          {/* Multi-Action Tool Deck Toggle */}
          <button
            onClick={() => setShowToolsDrawer(!showToolsDrawer)}
            className={`p-3 rounded-xl border-2 transition-all flex items-center gap-3 text-left ${
              showToolsDrawer || portfolioSummary.activeToolsCount > 0
                ? 'bg-[#E0F4ED] border-[#429E69] text-[#183A27]'
                : 'bg-[var(--bg)] border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink-muted)]'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center font-extrabold text-sm shadow-2xs">
              <Wrench size={16} />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider block">
                Ecosystem Tools
              </span>
              <span className="text-xs font-black font-mono">
                {portfolioSummary.activeToolsCount} / {systemTools.length} Active
              </span>
            </div>
          </button>

          {/* Monthly Output */}
          <div className="p-3 bg-[#E0F4ED] border-2 border-[#429E69]/30 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center font-extrabold text-sm shadow-2xs">
              <TrendingUp size={16} />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#183A27] block">
                Projected Output
              </span>
              <div className="flex items-center gap-2 font-mono text-xs font-black text-[#183A27]">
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
              const isMktgTool = isMarketingTool(tool);

              return (
                <div
                  key={tool.id}
                  className={`p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                    !isMktgTool
                      ? 'opacity-40 grayscale-[40%] bg-slate-100 border-dashed border-slate-300'
                      : isLocked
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
                        {isLocked && <Lock size={12} className="text-[#183A27]" />}
                        {isTargetingActive && (
                          <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                            Current Action Match
                          </span>
                        )}
                        {!isMktgTool && (
                          <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-[#E1E7E4] text-[#183A27]">
                            Ops/Admin Tool (Locked)
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono font-black text-[var(--ink)]">${tool.monthlyCost}/mo</span>
                    </div>

                    <p className="text-xs text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                      {tool.description}
                    </p>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-[var(--accent)] font-bold">
                        -{Math.round((1 - tool.focusReductionMultiplier) * 100)}% Focus
                      </span>
                      <span>•</span>
                      <span className="text-[#183A27] font-bold">
                        +{Math.round((tool.performanceMultiplier - 1) * 100)}% Output
                      </span>
                    </div>

                    <div className="pt-2 border-t border-[var(--border)] text-xs text-[var(--ink-muted)]">
                      <span className="font-bold uppercase tracking-wider block mb-0.5">Impacts Actions ({tool.targetActionIds.length}):</span>
                      <div className="flex flex-wrap gap-1">
                        {tool.targetActionIds.map(actId => {
                          const matchingAction = actions.find(a => a.id === actId);
                          return (
                            <span key={actId} className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-xs">
                              {matchingAction ? matchingAction.title.split('(')[0].trim() : actId}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2">
                    {!isMktgTool ? (
                      <span className="text-xs font-bold text-[#183A27]/60 flex items-center gap-1">
                        <Lock size={11} /> Inaccessible (Marketing & Community Only)
                      </span>
                    ) : isLocked ? (
                      <span className="text-xs font-bold text-[#183A27] flex items-center gap-1">
                        <Lock size={11} /> Requires Skill Level {tool.requiredSkillLevel}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleToggleTool(tool)}
                        className={`w-full py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                          tool.unlocked
                            ? 'bg-[var(--accent)] text-white shadow-xs hover:bg-[#2D6A4F]'
                            : 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 hover:bg-[#E0F4ED]/80'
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

      {/* TEAM WELLNESS FOCUS TACTIC */}
      {onUpdateWellnessLevel && (
        <div className="p-4 bg-[var(--surface)] rounded-2xl border-2 border-[var(--border)] shadow-[0_6px_0_var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center justify-center text-[#183A27] shrink-0">
              <Heart size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                  Team Wellness & Recovery Tactic
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-[var(--accent-soft)] text-[var(--ink)]">
                  Tier {wellnessLevel} Active
                </span>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Allocate focus hours to prevent employee burnout. Relieves <strong className="text-[var(--accent)]">-{wellnessLevel * 15}% Team Stress</strong> across all {teamSize} team members. Cost: <strong className="text-[#183A27]">{wellnessCost} hrs</strong>.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => onUpdateWellnessLevel(Math.max(0, wellnessLevel - 1))}
              className="w-8 h-8 rounded-xl bg-[var(--surface)] border border-[var(--border)] font-bold text-sm flex items-center justify-center hover:bg-[var(--accent-soft)] text-[var(--ink)] transition-colors shadow-2xs"
              title="Decrease Wellness Allocation"
            >
              -
            </button>
            <span className="w-8 text-center font-mono font-bold text-xs text-[var(--ink)]">
              {wellnessLevel}
            </span>
            <button
              onClick={() => onUpdateWellnessLevel(wellnessLevel + 1)}
              className="w-8 h-8 rounded-xl bg-[var(--surface)] border border-[var(--border)] font-bold text-sm flex items-center justify-center hover:bg-[var(--accent-soft)] text-[var(--ink)] transition-colors shadow-2xs"
              title="Increase Wellness Allocation"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* FILTER CONTROLS: CATEGORIES */}
      <div className="space-y-2.5">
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

        {/* Tailored Specialization Sub-Filter when in Administration */}
        {categoryFilter === 'ADMINISTRATION' && (
          <div className="flex items-center gap-2 p-2 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-in fade-in duration-200 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] px-1">
              Admin Discipline:
            </span>
            <button
              onClick={() => setAdminSpecializationFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                adminSpecializationFilter === 'ALL'
                  ? 'bg-[var(--accent)] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              All Administration (6)
            </button>
            <button
              onClick={() => setAdminSpecializationFilter('HR')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                adminSpecializationFilter === 'HR'
                  ? 'bg-[#183A27] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[#183A27] hover:bg-[#E0F4ED]'
              }`}
            >
              <Users size={12} />
              <span>HR & Talent Tailored (3)</span>
            </button>
            <button
              onClick={() => setAdminSpecializationFilter('FINANCE')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                adminSpecializationFilter === 'FINANCE'
                  ? 'bg-[#2D6A4F] text-white shadow-xs'
                  : 'bg-[var(--bg)] text-[#2D6A4F] hover:bg-[#E0F4ED]'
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
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Action Catalog ({filteredActions.length} Actions)
            </span>
            <span className="text-xs text-[var(--ink-muted)]">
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

              const isMarketing = isMarketingAction(action);

              return (
                <div
                  key={action.id}
                  onClick={() => {
                    if (!isLocked) setSelectedActionId(action.id);
                  }}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    !isMarketing
                      ? 'opacity-40 grayscale-[35%] bg-slate-100/90 border-dashed border-slate-300'
                      : isLocked
                      ? 'opacity-60 bg-[var(--surface-muted)] border-dashed border-[var(--border)] cursor-not-allowed'
                      : isSelected
                      ? 'bg-[var(--surface)] border-[#429E69] shadow-[0_6px_0_var(--border)] ring-1 ring-[#429E69]/30'
                      : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--ink-muted)] shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[var(--ink)] font-poppins">
                          {action.title}
                        </span>
                        {isLocked && <Lock size={12} className="text-[#183A27] shrink-0" />}
                      </div>

                      {/* Funnel Stage & Specialization Badges */}
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
                          {action.category}
                        </span>
                        {action.category === 'ADMINISTRATION' && action.adminSpecialization === 'HR' && (
                          <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 flex items-center gap-1">
                            <Users size={9} /> HR & Talent
                          </span>
                        )}
                        {action.category === 'ADMINISTRATION' && action.adminSpecialization === 'FINANCE' && (
                          <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#2D6A4F] border border-[#429E69]/30 flex items-center gap-1">
                            <TrendingUp size={9} /> Finance
                          </span>
                        )}
                        {action.funnelStages?.map(stage => (
                          <span 
                            key={stage}
                            className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                              stage === 'AWARENESS' ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' :
                              stage === 'NURTURE' ? 'bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]' :
                              stage === 'CONVERSION' ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30' :
                              'bg-[#E1E7E4] text-[#183A27]'
                            }`}
                          >
                            {stage}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                        action.upfrontCost === 0
                          ? 'bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20'
                          : 'bg-[#F2FBF8] text-[#2D6A4F] border border-[#E1E7E4]'
                      }`}>
                        {action.upfrontCost === 0 ? '$0/mo' : `$${action.upfrontCost}/mo`}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--ink-muted)] line-clamp-2 leading-relaxed mb-2.5">
                    {action.description}
                  </p>

                  {!isMarketing && (
                    <div className="p-2 bg-slate-200/90 border border-slate-300 rounded-lg flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                      <Lock size={11} className="text-slate-500 shrink-0" />
                      <span>Locked: Operations & Admin tactics inaccessible in this phase (Marketing & Community only)</span>
                    </div>
                  )}

                  {/* Badges & Meta */}
                  {isLocked ? (
                    <div className="p-2 bg-[#E0F4ED] border border-[#429E69]/30 rounded-lg flex items-center gap-1.5 text-xs font-bold text-[#183A27]">
                      <Lock size={11} />
                      <span>Unlocks at Manager Skill Level {action.requiredManagerSkillLevel} (Current: L{manager.skillLevel})</span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className={`px-1.5 py-0.5 rounded font-mono font-semibold ${
                          hasFocus ? 'bg-[#E0F4ED] text-[#183A27] font-bold border border-[#429E69]/20' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}>
                          {action.allocatedManagerFocus} MFP
                        </span>
                        <span className={`px-1.5 py-0.5 rounded font-mono font-semibold ${
                          staffCount > 0 ? 'bg-[#E0F4ED] text-[#2D6A4F] font-bold border border-[#429E69]/20' : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}>
                          {staffCount} Staff
                        </span>
                        {activeToolsForThis.length > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] font-mono font-semibold border border-[#429E69]/30">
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
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                    {activeAction.category}
                  </span>
                  {activeAction.category === 'ADMINISTRATION' && activeAction.adminSpecialization === 'HR' && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 flex items-center gap-1">
                      <Users size={11} /> HR & Talent Tailored Action
                    </span>
                  )}
                  {activeAction.category === 'ADMINISTRATION' && activeAction.adminSpecialization === 'FINANCE' && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-[#E0F4ED] text-[#2D6A4F] border border-[#429E69]/30 flex items-center gap-1">
                      <TrendingUp size={11} /> Finance & Economics Tailored Action
                    </span>
                  )}
                  {activeAction.funnelStages?.map(stg => (
                    <span key={stg} className="px-1.5 py-0.5 rounded text-xs font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/20">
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
                <span className="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
                  Upfront Direct Cost
                </span>
                <span className="text-sm font-black text-[var(--ink)] font-mono">
                  {activeAction.upfrontCost === 0 ? '$0 / Zero-Cost' : `$${activeAction.upfrontCost}/mo`}
                </span>
              </div>
            </div>

            {!isMarketingAction(activeAction) && (
              <div className="p-3 bg-[#E0F4ED] border-2 border-[#429E69]/30 rounded-xl flex items-start gap-2.5">
                <AlertCircle size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
                <div className="text-xs text-[#183A27] leading-tight">
                  <span className="font-extrabold uppercase">Tactics Constraint Active:</span> You can only activate tactics related to Marketing and Community in this phase. Operations and Administrative tactics are displayed for roadmap awareness, but cannot be activated or allocated focus points.
                </div>
              </div>
            )}

            {/* EFFECTIVE FOCUS CALCULATION CALLOUT */}
            <div className="p-4 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Layers size={14} className="text-[var(--accent)]" />
                  <span>Effective Focus Points (MFP) Engine</span>
                </span>
                <span className="text-xs font-mono font-black text-[#183A27]">
                  Target Needed: {effectiveFocusNeeded} MFP
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-xs text-[var(--ink-muted)] uppercase block">Base Focus</span>
                  <span className="font-bold text-[var(--ink)]">{activeAction.baseFocusHoursRequired} MFP</span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-xs text-[var(--ink-muted)] uppercase block">Tool Automations</span>
                  <span className={`font-bold ${toolsTargetingActiveAction.some(t => t.unlocked) ? 'text-[var(--accent)]' : 'text-slate-400'}`}>
                    {toolsTargetingActiveAction.some(t => t.unlocked)
                      ? `${toolsTargetingActiveAction.filter(t => t.unlocked).length} Active`
                      : '0 Active'}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-xs text-[var(--ink-muted)] uppercase block">Delegation Offset</span>
                  <span className="font-bold text-[#183A27]">
                    -{Math.max(0, activeAction.baseFocusHoursRequired - effectiveFocusNeeded)} MFP
                  </span>
                </div>
              </div>

              {effectiveFocusNeeded === 0 ? (
                <div className="text-xs text-[#183A27] bg-[#E0F4ED] border border-[#429E69]/30 p-2.5 rounded-lg flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="shrink-0 text-[var(--accent)]" />
                  <span className="font-medium">
                    <strong>100% Automated & Delegated:</strong> This action runs autonomously with 0 personal Manager Focus Points!
                  </span>
                </div>
              ) : (
                <p className="text-xs text-[var(--ink-muted)]">
                  Allocate <strong className="text-[var(--ink)] font-mono">{effectiveFocusNeeded} MFP</strong> to maximize operational yield, or delegate aligned staff/contractors below to absorb this focus.
                </p>
              )}
            </div>

            {/* MANAGER FOCUS SLIDER */}
            <div className="p-4 bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Clock size={14} className="text-[var(--accent)]" />
                  <span>Allocate Personal Manager Focus:</span>
                </span>
                <span className="font-mono text-sm font-black text-[#183A27]">
                  {activeAction.allocatedManagerFocus} MFP
                </span>
              </div>

              <input
                type="range"
                disabled={!isMarketingAction(activeAction)}
                min="0"
                max={Math.min(manager.maxMonthlyFocusPoints, activeAction.allocatedManagerFocus + portfolioSummary.unallocatedFocus)}
                value={activeAction.allocatedManagerFocus}
                onChange={e => handleFocusChange(Number(e.target.value))}
                className={`w-full accent-[var(--accent)] h-2 bg-[#E1E7E4] rounded-lg ${
                  !isMarketingAction(activeAction) ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                }`}
              />

              <div className="flex justify-between text-xs text-[var(--ink-muted)] font-mono">
                <span>0 MFP</span>
                <span className="font-bold text-[#183A27]">Target: {effectiveFocusNeeded} MFP</span>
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
                    const isMktgTool = !isSimplifiedMode || isMarketingTool(tool);

                    return (
                      <div
                        key={tool.id}
                        className={`p-3 rounded-xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          !isMktgTool
                            ? 'opacity-40 grayscale-[40%] bg-slate-100 border-dashed border-slate-300'
                            : isLocked
                            ? 'bg-[var(--surface-muted)] border-dashed border-[var(--border)] opacity-60'
                            : tool.unlocked
                            ? 'bg-emerald-500/10 border-emerald-500/50 shadow-sm'
                            : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--ink-muted)]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--ink)]">{tool.name}</span>
                            {isLocked && <Lock size={12} className="text-[#183A27]" />}
                            {!isMktgTool && (
                              <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-[#E1E7E4] text-[#183A27]">
                                Ops/Admin (Simplified Locked)
                              </span>
                            )}
                            <span className="text-xs font-mono font-bold text-[var(--ink)]">${tool.monthlyCost}/mo</span>
                          </div>
                          <p className="text-xs text-[var(--ink-muted)] line-clamp-1">
                            {tool.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs font-mono text-[#183A27]">
                            <span>-{Math.round((1 - tool.focusReductionMultiplier) * 100)}% Focus Relief</span>
                            <span>•</span>
                            <span>+{Math.round((tool.performanceMultiplier - 1) * 100)}% Performance Boost</span>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {!isMktgTool ? (
                            <span className="text-xs font-bold text-[#183A27]/60 flex items-center gap-1">
                              <Lock size={10} /> Locked in Simplified Mode
                            </span>
                          ) : isLocked ? (
                            <span className="text-xs font-bold text-[#183A27] flex items-center gap-1">
                              <Lock size={10} /> Needs Level {tool.requiredSkillLevel}
                            </span>
                          ) : (
                            <button
                              onClick={() => handleToggleTool(tool)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                                tool.unlocked
                                  ? 'bg-[var(--accent)] hover:bg-[#2D6A4F] text-white shadow-xs'
                                  : 'bg-[#E0F4ED] hover:bg-[#E0F4ED]/80 text-[#183A27] border border-[#429E69]/30'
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
                    <Users size={14} className="text-[var(--accent)]" />
                    <span>Staff Delegation & Skill Alignment</span>
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {isSimplifiedMode
                      ? 'Simplified Mode: Elena Vance (Marketing Lead) is active; Ops/Admin staff are locked. Freelancers are usable if contracted.'
                      : 'Standard Mode: All permanent core staff and hired freelancers can be delegated.'}
                  </p>
                </div>
                <span className="text-xs font-mono text-[#183A27] font-bold">
                  {assignedEmployees.length} Assigned
                </span>
              </div>

              {/* SECTION A: PERMANENT CORE ACTIVE TEAM */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] block">
                  {isSimplifiedMode 
                    ? 'Core Active Team (Simplified Mode: Elena Vance Only • Other Core Staff Locked)'
                    : 'Core Active Team (All Staff Available)'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {coreTeam.map(emp => {
                    const isAssigned = activeAction.assignedEmployeeIds.includes(emp.id);
                    const isElena = emp.name === 'Elena Vance';
                    const isStaffLocked = isSimplifiedMode && !isElena;
                    const isSkillMatch = emp.primarySkill === activeAction.category;
                    const isSpecializationMatch = activeAction.category === 'ADMINISTRATION' &&
                      activeAction.adminSpecialization &&
                      emp.adminSpecialization === activeAction.adminSpecialization;
                    const isPrefMatch = emp.preferenceCategory === activeAction.category;
                    const allocationCheck = checkEmployeeAllocation(emp.id, actions, employees);

                    return (
                      <div
                        key={emp.id}
                        onClick={() => {
                          if (isStaffLocked) return;
                          if (isSimplifiedMode && !isMarketingAction(activeAction)) return;
                          handleToggleEmployee(emp.id);
                        }}
                        className={`p-3 rounded-xl border-2 transition-all text-left ${
                          isStaffLocked
                            ? 'opacity-40 bg-[var(--surface-muted)] border-dashed border-[var(--border)] cursor-not-allowed'
                            : isSimplifiedMode && !isMarketingAction(activeAction)
                            ? 'opacity-50 cursor-not-allowed bg-[var(--surface-muted)] border-[var(--border)]'
                            : isAssigned
                            ? 'bg-[#E0F4ED] border-[#429E69] shadow-xs cursor-pointer'
                            : 'bg-[var(--bg)] border-[var(--border)] hover:border-[var(--ink-muted)] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <span className="text-xs font-bold text-[var(--ink)] block">
                              {emp.name}
                            </span>
                            <span className="text-xs text-[var(--ink-muted)] block">
                              {emp.role}
                            </span>
                            {allocationCheck.isOverAllocated && (
                              <span className="text-xs font-bold text-[#183A27] block mt-0.5">
                                ⚠️ Capacity Warning: {allocationCheck.totalAssignedHours}h / {allocationCheck.availableHours}h (Velocity bonus paused)
                              </span>
                            )}
                            {isStaffLocked ? (
                              <span className="text-xs font-bold text-[#183A27]/60 block mt-0.5">
                                Standby: Locked in Simplified Mode
                              </span>
                            ) : emp.adminSpecialization ? (
                              <span className="text-xs font-bold text-[#183A27] block mt-0.5">
                                Tailored: {emp.adminSpecialization === 'HR' ? 'HR & Talent' : 'Finance & Economics'}
                              </span>
                            ) : null}
                          </div>
                          <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                            isStaffLocked
                              ? 'bg-[var(--border)] text-[var(--ink-muted)]'
                              : isAssigned
                              ? 'bg-[var(--accent)] text-white'
                              : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)]'
                          }`}>
                            {isStaffLocked ? 'Locked' : isAssigned ? '✓ Assigned' : '+ Delegate'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] mt-2 pt-1.5 border-t border-[var(--border)]">
                          <span className="font-mono">{emp.assignedHours}h / {emp.availableHours}h</span>
                          <div className="flex gap-1 flex-wrap">
                            {isSpecializationMatch ? (
                              <span className="px-1.5 py-0.5 rounded bg-[var(--accent)] text-white font-bold text-xs">
                                ★ {activeAction.adminSpecialization} Specialist (+45%)
                              </span>
                            ) : isSkillMatch ? (
                              <span className="px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30 font-bold text-xs">
                                ★ Admin Match (+20%)
                              </span>
                            ) : null}
                            {isPrefMatch && (
                              <span className="px-1.5 py-0.5 rounded bg-[#E0F4ED] text-[#2D6A4F] border border-[#429E69]/20 font-bold text-xs">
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
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] block font-poppins">
                      Matching Freelancers & Contractors
                    </span>
                    <p className="text-xs text-[var(--ink-muted)]">
                      Specialists filtered strictly for {activeAction.name}. Non-matching roles are excluded.
                    </p>
                  </div>
                  {matchingFreelancers.length > 0 && onNavigateTab && (
                    <button
                      onClick={() => onNavigateTab('Team')}
                      className="text-xs text-[var(--accent)] hover:underline font-bold"
                    >
                      Team Details →
                    </button>
                  )}
                </div>

                {matchingFreelancers.length === 0 ? (
                  <div className="p-3 rounded-xl bg-[var(--canvas)] border border-dashed border-[var(--border)] text-center">
                    <p className="text-xs text-[var(--ink-muted)]">
                      No external contractor needed for this tactic. Executed directly by core staff.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-[var(--canvas)] border-b border-[var(--border)] text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                          <th className="py-2 px-3">Freelancer</th>
                          <th className="py-2 px-3">Cost</th>
                          <th className="py-2 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {matchingFreelancers.map(free => {
                          const isContracted = free.isContractActive;
                          const isAssigned = activeAction.assignedEmployeeIds.includes(free.id);

                          return (
                            <tr key={free.id} className="hover:bg-[var(--canvas)] transition-colors">
                              <td className="py-2 px-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-lg bg-[var(--accent-soft)] text-[var(--ink)] flex items-center justify-center font-bold text-xs shrink-0">
                                    {free.name[0]}
                                  </div>
                                  <div>
                                    <button
                                      onClick={() => onNavigateTab ? onNavigateTab('Team') : undefined}
                                      className="font-bold text-[var(--ink)] text-xs hover:text-[var(--accent)] text-left block"
                                      title="Touch to read more details in Team section"
                                    >
                                      {free.name}
                                    </button>
                                    <span className="text-xs text-[var(--ink-muted)] block truncate max-w-[120px] sm:max-w-[150px]">
                                      {free.role}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span className="font-mono font-bold text-xs text-[var(--ink)]">
                                  ${free.monthlyContractCost}/mo
                                </span>
                              </td>
                              <td className="py-2 px-3 text-right whitespace-nowrap">
                                {isContracted ? (
                                  <button
                                    disabled={!isMarketingAction(activeAction)}
                                    onClick={() => handleToggleEmployee(free.id)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                                      !isMarketingAction(activeAction)
                                        ? 'opacity-40 cursor-not-allowed bg-[#E1E7E4] text-[#183A27]/60'
                                        : isAssigned 
                                        ? 'bg-[var(--accent)] text-white shadow-xs' 
                                        : 'bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:bg-[var(--accent-soft)]'
                                    }`}
                                  >
                                    {!isMarketingAction(activeAction) ? 'Locked' : isAssigned ? '✓ Assigned' : '+ Delegate'}
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => onHireFreelancer && onHireFreelancer(free.id)}
                                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--accent)] hover:opacity-90 text-white shadow-xs transition-all inline-flex items-center gap-1"
                                    title="Hire for 1 month"
                                  >
                                    <UserPlus size={11} />
                                    <span>Hire (${free.monthlyContractCost})</span>
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* LIVE PREVIEW PERFORMANCE OUTPUT */}
            <div className="p-4 bg-[#E0F4ED]/40 border-2 border-[#429E69]/30 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                  <Activity size={14} className="text-[var(--accent)]" />
                  <span>Action Projected Output Metrics</span>
                </span>
                <span className="text-xs font-mono font-bold text-[#183A27]">
                  Efficiency: {activePerformance.efficiencyScore}%
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-xs font-bold text-[var(--ink-muted)] uppercase block">Revenue Output</span>
                  <span className="text-sm font-black font-mono text-[var(--accent)]">
                    +${activePerformance.revenueGenerated.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-xs font-bold text-[var(--ink-muted)] uppercase block">Leads / Deals</span>
                  <span className="text-sm font-black font-mono text-[#183A27]">
                    +{activePerformance.leadsGenerated}
                  </span>
                </div>
                <div className="p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-center">
                  <span className="text-xs font-bold text-[var(--ink-muted)] uppercase block">
                    {activePerformance.awarenessReach ? 'Awareness Reach' : 'Execution Score'}
                  </span>
                  <span className="text-sm font-black font-mono text-[#2D6A4F]">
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
