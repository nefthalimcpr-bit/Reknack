import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  MessageSquareQuote, 
  Target, 
  Layers, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink,
  Tag
} from 'lucide-react';
import { BuyerPersona } from '../App';
import { PERSONA_INTELLIGENCE_DATA, PersonaIntelligence } from '../data/personaData';

interface PersonaDeepDiveModalProps {
  persona: BuyerPersona | null;
  segmentName: string;
  isOpen: boolean;
  onClose: () => void;
  catalog?: any[];
  campaigns?: any[];
  activeTacticIds?: string[];
  onAddKeywordsToOffer?: (keywords: string[]) => void;
  onNavigateTab?: (tabName: string) => void;
}

type ModalTab = 'positioning' | 'products' | 'metrics' | 'tactics' | 'feedback';

export const PersonaDeepDiveModal: React.FC<PersonaDeepDiveModalProps> = ({
  persona,
  segmentName,
  isOpen,
  onClose,
  catalog = [],
  campaigns = [],
  activeTacticIds = [],
  onAddKeywordsToOffer,
  onNavigateTab
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('positioning');

  if (!isOpen || !persona) return null;

  // Retrieve rich intelligence data or fallback
  const intelligence: PersonaIntelligence = PERSONA_INTELLIGENCE_DATA[persona.id] || {
    id: persona.id,
    segmentId: 'millennials',
    label: persona.label,
    size: persona.size,
    crmPercentage: 35,
    priority: persona.priority,
    corePain: persona.corePain,
    searchPains: persona.searchPains,
    buyingTriggers: persona.buyingTriggers,
    unlockRequirement: { description: 'Unlocked Persona' },
    positioning: {
      angle: 'Targeted High-Efficiency Messaging',
      headlineHook: 'Accelerate operational impact and eliminate recurring friction.',
      resonanceQuote: '"We prioritize tools that show clear ROI within the first 14 days."'
    },
    tiedProductProfiles: [
      {
        productName: 'Core Product & Service Offering',
        productType: 'Primary Solution Package',
        recommendedPricing: '$49 - $199/mo',
        productFit: 'High - matches core pain point resolution.'
      }
    ],
    crmMetrics: {
      avgRevenueGenerated: 32000,
      projectedDeals: 15,
      winRatePct: 29.5,
      avgDealSize: 2130,
      cacBenchmark: 210,
      ltvBenchmark: 3800
    },
    seasonality: {
      peakQuarter: 'Q1 & Q3 Planning Waves',
      buyingCadence: 'Quarterly tool budget assessments',
      urgencyWindow: 'Mid-month project bottlenecks'
    },
    effectiveChannelsAndGatheringHubs: [
      {
        channel: 'Industry Forums, Reddit & Discord Hubs',
        gatheringStyle: 'Peer review benchmarks and tool comparisons',
        recommendedTactic: 'Organic Social, Short-Form Hooks & Executive Authority',
        resonanceScore: 92
      }
    ],
    customerFeedbackQuotes: [
      {
        author: 'Verified Lead',
        role: persona.label,
        quote: '"The value proposition addressed our immediate operational bottlenecks directly."',
        sentiment: 'positive',
        suggestedAction: 'Keep pricing and trial terms transparent on landing page.'
      }
    ]
  };

  // Find active campaign hook
  const activeCampaign = campaigns.find(c => c.status === 'ACTIVE') || campaigns[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#0c1a14] text-white border-2 border-[#429E69] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-5 sm:p-6 bg-[#183A27] border-b border-[#429E69]/30 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E0F4ED] text-[#183A27] border border-[#429E69]">
                {segmentName}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#429E69] text-white">
                {persona.priority}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#0c1a14] text-[#A3E3C8] border border-[#429E69]/40">
                CRM Share: {intelligence.crmPercentage}% ({persona.size})
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-black !text-white tracking-tight leading-snug">
              {persona.label}
            </h3>
            
            <p className="text-xs text-white/80 leading-relaxed">
              Detailed demographic intelligence, campaign positioning, tied products, and customer feedback.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-start">
            <div className="text-right hidden sm:block mr-2">
              <span className="text-[11px] font-mono text-white/60 block uppercase">Est. Revenue</span>
              <span className="text-base font-mono font-black text-[#A3E3C8]">
                ${intelligence.crmMetrics.avgRevenueGenerated.toLocaleString()}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex overflow-x-auto bg-[#10271c] border-b border-[#429E69]/20 px-4 pt-2 gap-1.5 scrollbar-none">
          <button
            onClick={() => setActiveTab('positioning')}
            className={`px-3 py-2 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'positioning'
                ? 'bg-[#0c1a14] text-[#A3E3C8] border-t-2 border-x-2 border-[#429E69] shadow-sm'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Target size={13} className="text-[#429E69]" />
            <span>Positioning & Hook</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-2 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'products'
                ? 'bg-[#0c1a14] text-[#A3E3C8] border-t-2 border-x-2 border-[#429E69] shadow-sm'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers size={13} className="text-[#429E69]" />
            <span>Tied Products & Offers</span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-3 py-2 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'metrics'
                ? 'bg-[#0c1a14] text-[#A3E3C8] border-t-2 border-x-2 border-[#429E69] shadow-sm'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <TrendingUp size={13} className="text-[#429E69]" />
            <span>CRM Data & Seasonality</span>
          </button>

          <button
            onClick={() => setActiveTab('tactics')}
            className={`px-3 py-2 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'tactics'
                ? 'bg-[#0c1a14] text-[#A3E3C8] border-t-2 border-x-2 border-[#429E69] shadow-sm'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users size={13} className="text-[#429E69]" />
            <span>Effective Channels & Hubs</span>
          </button>

          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-3 py-2 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'feedback'
                ? 'bg-[#0c1a14] text-[#A3E3C8] border-t-2 border-x-2 border-[#429E69] shadow-sm'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <MessageSquareQuote size={13} className="text-[#429E69]" />
            <span>Customer Feedback ({intelligence.customerFeedbackQuotes.length})</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-[#0c1a14]">
          {/* TAB 1: POSITIONING & HOOK */}
          {activeTab === 'positioning' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#429E69]"></span>
                  <span className="text-xs font-mono uppercase font-bold text-[#A3E3C8]">
                    Target Positioning Strategy
                  </span>
                </div>
                <h4 className="text-base font-black !text-white">
                  {intelligence.positioning.angle}
                </h4>
                <p className="text-xs text-white/90 leading-relaxed font-normal">
                  <strong>Headline Hook:</strong> &ldquo;{intelligence.positioning.headlineHook}&rdquo;
                </p>
                <div className="p-3 rounded-lg bg-[#0c1a14]/80 border border-[#429E69]/20 text-xs italic text-[#A3E3C8] leading-relaxed">
                  {intelligence.positioning.resonanceQuote}
                </div>
              </div>

              {/* Core Pain Point & Buying Triggers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#183A27]/40 border border-[#429E69]/30 space-y-2">
                  <span className="text-xs font-bold uppercase text-[#E0F4ED] block">
                    Core Pain Point Addressed:
                  </span>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {persona.corePain}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#183A27]/40 border border-[#429E69]/30 space-y-2">
                  <span className="text-xs font-bold uppercase text-[#A3E3C8] block">
                    Buying Trigger & Decision Catalyst:
                  </span>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {persona.buyingTriggers}
                  </p>
                </div>
              </div>

              {/* Campaign Tie-in */}
              {activeCampaign && (
                <div className="p-4 rounded-xl bg-[#10271c] border border-[#429E69]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-[#A3E3C8] uppercase font-bold">
                      Active Campaign Tie-In
                    </span>
                    <h5 className="text-xs font-black !text-white">
                      {activeCampaign.name}
                    </h5>
                    <p className="text-xs text-white/80 line-clamp-1">
                      Targeting hook: &ldquo;{activeCampaign.channelStrategy}&rdquo;
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateTab?.('Campaign');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-colors shrink-0 flex items-center gap-1 self-start sm:self-auto"
                  >
                    <span>View Campaign</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              )}

              {/* Search Keywords */}
              <div className="p-4 rounded-xl bg-[#183A27]/30 border border-[#429E69]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-[#E0F4ED]">
                    High-Intent Search Keywords (Pains to Address):
                  </span>
                  <button
                    onClick={() => onAddKeywordsToOffer?.(persona.searchPains)}
                    className="px-2.5 py-1 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    <Sparkles size={11} />
                    <span>+ Add Keywords to Active Offer</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {persona.searchPains.map(kw => (
                    <span key={kw} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#0c1a14] border border-[#429E69]/40 text-[#A3E3C8]">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS & OFFERS */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-black !text-white">
                    Tied Products & Recommended Offers
                  </h4>
                  <p className="text-xs text-white/80">
                    Product types and catalog packages tailored to solve this persona&apos;s friction.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateTab?.('Offers');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-colors flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Tag size={12} />
                  <span>Manage in Offers Tab</span>
                </button>
              </div>

              {/* Recommended Product Profiles for this Persona */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {intelligence.tiedProductProfiles.map((prod, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#183A27]/60 border border-[#429E69]/40 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#A3E3C8] uppercase">
                        {prod.productType}
                      </span>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#0c1a14] text-white border border-[#429E69]/30">
                        {prod.recommendedPricing}
                      </span>
                    </div>
                    <h5 className="text-xs sm:text-sm font-black !text-white">
                      {prod.productName}
                    </h5>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {prod.productFit}
                    </p>
                  </div>
                ))}
              </div>

              {/* Player's Live Catalog Items */}
              {catalog.length > 0 && (
                <div className="p-4 rounded-xl bg-[#10271c] border border-[#429E69]/30 space-y-3">
                  <span className="text-xs font-bold uppercase text-[#A3E3C8] block">
                    Active Offers in Your Catalog:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {catalog.slice(0, 4).map((c: any) => (
                      <div key={c.id} className="p-3 rounded-lg bg-[#0c1a14] border border-[#429E69]/30 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold !text-white block">{c.name}</span>
                          <span className="text-[11px] text-white/70 block uppercase font-mono">{c.type || 'Core'} Offer</span>
                        </div>
                        <span className="text-xs font-mono font-black text-[#A3E3C8]">
                          ${c.price?.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CRM METRICS & SEASONALITY */}
          {activeTab === 'metrics' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-black !text-white">
                  CRM Performance Data & Buying Seasonality
                </h4>
                <p className="text-xs text-white/80">
                  Historical conversion numbers, revenue attribution, and annual purchasing windows.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">Est. Revenue Generated</span>
                  <span className="text-lg font-mono font-black text-[#A3E3C8] block mt-0.5">
                    ${intelligence.crmMetrics.avgRevenueGenerated.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-white/60 block mt-0.5">from {intelligence.crmMetrics.projectedDeals} Closed Accounts</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">Win Rate %</span>
                  <span className="text-lg font-mono font-black text-white block mt-0.5">
                    {intelligence.crmMetrics.winRatePct}%
                  </span>
                  <span className="text-[11px] text-[#A3E3C8] block mt-0.5">Target &gt; 25%</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">Average Deal Size</span>
                  <span className="text-lg font-mono font-black text-white block mt-0.5">
                    ${intelligence.crmMetrics.avgDealSize.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-white/60 block mt-0.5">Per Contract</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">CAC Benchmark</span>
                  <span className="text-lg font-mono font-black text-[#A3E3C8] block mt-0.5">
                    ${intelligence.crmMetrics.cacBenchmark}
                  </span>
                  <span className="text-[11px] text-white/60 block mt-0.5">Target Acquisition</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">LTV Benchmark</span>
                  <span className="text-lg font-mono font-black text-white block mt-0.5">
                    ${intelligence.crmMetrics.ltvBenchmark.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-[#A3E3C8] block mt-0.5">~{(intelligence.crmMetrics.ltvBenchmark / intelligence.crmMetrics.cacBenchmark).toFixed(1)}x LTV:CAC Ratio</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#183A27]/60 border border-[#429E69]/30">
                  <span className="text-[11px] font-mono text-white/70 block uppercase">CRM Persona Size</span>
                  <span className="text-lg font-mono font-black text-[#A3E3C8] block mt-0.5">
                    {intelligence.crmPercentage}%
                  </span>
                  <span className="text-[11px] text-white/60 block mt-0.5">{persona.size}</span>
                </div>
              </div>

              {/* Seasonality */}
              <div className="p-4 rounded-xl bg-[#183A27]/40 border border-[#429E69]/40 space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar size={15} className="text-[#429E69]" />
                  <span className="text-xs font-mono uppercase font-bold text-[#A3E3C8]">
                    Seasonality & Purchasing Windows
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-[#0c1a14] border border-[#429E69]/20">
                    <span className="text-[11px] font-mono text-white/60 uppercase block">Peak Buying Quarter:</span>
                    <span className="text-xs font-bold text-white block mt-1">{intelligence.seasonality.peakQuarter}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0c1a14] border border-[#429E69]/20">
                    <span className="text-[11px] font-mono text-white/60 uppercase block">Buying Cadence:</span>
                    <span className="text-xs font-bold text-white block mt-1">{intelligence.seasonality.buyingCadence}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0c1a14] border border-[#429E69]/20">
                    <span className="text-[11px] font-mono text-white/60 uppercase block">Urgency Window:</span>
                    <span className="text-xs font-bold text-white block mt-1">{intelligence.seasonality.urgencyWindow}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: EFFECTIVE CHANNELS & TACTICS */}
          {activeTab === 'tactics' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-black !text-white">
                    Effective Acquisition Channels & Gathering Hubs
                  </h4>
                  <p className="text-xs text-white/80">
                    Where this persona spends time and the exact marketing tactics that resonate with them.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateTab?.('Tactics');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-colors flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Target size={12} />
                  <span>Adjust in Tactics Tab</span>
                </button>
              </div>

              {/* Channels list */}
              <div className="space-y-3">
                {intelligence.effectiveChannelsAndGatheringHubs.map((hub, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#183A27]/60 border border-[#429E69]/40 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h5 className="text-xs sm:text-sm font-black !text-white flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-[#429E69]" />
                        <span>{hub.channel}</span>
                      </h5>
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#0c1a14] text-[#A3E3C8] border border-[#429E69]/30 self-start sm:self-auto">
                        Resonance: {hub.resonanceScore}%
                      </span>
                    </div>

                    <p className="text-xs text-white/90 leading-relaxed font-normal">
                      <strong>Gathering Behavior:</strong> {hub.gatheringStyle}
                    </p>

                    <div className="p-2.5 rounded-lg bg-[#0c1a14] border border-[#429E69]/20 text-xs text-[#A3E3C8]">
                      <strong>Recommended Tactic Alignment:</strong> {hub.recommendedTactic}
                    </div>
                  </div>
                ))}
              </div>

              {/* Active Tactics check */}
              <div className="p-4 rounded-xl bg-[#10271c] border border-[#429E69]/30 space-y-2">
                <span className="text-xs font-bold uppercase text-[#E0F4ED] block">
                  Active Tactics Applied in Your Engine ({activeTacticIds.length} Selected):
                </span>
                <p className="text-xs text-white/80 leading-relaxed">
                  Tactics with direct persona affinity reduce your Customer Acquisition Cost (CAC) and lift monthly conversion rates.
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: CUSTOMER FEEDBACK & QUOTES */}
          {activeTab === 'feedback' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-black !text-white">
                    Qualitative Customer Feedback & Buying Sentiments
                  </h4>
                  <p className="text-xs text-white/80">
                    Real quotes from this buyer persona with actionable hints on what to improve in your offers and tactics.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {intelligence.customerFeedbackQuotes.map((fb, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#183A27]/60 border border-[#429E69]/40 space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-[#0c1a14] border border-[#429E69] flex items-center justify-center font-bold text-xs text-[#A3E3C8]">
                          {fb.author[0]}
                        </span>
                        <div>
                          <span className="text-xs font-black !text-white block">{fb.author}</span>
                          <span className="text-[11px] text-white/70 block">{fb.role}</span>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold self-start sm:self-auto ${
                        fb.sentiment === 'positive' 
                          ? 'bg-[#429E69]/20 text-[#A3E3C8] border border-[#429E69]/40'
                          : fb.sentiment === 'high_intent'
                          ? 'bg-[#E0F4ED] text-[#183A27] font-black'
                          : 'bg-[#2D6A4F]/30 text-white border border-[#429E69]/30'
                      }`}>
                        {fb.sentiment === 'positive' ? '✓ Positive Resonance' : fb.sentiment === 'high_intent' ? '★ High Intent Closed' : '⚙ Actionable Critique'}
                      </span>
                    </div>

                    <p className="text-xs italic text-white/95 leading-relaxed bg-[#0c1a14]/60 p-3 rounded-lg border border-[#429E69]/20">
                      {fb.quote}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-[#A3E3C8] font-mono">
                        💡 <strong>Suggested Pivot:</strong> {fb.suggestedAction}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => {
                            onClose();
                            onNavigateTab?.('Offers');
                          }}
                          className="px-2 py-1 rounded bg-[#0c1a14] hover:bg-white/10 text-white text-xs font-bold border border-[#429E69]/40 transition-colors"
                        >
                          Adjust Offer
                        </button>
                        <button
                          onClick={() => {
                            onClose();
                            onNavigateTab?.('Tactics');
                          }}
                          className="px-2 py-1 rounded bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-colors"
                        >
                          Adjust Tactics
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="p-4 bg-[#183A27] border-t border-[#429E69]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-white/80">
            <Sparkles size={14} className="text-[#429E69]" />
            <span>Target Market Intelligence • {segmentName}</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => onAddKeywordsToOffer?.(persona.searchPains)}
              className="px-3.5 py-2 rounded-xl bg-[#429E69] hover:bg-[#2D6A4F] text-white text-xs font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-sm flex-1 sm:flex-initial"
            >
              <Sparkles size={12} />
              <span>+ Add Keywords to Active Offer</span>
            </button>
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
