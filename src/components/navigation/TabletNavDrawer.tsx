import React from 'react';
import { 
  X, 
  Settings, 
  BarChart3, 
  Briefcase, 
  Users2, 
  Tag, 
  Target, 
  Sliders, 
  Users, 
  Wrench, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { ROLE_SPECIALIZATIONS, RoleSpecializationId } from '../../data/learningPathsData';

interface TabletNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  tabs: string[];
  isSimplifiedMode: boolean;
  playerRole: RoleSpecializationId;
  onOpenSettings: () => void;
  xp: number;
  currentCosts: number;
  budget: number;
  isUsingFocusHours: boolean;
}

export const TabletNavDrawer: React.FC<TabletNavDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  tabs,
  isSimplifiedMode,
  playerRole,
  onOpenSettings,
  xp,
  currentCosts,
  budget,
  isUsingFocusHours
}) => {
  if (!isOpen) return null;

  const tabIcons: Record<string, any> = {
    Analytics: BarChart3,
    Business: Briefcase,
    'Target Market': Users2,
    Offers: Tag,
    Campaign: Target,
    Tactics: Sliders,
    Team: Users,
    Tools: Wrench,
    Review: CheckCircle2
  };

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Drawer content */}
      <div className="relative w-72 max-w-[85vw] h-full bg-[var(--surface)] border-r-2 border-[var(--border)] shadow-2xl flex flex-col justify-between p-5 overflow-y-auto animate-in slide-in-from-left duration-200 z-10">
        <div>
          {/* Header */}
          <div className="pb-4 flex items-center justify-between border-b border-[var(--border)]">
            <div>
              <div className="bg-[var(--ink)] text-white px-2 py-0.5 rounded-md font-poppins font-extrabold italic text-lg inline-block">
                REKNACK
              </div>
              <p className="text-[0.6rem] font-extrabold opacity-60 mt-0.5 tracking-wider uppercase">
                MARKETING SIM V2.4
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[var(--canvas)] hover:bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick Config Chip */}
          <button
            onClick={() => {
              onClose();
              onOpenSettings();
            }}
            className="my-3.5 w-full py-2 px-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 transition-all flex items-center justify-between text-left group shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isSimplifiedMode ? 'bg-[#429E69] animate-pulse' : 'bg-[#183A27]'}`} />
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-[var(--ink)] leading-none">
                  {isSimplifiedMode ? 'Simplified' : 'Standard'} · {ROLE_SPECIALIZATIONS[playerRole]?.shortTitle || 'PMM'}
                </span>
                <span className="text-xs text-[var(--ink-muted)] font-mono mt-0.5">
                  Base Configurations ⚙
                </span>
              </div>
            </div>
            <Settings size={14} className="text-[var(--accent)] group-hover:rotate-45 transition-transform" />
          </button>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              const hasWarning = tab === 'Review' && (!isUsingFocusHours || budget < currentCosts);
              const Icon = tabIcons[tab] || Sparkles;

              return (
                <button
                  key={tab}
                  onClick={() => {
                    onSelectTab(tab);
                    onClose();
                  }}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all relative ${
                    isActive
                      ? 'bg-[var(--accent)] text-white shadow-[0_4px_12px_rgba(66,158,105,0.3)]'
                      : 'text-[var(--ink)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab}</span>
                  {hasWarning && (
                    <span className="w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Experience Level Progress */}
        <div className="pt-4 border-t border-[var(--border)]">
          <div className="text-[0.7rem] font-bold uppercase text-[var(--accent)]">
            Experience Level {Math.floor(xp / 1000) + 1}
          </div>
          <div className="h-2 bg-[var(--border)] rounded-full mt-2 relative overflow-hidden">
            <div 
              className="absolute h-full bg-[var(--accent-vivid)] left-0 top-0 transition-all duration-500" 
              style={{ width: `${Math.min(100, ((xp % 1000) / 1000) * 100)}%` }}
            />
          </div>
          <div className="text-[0.65rem] mt-1 font-mono text-[var(--ink-muted)] font-bold">
            {xp % 1000} / 1000 XP
          </div>
        </div>
      </div>
    </div>
  );
};
