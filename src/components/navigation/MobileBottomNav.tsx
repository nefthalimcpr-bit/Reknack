import React from 'react';
import { 
  BarChart3, 
  Briefcase, 
  Target, 
  Layers, 
  Users, 
  Wrench, 
  CheckCircle2, 
  Menu, 
  Sliders
} from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenNavDrawer: () => void;
  reviewHasWarning?: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenNavDrawer,
  reviewHasWarning = false
}) => {
  const primaryTabs = [
    { id: 'Analytics', label: 'Metrics', icon: BarChart3 },
    { id: 'Campaign', label: 'Campaign', icon: Target },
    { id: 'Tactics', label: 'Tactics', icon: Sliders },
    { id: 'Team', label: 'Team', icon: Users },
    { id: 'Tools', label: 'Tools', icon: Wrench },
    { id: 'Review', label: 'Simulate', icon: CheckCircle2, warning: reviewHasWarning },
  ];

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t-2 border-[var(--border)] flex lg:hidden items-center justify-around px-1.5 py-1.5 shadow-[0_-4px_25px_rgba(0,0,0,0.12)] safe-area-pb"
    >
      {primaryTabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all relative ${
              isActive
                ? 'text-[var(--accent)] font-bold'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <div className={`p-1 rounded-lg transition-transform ${isActive ? 'bg-[var(--accent-soft)] scale-110' : ''}`}>
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-none">
              {tab.label}
            </span>
            {tab.warning && (
              <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#FFD93D] animate-pulse" />
            )}
          </button>
        );
      })}

      {/* Menu Drawer Toggle Button */}
      <button
        type="button"
        onClick={onOpenNavDrawer}
        className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
      >
        <div className="p-1 rounded-lg">
          <Menu size={18} />
        </div>
        <span className="text-[10px] tracking-tight mt-0.5 leading-none">
          More
        </span>
      </button>
    </nav>
  );
};
