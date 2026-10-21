import React from 'react';
import { 
  Menu, 
  Settings, 
  Activity, 
  TrendingUp, 
  Play 
} from 'lucide-react';

interface ResponsiveHeaderProps {
  onOpenNavDrawer: () => void;
  onOpenKpiDrawer: () => void;
  onOpenSettings: () => void;
  gameState: {
    turn: number;
    budget: number;
    stress: number;
  };
  onSimulate: () => void;
  canSimulate: boolean;
  loading: boolean;
}

export const ResponsiveHeader: React.FC<ResponsiveHeaderProps> = ({
  onOpenNavDrawer,
  onOpenKpiDrawer,
  onOpenSettings,
  gameState,
  onSimulate,
  canSimulate,
  loading
}) => {
  return (
    <header className="flex lg:hidden items-center justify-between px-3 sm:px-4 py-2.5 bg-[var(--surface)] border-b-2 border-[var(--border)] shrink-0 z-30">
      {/* Left: Hamburger menu + Brand Logo */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenNavDrawer}
          aria-label="Open Navigation Drawer"
          className="p-2 rounded-xl border border-[var(--border)] bg-[var(--canvas)] hover:bg-[var(--surface-muted)] text-[var(--ink)] transition-colors"
        >
          <Menu size={18} />
        </button>

        <div>
          <div className="bg-[var(--ink)] text-white px-2 py-0.5 rounded-md font-poppins font-extrabold italic text-sm inline-block leading-snug">
            REKNACK
          </div>
          <span className="text-[9px] font-mono text-[var(--ink-muted)] font-bold ml-1.5 hidden sm:inline-block">
            M{gameState.turn}
          </span>
        </div>
      </div>

      {/* Center: Month Badge */}
      <div className="flex items-center gap-1.5 bg-[var(--canvas)] border border-[var(--border)] px-2.5 py-1 rounded-xl font-mono text-xs">
        <span className="text-[10px] text-[var(--ink-muted)] uppercase font-semibold">Turn:</span>
        <span className="font-extrabold text-[var(--ink)]">M{gameState.turn}</span>
      </div>

      {/* Right: KPI Drawer Trigger + Settings + Quick Simulate */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* KPI Pill Button */}
        <button
          type="button"
          onClick={onOpenKpiDrawer}
          title="Open KPI and Unit Economics Panel"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[var(--accent-soft)] hover:bg-[#E0F4ED] text-[var(--ink)] border border-[var(--accent)]/30 font-mono text-xs font-bold transition-colors"
        >
          <span className="text-xs text-[var(--accent)] font-extrabold">
            ${gameState.budget >= 1000 ? `${(gameState.budget / 1000).toFixed(1)}k` : gameState.budget}
          </span>
          <span className="text-xs text-[var(--ink-muted)]">•</span>
          <span className={`text-xs flex items-center ${gameState.stress > 70 ? 'text-[#183A27] font-black' : 'text-[#429E69] font-bold'}`}>
            <Activity size={12} className="mr-0.5" />
            {gameState.stress}%
          </span>
        </button>

        {/* Settings Gear */}
        <button
          type="button"
          onClick={onOpenSettings}
          title="Simulation Settings"
          className="p-1.5 sm:p-2 rounded-xl border border-[var(--border)] bg-[var(--canvas)] hover:bg-[var(--surface-muted)] text-[var(--ink)] transition-colors"
        >
          <Settings size={16} />
        </button>

        {/* Quick Simulate Button */}
        <button
          type="button"
          onClick={onSimulate}
          disabled={loading || !canSimulate}
          title="Run Simulation Turn"
          className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 bg-[var(--accent-vivid)] text-white text-xs font-poppins font-extrabold uppercase rounded-xl transition-transform active:scale-95 disabled:opacity-50 shadow-xs"
        >
          <span>Simulate</span>
          <Play size={11} className="fill-white" />
        </button>
      </div>
    </header>
  );
};
