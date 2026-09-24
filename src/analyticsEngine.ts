import { MonthlyMetricSnapshot, ActionAuditLog, SkillGapAnalysis, DecisionCategory } from './reviewTypes';

export class AnalyticsEngine {
  /**
   * Evaluates historical decisions to identify managerial skill gaps.
   */
  public static analyzeSkillGaps(
    snapshots: MonthlyMetricSnapshot[],
    logs: ActionAuditLog[]
  ): SkillGapAnalysis[] {
    const gaps: SkillGapAnalysis[] = [];
    const totalMonths = snapshots.length;

    if (totalMonths === 0) {
      return [
        {
          competency: 'Financial Acumen',
          score: 70,
          observedPattern: 'Initial baseline setup. No multi-month financial drift detected yet.',
          recommendation: 'Track organic revenue generation vs. reliance on one-time injections as turns advance.'
        },
        {
          competency: 'Operational Efficiency',
          score: 75,
          observedPattern: 'Initial allocation baseline established.',
          recommendation: 'Dynamically reallocate resources to high-performing channels as conversion data surfaces.'
        },
        {
          competency: 'People & Culture',
          score: 80,
          observedPattern: 'Team stress index within stable operating margins.',
          recommendation: 'Monitor monthly hours workload and hire specialists before stress passes 65%.'
        },
        {
          competency: 'Growth Execution',
          score: 72,
          observedPattern: 'Awaiting first campaign conversion cycle.',
          recommendation: 'Validate channel-market fit through disciplined multi-channel experimentation.'
        }
      ];
    }

    // 1. Evaluate Financial Acumen (Budget Reinvestment Efficiency)
    const totalCompanyInjections = snapshots.reduce((acc, s) => acc + s.budgetAddedByCompany, 0);
    const totalRevenueGenerated = snapshots.reduce((acc, s) => acc + s.grossRevenue, 0);
    const totalReinvested = snapshots.reduce((acc, s) => acc + s.budgetGeneratedByRevenue, 0);

    if (totalRevenueGenerated > 0 && totalCompanyInjections > totalRevenueGenerated * 0.5) {
      gaps.push({
        competency: 'Financial Acumen',
        score: Math.max(35, Math.min(60, Math.round(50 - (totalCompanyInjections / (totalRevenueGenerated + 1)) * 15))),
        observedPattern: 'High reliance on corporate budget top-ups rather than building a self-sustaining revenue engine.',
        recommendation: 'Focus on improving payback periods and conversion efficiency before requesting higher capital allocations.'
      });
    } else if (totalReinvested > totalCompanyInjections || totalRevenueGenerated >= 8000) {
      gaps.push({
        competency: 'Financial Acumen',
        score: Math.min(95, 78 + Math.min(17, Math.floor(totalRevenueGenerated / 2000))),
        observedPattern: 'Successfully funded operational growth primarily through disciplined revenue reinvestment.',
        recommendation: 'Maintain tight unit economics and explore selective leverage opportunities to accelerate growth.'
      });
    } else {
      gaps.push({
        competency: 'Financial Acumen',
        score: 72,
        observedPattern: 'Balanced financial pacing; revenue covers operational burns with moderate reserve buffering.',
        recommendation: 'Increase margin retention by optimizing high-converting core offers.'
      });
    }

    // 2. Evaluate People & Culture (HR neglect vs. over-pumping)
    const avgBurnout = snapshots.reduce((acc, s) => acc + s.teamBurnout, 0) / totalMonths;
    const hrActions = logs.filter(l => l.category === 'HR').length;
    const latestBurnout = snapshots[snapshots.length - 1]?.teamBurnout || 0;

    if (avgBurnout > 70 && hrActions < totalMonths * 0.3) {
      gaps.push({
        competency: 'People & Culture',
        score: Math.max(25, Math.round(60 - (avgBurnout - 60) * 1.5)),
        observedPattern: 'Team burnout escalated above 70% while HR interventions and capacity relief remained under-prioritized.',
        recommendation: 'Proactively balance high operational output with preventative workload capacity adjustments and wellness initiatives.'
      });
    } else if (latestBurnout <= 45) {
      gaps.push({
        competency: 'People & Culture',
        score: 90,
        observedPattern: 'Excellent workload distribution and low team friction maintained across operating cycles.',
        recommendation: 'Sustain current rhythm; consider introducing specialized talent to expand maximum capacity safely.'
      });
    } else {
      gaps.push({
        competency: 'People & Culture',
        score: Math.max(40, Math.round(100 - avgBurnout * 0.6)),
        observedPattern: `Moderate fatigue footprint (${Math.round(avgBurnout)}% avg stress index). Team is absorbing workload with manageable strain.`,
        recommendation: 'Keep a close eye on monthly hour allocations to prevent acute burn spikes during campaign pushes.'
      });
    }

    // 3. Evaluate Operational Efficiency (Allocation Rigidity & Tool Leverage)
    const mktAllocations = snapshots.map(s => s.budgetAllocationRatio.MARKETING || 0);
    const isStaticAllocation = totalMonths >= 3 && mktAllocations.every(val => Math.abs(val - mktAllocations[0]) < 0.05);
    const opsActions = logs.filter(l => l.category === 'OPERATIONS').length;

    if (isStaticAllocation) {
      gaps.push({
        competency: 'Operational Efficiency',
        score: 52,
        observedPattern: 'Budget allocations remained static month-over-month despite market micro-fluctuations and varying channel returns.',
        recommendation: 'Dynamically shift budget from saturated channels into operational bottlenecks as performance signals trigger.'
      });
    } else if (opsActions >= 2 || (snapshots[snapshots.length - 1]?.budgetAllocationRatio.OPERATIONS || 0) > 0.15) {
      gaps.push({
        competency: 'Operational Efficiency',
        score: 86,
        observedPattern: 'Agile allocation strategy pairing efficiency automation tools with modular action stacks.',
        recommendation: 'Continue eliminating recurring execution waste with tooling and automated sequences.'
      });
    } else {
      gaps.push({
        competency: 'Operational Efficiency',
        score: 70,
        observedPattern: 'Functional operational throughput, with room to unlock higher leverage through workflow tooling.',
        recommendation: 'Audit time-intensive actions and equip productivity tools to lower monthly focus hour requirements.'
      });
    }

    // 4. Evaluate Growth Execution (Campaign Yield & CAC Efficiency)
    const latestSnapshot = snapshots[snapshots.length - 1];
    const totalCampaignRev = snapshots.reduce((acc, s) => acc + s.revenueBreakdown.marketingCampaigns, 0);
    const totalMarketingSpend = logs.filter(l => l.category === 'MARKETING').reduce((acc, l) => acc + l.cost, 0);
    const roas = totalMarketingSpend > 0 ? (totalCampaignRev / totalMarketingSpend) : 2.5;

    if (roas < 1.2 && totalMarketingSpend > 800) {
      gaps.push({
        competency: 'Growth Execution',
        score: 48,
        observedPattern: 'Marketing spend scaling outpacing incremental revenue returns (low blended ROAS).',
        recommendation: 'Refine value hooks and tighten audience targeting before expanding paid campaign spend.'
      });
    } else if (roas >= 2.5 || (latestSnapshot && latestSnapshot.grossRevenue > 5000)) {
      gaps.push({
        competency: 'Growth Execution',
        score: 92,
        observedPattern: 'High-leverage growth engine delivering profitable CAC-to-LTV ratios and consistent demand generation.',
        recommendation: 'Scale highest-performing customer segment offers while activating automated referral loops.'
      });
    } else {
      gaps.push({
        competency: 'Growth Execution',
        score: 74,
        observedPattern: 'Solid campaign baseline generating predictable lead flow across chosen customer touchpoints.',
        recommendation: 'Test stackable bonuses or risk-reversal guarantees to increase checkout conversion rates.'
      });
    }

    return gaps;
  }

  /**
   * Helper to categorize actions into DecisionCategory.
   */
  public static categorizeAction(actionId: string): DecisionCategory {
    if (actionId.includes('tool') || actionId.includes('crm') || actionId.includes('seo_suite') || actionId.includes('ad_opt')) {
      return 'OPERATIONS';
    }
    if (actionId.includes('team') || actionId.includes('tm_') || actionId.includes('wellness') || actionId.includes('hire')) {
      return 'HR';
    }
    if (actionId.includes('price') || actionId.includes('budget') || actionId.includes('injection') || actionId.includes('loan')) {
      return 'FINANCE';
    }
    if (actionId.includes('framework') || actionId.includes('position') || actionId.includes('segment') || actionId.includes('strategy')) {
      return 'STRATEGY';
    }
    return 'MARKETING';
  }
}
