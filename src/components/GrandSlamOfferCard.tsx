import React, { useState } from 'react';
import { CatalogItem, StackableBonus } from '../types';
import { TARGET_AVATARS, GUARANTEE_OPTIONS } from '../data/frameworkData';
import { calculateHormoziOfferScore } from '../utils/hormoziOfferCalculator';
import { Sparkles, Shield, Gift, Clock, Flame, ChevronDown, ChevronUp, CheckCircle, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';

interface GrandSlamOfferCardProps {
  item: CatalogItem;
  onUpdateItem: (updated: CatalogItem) => void;
}

export const GrandSlamOfferCard: React.FC<GrandSlamOfferCardProps> = ({ item, onUpdateItem }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [newBonusName, setNewBonusName] = useState('');
  const [newBonusVal, setNewBonusVal] = useState(197);

  // Initialize bonuses if empty
  const defaultBonuses: StackableBonus[] = [
    { id: 'b1', name: 'Fast-Action Sprint Blueprints', perceivedValue: 297, active: true, desc: 'Pre-built workflows to launch instantly' },
    { id: 'b2', name: '1-on-1 Onboarding Strategy Audit', perceivedValue: 497, active: false, desc: 'Private 30-min setup call with lead specialist' },
    { id: 'b3', name: 'Plug-and-Play Swipe Files & Assets', perceivedValue: 197, active: false, desc: 'Ready-to-use templates and copy swipes' }
  ];

  const bonuses = item.bonuses && item.bonuses.length > 0 ? item.bonuses : defaultBonuses;
  const itemWithBonuses: CatalogItem = {
    ...item,
    bonuses,
    guaranteeType: item.guaranteeType || 'guar_30day',
    tangibleOutcome: item.tangibleOutcome ?? (item.id === '1' ? 'Deliver client design revisions in 48 hours instead of 14 days' : 'Fully migrated team workspace in 72 hours')
  };

  const hormozi = calculateHormoziOfferScore(itemWithBonuses);

  const handleUpdate = (patch: Partial<CatalogItem>) => {
    onUpdateItem({
      ...itemWithBonuses,
      ...patch
    });
  };

  const handleToggleBonus = (bonusId: string) => {
    const updatedBonuses = bonuses.map(b => b.id === bonusId ? { ...b, active: !b.active } : b);
    handleUpdate({ bonuses: updatedBonuses });
  };

  const handleAddBonus = () => {
    if (!newBonusName.trim()) return;
    const newB: StackableBonus = {
      id: `b_custom_${Date.now()}`,
      name: newBonusName.trim(),
      perceivedValue: newBonusVal,
      active: true,
      desc: 'Custom high-perceived-value stackable asset'
    };
    handleUpdate({ bonuses: [...bonuses, newB] });
    setNewBonusName('');
    setNewBonusVal(197);
  };

  return (
    <div className="mt-4 pt-4 border-t-2 border-[var(--border)] bg-[var(--surface-muted)]/50 rounded-xl p-3 sm:p-4 transition-all">
      {/* Mini Header Summary */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Sparkles size={14} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[var(--ink)] font-poppins">
                Alex Hormozi $100M Offer Architecture
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                hormozi.score >= 8.5 ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/30' :
                hormozi.score >= 6.5 ? 'bg-blue-500/15 text-blue-700 border border-blue-500/30' :
                'bg-amber-500/15 text-amber-700 border border-amber-500/30'
              }`}>
                Offer Score: {hormozi.score} / 10
              </span>
            </div>
            <p className="text-[10px] text-[var(--ink-muted)]">
              {hormozi.grade} • Guaranteed risk-reversal & bonuses calculated automatically
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs font-bold text-[var(--accent)] hover:text-[var(--accent-vivid)] flex items-center gap-1 transition-colors px-2.5 py-1 rounded-lg hover:bg-[var(--surface)]"
        >
          <span>{isExpanded ? 'Collapse Offer Framework' : 'Configure $100M Offer Details'}</span>
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Expanded Offer Builder */}
      {isExpanded && (
        <div className="mt-4 space-y-4 pt-3 border-t border-[var(--border)] animate-in fade-in duration-200">
          {/* 1. Target Avatar & Tangible Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Assigned Target Generation / ICP
              </label>
              <select
                value={itemWithBonuses.targetAvatarId || 'millennials'}
                onChange={e => handleUpdate({ targetAvatarId: e.target.value })}
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500"
              >
                {TARGET_AVATARS.map(avatar => (
                  <option key={avatar.id} value={avatar.id}>
                    {avatar.name} ({avatar.generation})
                  </option>
                ))}
              </select>
              <span className="text-[9px] text-[var(--ink-muted)] block mt-1">
                Ties this product to specific messaging and channels in the Lead Engine Plan.
              </span>
            </div>

            <div>
              <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block mb-1">
                Tangible Dream Transformation Outcome
              </label>
              <input
                type="text"
                value={itemWithBonuses.tangibleOutcome || ''}
                onChange={e => handleUpdate({ tangibleOutcome: e.target.value })}
                placeholder="e.g. Cut review cycles from 14 days to 48 hours..."
                className="w-full bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs font-medium text-[var(--ink)] p-2 focus:outline-none focus:border-blue-500"
              />
              <span className="text-[9px] text-[var(--ink-muted)] block mt-1">
                Concrete promised results automatically elevate the Dream Outcome score.
              </span>
            </div>
          </div>

          {/* 2. Risk-Reversal Guarantees */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider flex items-center gap-1.5">
              <Shield size={12} className="text-emerald-500" />
              <span>Risk-Reversal Guarantee (Calculates Perceived Likelihood)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div 
                onClick={() => handleUpdate({ guaranteeType: 'none' })}
                className={`p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                  (itemWithBonuses.guaranteeType || 'none') === 'none'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink-muted)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--ink)]">No Guarantee</span>
                  <span className="text-[9px] font-mono text-amber-600">Likelihood: Low (4/10)</span>
                </div>
                <p className="text-[10px] text-[var(--ink-muted)] mt-1">Prospect carries all risk. Lower conversion rate.</p>
              </div>

              {GUARANTEE_OPTIONS.map(g => {
                const isSelected = itemWithBonuses.guaranteeType === g.id;
                return (
                  <div
                    key={g.id}
                    onClick={() => handleUpdate({ guaranteeType: g.id as any })}
                    className={`p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink-muted)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--ink)]">{g.name}</span>
                      <span className="text-[9px] font-mono text-emerald-600">+{g.conversionImpact}% Conv</span>
                    </div>
                    <p className="text-[10px] text-[var(--ink-muted)] mt-1">{g.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Stackable Bonuses */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-[var(--ink-muted)] uppercase tracking-wider flex items-center gap-1.5">
                <Gift size={12} className="text-purple-500" />
                <span>Stackable Value Bonuses (Breaks Down Effort & Time Delay)</span>
              </label>
              <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                Active Bonus Value: ${hormozi.totalBonusValue.toLocaleString()}
              </span>
            </div>

            <div className="space-y-1.5">
              {bonuses.map(bonus => (
                <div
                  key={bonus.id}
                  onClick={() => handleToggleBonus(bonus.id)}
                  className={`flex items-center justify-between p-2 rounded-xl border-2 cursor-pointer transition-all ${
                    bonus.active
                      ? 'bg-purple-500/10 border-purple-500/40 text-[var(--ink)]'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={bonus.active}
                      onChange={() => {}} // handled by parent div
                      className="rounded text-purple-600 focus:ring-0"
                    />
                    <div>
                      <span className="text-xs font-bold block">{bonus.name}</span>
                      <span className="text-[9px] text-[var(--ink-muted)]">{bonus.desc}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-purple-600 shrink-0">
                    ${bonus.perceivedValue} Val
                  </span>
                </div>
              ))}
            </div>

            {/* Quick add custom bonus */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                placeholder="Add custom bonus (e.g. Masterclass, Swipe files)..."
                value={newBonusName}
                onChange={e => setNewBonusName(e.target.value)}
                className="flex-1 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs p-1.5 focus:outline-none focus:border-purple-500"
              />
              <div className="flex items-center gap-1">
                <span className="text-xs font-mono text-[var(--ink-muted)]">$</span>
                <input
                  type="number"
                  value={newBonusVal}
                  onChange={e => setNewBonusVal(parseInt(e.target.value) || 0)}
                  className="w-16 bg-[var(--surface)] border-2 border-[var(--border)] rounded-xl text-xs p-1.5 text-right font-mono"
                />
              </div>
              <button
                type="button"
                onClick={handleAddBonus}
                className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shrink-0 shadow-sm"
              >
                + Add
              </button>
            </div>
          </div>

          {/* 4. Automated Hormozi Value Equation Display */}
          <div className="p-3 bg-[var(--surface)] border-2 border-[var(--border)] rounded-2xl shadow-[0_4px_0_var(--border)]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 border-b border-[var(--border)] gap-2">
              <div>
                <h5 className="text-xs font-extrabold text-[var(--ink)] font-poppins flex items-center gap-1.5">
                  <span>Hormozi Value Equation Diagnostics</span>
                  <span className="text-[10px] text-[var(--ink-muted)] font-normal font-sans">(Calculated Automatically)</span>
                </h5>
                <p className="text-[10px] text-[var(--ink-muted)]">
                  Value = (Dream Outcome × Likelihood) ÷ (Time Delay × Effort)
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black font-mono text-emerald-600">
                  {hormozi.score} / 10
                </span>
                <span className="text-[9px] text-[var(--ink-muted)] block">Grand Slam Rating</span>
              </div>
            </div>

            {/* 4 Pillars Gauge */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-[9px] font-bold uppercase text-[var(--ink-muted)] block">Dream Outcome</span>
                <span className="text-base font-black font-mono text-emerald-600">{hormozi.dreamOutcome}/10</span>
                <span className="text-[9px] text-[var(--ink-muted)] block mt-0.5">Higher is better</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-[9px] font-bold uppercase text-[var(--ink-muted)] block">Perceived Likelihood</span>
                <span className="text-base font-black font-mono text-blue-600">{hormozi.perceivedLikelihood}/10</span>
                <span className="text-[9px] text-[var(--ink-muted)] block mt-0.5">Risk-reversal backed</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-[9px] font-bold uppercase text-[var(--ink-muted)] block">Time Delay</span>
                <span className="text-base font-black font-mono text-amber-600">{hormozi.timeDelay}/10</span>
                <span className="text-[9px] text-[var(--ink-muted)] block mt-0.5">Lower is better</span>
              </div>
              <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="text-[9px] font-bold uppercase text-[var(--ink-muted)] block">Effort & Sacrifice</span>
                <span className="text-base font-black font-mono text-purple-600">{hormozi.effortSacrifice}/10</span>
                <span className="text-[9px] text-[var(--ink-muted)] block mt-0.5">Lower is better</span>
              </div>
            </div>

            {/* Diagnostic advice */}
            {hormozi.feedback.length > 0 && (
              <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-amber-800 flex items-center gap-1">
                  <AlertTriangle size={11} />
                  <span>Strategic Optimization Levers:</span>
                </span>
                {hormozi.feedback.map((f, i) => (
                  <p key={i} className="text-[10px] text-amber-900/90 pl-3.5 relative before:content-['•'] before:absolute before:left-1">
                    {f}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
