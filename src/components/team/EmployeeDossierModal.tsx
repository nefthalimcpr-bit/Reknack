import React, { useState } from 'react';
import { 
  X, 
  Activity, 
  BatteryCharging, 
  CheckCircle2, 
  AlertTriangle, 
  Compass, 
  Sparkles, 
  BookOpen, 
  Wrench, 
  Coffee, 
  HeartHandshake, 
  Calendar, 
  MapPin, 
  Award, 
  TrendingUp, 
  ShieldAlert, 
  Lock, 
  Unlock, 
  Gift, 
  SunMedium, 
  Sliders, 
  ArrowRight,
  Flame
} from 'lucide-react';
import { 
  TeamMemberDossier, 
  LocationModality 
} from '../../types/teamManagementTypes';
import { 
  calculateEmployeePerformanceMetrics 
} from '../../data/teamCurriculumData';
import { SYSTEM_TOOLS } from '../../data/actionCatalog';

interface EmployeeDossierModalProps {
  member: TeamMemberDossier;
  currentTurn: number;
  availableBudget: number;
  onClose: () => void;
  onUpdateMember: (updated: TeamMemberDossier) => void;
  onDeductBudget: (amount: number, memo: string) => void;
}

export const EmployeeDossierModal: React.FC<EmployeeDossierModalProps> = ({
  member,
  currentTurn,
  availableBudget,
  onClose,
  onUpdateMember,
  onDeductBudget
}) => {
  const [activeTab, setActiveTab] = useState<'PERFORMANCE' | 'INSIGHTS' | 'TOOLS' | 'SCHEDULE'>('PERFORMANCE');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const metrics = calculateEmployeePerformanceMetrics(member);
  const totalHours = Math.max(1, member.assignedHours);
  const strategicPercent = Math.round((member.strategicHours / totalHours) * 100);
  const repetitivePercent = 100 - strategicPercent;
  const isRepetitiveHigh = repetitivePercent > 70;

  const showNotification = (msg: string) => {
    setActionFeedback(msg);
    setTimeout(() => setActionFeedback(null), 3500);
  };

  // 1. REBALANCE WORKLOAD
  const handleShiftWorkload = (direction: 'MORE_STRATEGIC' | 'MORE_REPETITIVE') => {
    let newStrat = member.strategicHours;
    let newRep = member.repetitiveHours;

    if (direction === 'MORE_STRATEGIC') {
      if (newRep >= 2) {
        newRep -= 2;
        newStrat += 2;
      }
    } else {
      if (newStrat >= 2) {
        newStrat -= 2;
        newRep += 2;
      }
    }

    onUpdateMember({
      ...member,
      strategicHours: newStrat,
      repetitiveHours: newRep
    });
    showNotification(`Rebalanced workload: ${Math.round((newStrat / totalHours) * 100)}% Strategic / ${Math.round((newRep / totalHours) * 100)}% Repetitive.`);
  };

  // 2. DISCOVER INSIGHT (1-on-1 Discovery)
  const handleConductOneOnOne = () => {
    if (member.undiscoveredInsights.length === 0) {
      showNotification('All traits have been discovered for this team member!');
      return;
    }

    const [discovered, ...remaining] = member.undiscoveredInsights;
    const newDiscovered = [
      ...member.discoveredInsights,
      {
        ...discovered,
        monthDiscovered: currentTurn
      }
    ];

    onUpdateMember({
      ...member,
      discoveredInsights: newDiscovered,
      undiscoveredInsights: remaining,
      stressLevel: Math.max(0, member.stressLevel - 8) // 1-on-1 relieves stress
    });

    showNotification(`1-on-1 Complete: Unlocked insight "${discovered.text.slice(0, 45)}..." and relieved -8% stress!`);
  };

  // 3. ENROLL IN SKILL SPRINT
  const handleEnrollSkillSprint = () => {
    const curProgress = member.activeSkill.currentProgress;
    if (curProgress >= 100) {
      showNotification('Skill already mastered to 100%!');
      return;
    }

    const nextProgress = Math.min(100, curProgress + 25);
    onUpdateMember({
      ...member,
      activeSkill: {
        ...member.activeSkill,
        currentProgress: nextProgress
      }
    });

    showNotification(`Training advanced: ${member.activeSkill.name} reached ${nextProgress}% mastery!`);
  };

  // 4. TOGGLE TOOL ACCESS
  const handleToggleTool = (toolId: string) => {
    const hasTool = member.assignedToolIds.includes(toolId);
    const updatedTools = hasTool
      ? member.assignedToolIds.filter(id => id !== toolId)
      : [...member.assignedToolIds, toolId];

    onUpdateMember({
      ...member,
      assignedToolIds: updatedTools
    });

    const toolObj = SYSTEM_TOOLS.find(t => t.id === toolId);
    showNotification(hasTool ? `Deallocated ${toolObj?.name || toolId}` : `Allocated ${toolObj?.name || toolId} to ${member.name}`);
  };

  // 5. SWITCH MODALITY
  const handleSwitchModality = (modality: LocationModality) => {
    let synergyDesc = '';
    if (modality === 'REMOTE') synergyDesc = '+15% Technical Precision & Deep Focus (Remote)';
    if (modality === 'HYBRID') synergyDesc = '+10% Creative Velocity & Alignment (Hybrid 3/2)';
    if (modality === 'ON_SITE') synergyDesc = '+10% Real-Time Culture & Alignment (On-Site HQ)';

    onUpdateMember({
      ...member,
      modality,
      modalitySynergyBonus: synergyDesc
    });
    showNotification(`Updated location modality to ${modality.replace('_', ' ')}: ${synergyDesc}`);
  };

  // 7. RECOVERY ACTIONS
  const handleTriggerRecovery = (type: 'RETREAT' | 'PTO' | 'WELLNESS') => {
    if (type === 'RETREAT') {
      if (availableBudget < 400) {
        showNotification('Insufficient budget for Executive Retreat ($400 needed).');
        return;
      }
      onDeductBudget(400, `Offsite Retreat for ${member.name}`);
      onUpdateMember({
        ...member,
        stressLevel: Math.max(0, member.stressLevel - 30)
      });
      showNotification(`Sent ${member.name} on Offsite Retreat! -30% Stress ($400 spent).`);
    } else if (type === 'PTO') {
      onUpdateMember({
        ...member,
        stressLevel: Math.max(0, member.stressLevel - 25),
        assignedHours: Math.max(10, member.assignedHours - 6)
      });
      showNotification(`Approved 3-Day PTO for ${member.name}! -25% Stress and temporarily relieved 6 hours.`);
    } else if (type === 'WELLNESS') {
      if (availableBudget < 150) {
        showNotification('Insufficient budget for Wellness Gift Box ($150 needed).');
        return;
      }
      onDeductBudget(150, `Wellness Gift Box for ${member.name}`);
      onUpdateMember({
        ...member,
        stressLevel: Math.max(0, member.stressLevel - 15)
      });
      showNotification(`Sent Wellness Care Package to ${member.name}! -15% Stress ($150 spent).`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[var(--surface)] border-2 border-[var(--border)] rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP HEADER */}
        <div className="p-5 border-b border-[var(--border)] bg-gradient-to-r from-[var(--surface)] via-[var(--canvas)] to-[var(--surface)] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-[#E0F4ED] text-[#183A27] font-black font-mono flex items-center justify-center text-lg shadow-md border-2 border-[#429E69]/30">
              {member.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-black text-[var(--ink)]">
                  {member.name}
                </h3>
                <span className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  {member.department}
                </span>
                <span className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#E0F4ED] text-[#183A27] border border-[#429E69]/30">
                  ✦ {metrics.qualitativeBadge}
                </span>
              </div>
              <p className="text-xs text-[var(--ink-muted)] font-medium mt-0.5">
                {member.role} • Active Focus: <span className="text-[var(--ink)] font-bold">{member.activeFocusTactic}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)] transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* FEEDBACK TOAST */}
        {actionFeedback && (
          <div className="bg-[#429E69] text-white px-4 py-2 text-xs font-bold flex items-center justify-between animate-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <Sparkles size={14} />
              <span>{actionFeedback}</span>
            </div>
            <button onClick={() => setActionFeedback(null)} className="text-white/80 hover:text-white">
              <X size={14} />
            </button>
          </div>
        )}

        {/* 4-TAB NAVIGATION BAR */}
        <div className="flex border-b border-[var(--border)] bg-[var(--canvas)] px-5 gap-2 overflow-x-auto">
          {[
            { id: 'PERFORMANCE', label: '1. Performance & Capacity', icon: Activity },
            { id: 'INSIGHTS', label: '2. Insights & Development', icon: BookOpen },
            { id: 'TOOLS', label: '3. Software Tools & Stack Access', icon: Wrench },
            { id: 'SCHEDULE', label: '4. Schedule & Recovery', icon: Calendar },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-[#429E69] text-[#183A27] bg-[#E0F4ED]/50 font-black'
                    : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB CONTENTS (SCROLLABLE BODY) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* ============================================================== */}
          {/* TAB 1: PERFORMANCE, WORKLOAD & STRESS ENGINE */}
          {/* ============================================================== */}
          {activeTab === 'PERFORMANCE' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Core Stats 1 - 100 Visual Bars */}
              <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                    <Sliders size={14} className="text-[var(--accent)]" />
                    <span>Universal Core Attributes (1–100 Scale)</span>
                  </h4>
                  <span className="text-xs font-mono text-[var(--ink-muted)]">
                    Role-Specific Operational Profile
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  {[
                    { key: 'strategy', label: 'Strategy & GTM Architecture', val: member.coreStats.strategy, color: 'bg-[#429E69]' },
                    { key: 'creativity', label: 'Creativity & Viral Angles', val: member.coreStats.creativity, color: 'bg-[#183A27]' },
                    { key: 'organization', label: 'Organization & Technical Systems', val: member.coreStats.organization, color: 'bg-[#429E69]' },
                    { key: 'interpersonal', label: 'Interpersonal & Persuasion', val: member.coreStats.interpersonal, color: 'bg-[#183A27]' },
                  ].map(stat => (
                    <div key={stat.key} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-[var(--ink-muted)] font-medium">{stat.label}</span>
                        <span className="font-black text-[var(--ink)]">{stat.val}/100</span>
                      </div>
                      <div className="w-full h-2 bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)]">
                        <div 
                          className={`h-full ${stat.color} rounded-full transition-all duration-300`} 
                          style={{ width: `${stat.val}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Workload Health Bar (Strategic vs Repetitive) */}
              <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                      <BatteryCharging size={14} className="text-[var(--accent)]" />
                      <span>Workload Health & Toil Allocation</span>
                    </h4>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                      Repetitive/administrative toil above 70% accelerates burnout and reduces quality.
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => handleShiftWorkload('MORE_STRATEGIC')}
                      disabled={member.repetitiveHours < 2}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[#E0F4ED] disabled:opacity-40 transition-colors"
                    >
                      + Strategic (+2h)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShiftWorkload('MORE_REPETITIVE')}
                      disabled={member.strategicHours < 2}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:bg-[#E0F4ED] disabled:opacity-40 transition-colors"
                    >
                      + Admin (+2h)
                    </button>
                  </div>
                </div>

                {/* Stacked Workload Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#183A27] font-bold">
                      Strategic: {member.strategicHours}h ({strategicPercent}%)
                    </span>
                    <span className={isRepetitiveHigh ? 'text-[#183A27] font-black' : 'text-[var(--ink-muted)] font-bold'}>
                      Repetitive Toil: {member.repetitiveHours}h ({repetitivePercent}%)
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[var(--surface)] overflow-hidden border border-[var(--border)] flex">
                    <div 
                      className="h-full bg-[#429E69] transition-all duration-300"
                      style={{ width: `${strategicPercent}%` }}
                      title={`Strategic Work: ${strategicPercent}%`}
                    />
                    <div 
                      className={`h-full transition-all duration-300 ${isRepetitiveHigh ? 'bg-[#183A27]' : 'bg-[#E1E7E4]'}`}
                      style={{ width: `${repetitivePercent}%` }}
                      title={`Repetitive Toil: ${repetitivePercent}%`}
                    />
                  </div>
                </div>

                {isRepetitiveHigh && (
                  <div className="p-2.5 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 flex items-center gap-2 text-xs text-[#183A27] font-semibold">
                    <ShieldAlert size={15} className="shrink-0 text-[var(--accent)]" />
                    <span>Warning: Repetitive toil exceeds 70%! Motivation decay and -1.2 deliverable quality penalty active.</span>
                  </div>
                )}
              </div>

              {/* Output Quality Predictor & Synergy Diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
                    <Sparkles size={12} className="text-[var(--accent)]" /> Expected Output Quality
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black font-mono text-[var(--ink)]">
                      {metrics.predictedQuality}
                    </span>
                    <span className="text-xs font-bold text-[var(--ink-muted)]">/ 10</span>
                    <span className="ml-auto text-xs font-mono font-bold px-2 py-0.5 rounded border bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30">
                      {metrics.riskLevel.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Live delivery forecast based on core talent, workload health, active tools, and fatigue levels.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
                    <Flame size={12} className="text-[var(--accent)]" /> Breakthrough Potential
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-[#183A27]">
                      ✦ {metrics.qualitativeBadge}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Maintained by healthy workloads, low stress, and software synergy. High synergy members can trigger 10/10 deliverable breakthroughs during turn simulation!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: INSIGHTS & DEVELOPMENT */}
          {/* ============================================================== */}
          {activeTab === 'INSIGHTS' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Discovered Insights Log (Obscurity Model) */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                      <HeartHandshake size={14} className="text-[var(--accent)]" />
                      <span>Discovered Insights Log (Obscurity Model)</span>
                    </h4>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                      Uncover hidden motivators and career goals via dedicated 1-on-1 check-ins.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleConductOneOnOne}
                    disabled={member.undiscoveredInsights.length === 0}
                    className="px-3.5 py-1.5 text-xs font-bold rounded-xl border border-[#2D6A4F] bg-[var(--accent)] text-white hover:bg-[#2D6A4F] disabled:opacity-40 transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <HeartHandshake size={14} />
                    <span>Conduct 1-on-1 Discovery (-8% Stress)</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Discovered cards */}
                  {member.discoveredInsights.map(insight => (
                    <div 
                      key={insight.id}
                      className="p-3.5 rounded-2xl bg-[var(--canvas)] border border-[#429E69]/30 space-y-2 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase text-[#183A27] bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                          {insight.category} • Month {insight.monthDiscovered || 1}
                        </span>
                        <Unlock size={12} className="text-[#183A27]" />
                      </div>
                      <p className="text-xs text-[var(--ink)] font-semibold leading-relaxed">
                        "{insight.text}"
                      </p>
                      <div className="pt-1 border-t border-[var(--border)] text-xs font-mono text-[#183A27] font-bold">
                        ✦ Operational Effect: {insight.effect}
                      </div>
                    </div>
                  ))}

                  {/* Undiscovered blurred cards */}
                  {member.undiscoveredInsights.map((_, idx) => (
                    <div 
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[var(--surface-muted)] border border-dashed border-[var(--border)] space-y-2 opacity-60 flex flex-col justify-center items-center text-center py-6"
                    >
                      <Lock size={16} className="text-[var(--ink-muted)] mb-1" />
                      <span className="text-xs font-bold text-[var(--ink-muted)]">
                        Hidden Trait #{idx + 1} (Obscure)
                      </span>
                      <p className="text-xs text-[var(--ink-muted)] max-w-xs">
                        Conduct a 1-on-1 discovery session to reveal this employee's hidden ambition and operational advantage.
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Skill Development Track */}
              <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                      <BookOpen size={14} className="text-[var(--accent)]" />
                      <span>Active Skill Development Path</span>
                    </h4>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                      Training staff permanently reduces task focus point effort upon mastery.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleEnrollSkillSprint}
                    disabled={member.activeSkill.currentProgress >= 100}
                    className="px-3 py-1 text-xs font-bold rounded-xl border border-[#2D6A4F] bg-[var(--accent)] text-white hover:bg-[#2D6A4F] disabled:opacity-40 transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles size={13} />
                    <span>Advance Training (+25% Mastery)</span>
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-[var(--ink)]">{member.activeSkill.name}</span>
                    <span className="font-mono font-bold text-[#183A27]">
                      {member.activeSkill.currentProgress}% Mastered
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-[var(--surface)] rounded-full overflow-hidden border border-[var(--border)]">
                    <div 
                      className="h-full bg-[#429E69] rounded-full transition-all duration-300"
                      style={{ width: `${member.activeSkill.currentProgress}%` }}
                    />
                  </div>

                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    {member.activeSkill.description}
                  </p>

                  <div className="p-2 rounded-xl bg-[#E0F4ED] border border-[#429E69]/30 text-xs font-mono text-[#183A27] font-semibold flex items-center gap-1.5">
                    <Award size={13} className="shrink-0 text-[var(--accent)]" />
                    <span>Mastery Benefit: {member.activeSkill.benefitDescription}</span>
                  </div>
                </div>
              </div>

              {/* Personal Life & Context Notes */}
              <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                  <Coffee size={14} className="text-[var(--accent)]" />
                  <span>Personal Life & Schedule Context</span>
                </h4>
                <div className="space-y-1.5">
                  {member.lifeEventNotes.map((note, nIdx) => (
                    <div key={nIdx} className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#429E69] shrink-0" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: TOOLS & PERKS ACCESS */}
          {/* ============================================================== */}
          {activeTab === 'TOOLS' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Tool Access Toggle Grid */}
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                    <Wrench size={14} className="text-[var(--accent)]" />
                    <span>Software Tools & Automation Leverage</span>
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Assign tools to this employee to save focus hours and unlock higher output multipliers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SYSTEM_TOOLS.map(tool => {
                    const isAssigned = member.assignedToolIds.includes(tool.id);
                    const proficiency = member.toolProficiencies[tool.id] || 'BEGINNER';

                    return (
                      <div
                        key={tool.id}
                        className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-2.5 ${
                          isAssigned
                            ? 'bg-[#E0F4ED]/60 border-[#429E69] shadow-xs'
                            : 'bg-[var(--canvas)] border-[var(--border)]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-[var(--ink)]">
                              {tool.name}
                            </span>
                            <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded border ${
                              proficiency === 'EXPERT'
                                ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/40'
                                : proficiency === 'PROFICIENT'
                                ? 'bg-[#E0F4ED] text-[#183A27] border-[#429E69]/30'
                                : 'bg-[var(--surface-muted)] text-[var(--ink-muted)] border-[var(--border)]'
                            }`}>
                              {proficiency} Proficient
                            </span>
                          </div>
                          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                            {tool.description}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                          <span className="text-xs font-mono text-[#183A27] font-bold">
                            -{Math.round((tool.focusReductionMultiplier || 0.4) * 100)}% Focus Effort
                          </span>

                          <button
                            type="button"
                            onClick={() => handleToggleTool(tool.id)}
                            className={`px-3 py-1 text-xs font-bold uppercase rounded-lg border transition-all ${
                              isAssigned
                                ? 'bg-[var(--accent)] text-white border-[#2D6A4F] shadow-xs hover:bg-[#2D6A4F]'
                                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:bg-[#E0F4ED]'
                            }`}
                          >
                            {isAssigned ? 'Allocated ✓' : 'Assign Tool'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 4: SCHEDULE, LOCATION MODALITY & RECOVERY */}
          {/* ============================================================== */}
          {activeTab === 'SCHEDULE' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              {/* Location Modality Switcher */}
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                    <MapPin size={14} className="text-[var(--accent)]" />
                    <span>Location Modality & Deep Work Synergy</span>
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Match work environments to the employee’s task mix for performance boosts.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'ON_SITE',
                      title: '100% On-Site (HQ)',
                      synergy: '+10% Cross-Functional Alignment',
                      desc: 'Ideal for operational coordinators, high-touch meetings, and real-time sprint reviews.'
                    },
                    {
                      id: 'HYBRID',
                      title: 'Hybrid (3/2)',
                      synergy: '+10% Balanced Creative Velocity',
                      desc: 'Optimal balance of in-person creative brainstorming and 2 days of uninterrupted execution.'
                    },
                    {
                      id: 'REMOTE',
                      title: '100% Remote',
                      synergy: '+15% Deep Work Precision',
                      desc: 'Best for complex engineering, analytics schema builds, and long-form copywriting.'
                    }
                  ].map(mod => {
                    const isSelected = member.modality === mod.id;
                    return (
                      <div
                        key={mod.id}
                        onClick={() => handleSwitchModality(mod.id as LocationModality)}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                          isSelected
                            ? 'border-[#429E69] bg-[#E0F4ED]/60 ring-2 ring-[#429E69]/30'
                            : 'border-[var(--border)] bg-[var(--canvas)] hover:border-[#429E69]/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-[var(--ink)]">
                              {mod.title}
                            </span>
                            {isSelected && <CheckCircle2 size={13} className="text-[#183A27]" />}
                          </div>
                          <span className="text-xs font-mono text-[#183A27] font-bold block mt-1">
                            {mod.synergy}
                          </span>
                          <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                            {mod.desc}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold text-right text-[var(--ink-muted)]">
                          {isSelected ? 'Current Modality' : 'Click to Switch'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Calendar & Stress Recovery Interventions */}
              <div className="p-4 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] flex items-center gap-2">
                    <SunMedium size={14} className="text-[var(--accent)]" />
                    <span>Stress Recovery & Burnout Intervention Actions</span>
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Trigger one-time recovery actions to immediately bring down high stress.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {/* Retreat */}
                  <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between space-y-2.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Gift size={14} className="text-[var(--accent)]" />
                        <h5 className="text-xs font-black text-[var(--ink)]">Offsite Retreat</h5>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                        Send employee on a 3-day wellness and recharge retreat.
                      </p>
                      <div className="mt-2 text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                        -30% Stress • $400 Cost
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTriggerRecovery('RETREAT')}
                      className="w-full py-1.5 text-xs font-bold uppercase rounded-xl border border-[#2D6A4F] bg-[var(--accent)] text-white hover:bg-[#2D6A4F] transition-colors shadow-xs"
                    >
                      Send on Retreat ($400)
                    </button>
                  </div>

                  {/* PTO */}
                  <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between space-y-2.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-[var(--accent)]" />
                        <h5 className="text-xs font-black text-[var(--ink)]">Approve 3-Day PTO</h5>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                        Grant paid time off to completely reset focus and cognitive load.
                      </p>
                      <div className="mt-2 text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                        -25% Stress • Free (6h freed)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTriggerRecovery('PTO')}
                      className="w-full py-1.5 text-xs font-bold uppercase rounded-xl border border-[#2D6A4F] bg-[var(--accent)] text-white hover:bg-[#2D6A4F] transition-colors shadow-xs"
                    >
                      Approve PTO (Free)
                    </button>
                  </div>

                  {/* Wellness Care Package */}
                  <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between space-y-2.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Sparkles size={14} className="text-[var(--accent)]" />
                        <h5 className="text-xs font-black text-[var(--ink)]">Wellness Gift Box</h5>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                        Send a premium restorative care package to their home or desk.
                      </p>
                      <div className="mt-2 text-xs font-mono text-[#183A27] font-bold bg-[#E0F4ED] px-2 py-0.5 rounded border border-[#429E69]/30">
                        -15% Stress • $150 Cost
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTriggerRecovery('WELLNESS')}
                      className="w-full py-1.5 text-xs font-bold uppercase rounded-xl border border-[#2D6A4F] bg-[var(--accent)] text-white hover:bg-[#2D6A4F] transition-colors shadow-xs"
                    >
                      Send Gift Box ($150)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 border-t border-[var(--border)] bg-[var(--canvas)] flex items-center justify-between text-xs font-mono">
          <div className="text-[var(--ink-muted)] flex items-center gap-3">
            <span>Capacity: <strong className="text-[var(--ink)]">{member.assignedHours}/{member.maxCapacityHours} hrs</strong></span>
            <span>•</span>
            <span>Stress: <strong className={member.stressLevel >= 70 ? 'text-[#183A27] font-black' : 'text-[#429E69] font-bold'}>{member.stressLevel}%</strong></span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold uppercase rounded-xl bg-[var(--ink)] text-[var(--surface)] hover:opacity-90 transition-opacity"
          >
            Done Managing
          </button>
        </div>
      </div>
    </div>
  );
};
