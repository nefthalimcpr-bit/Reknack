import { 
  MonthlyMetricSnapshot, 
  ActionAuditLog, 
  SkillGapAnalysis, 
  DecisionCategory, 
  ExecutiveEvaluationContext 
} from './reviewTypes';

export class AnalyticsEngine {
  /**
   * Evaluates managerial decisions and operational actions to compute gradual
   * competency optimization scores (0-100) across key executive domains:
   * 1. Budgeting & Resource Management
   * 2. Analytical Prioritization & Strategy
   * 3. People & Culture
   * 4. Campaign & Growth Execution
   */
  public static analyzeSkillGaps(
    input: MonthlyMetricSnapshot[] | ExecutiveEvaluationContext,
    optionalLogs?: ActionAuditLog[]
  ): SkillGapAnalysis[] {
    let snapshots: MonthlyMetricSnapshot[] = [];
    let logs: ActionAuditLog[] = [];
    let context: ExecutiveEvaluationContext = { snapshots: [], logs: [] };

    if (Array.isArray(input)) {
      snapshots = input;
      logs = optionalLogs || [];
      context = { snapshots, logs };
    } else {
      context = input;
      snapshots = input.snapshots || [];
      logs = input.logs || [];
    }

    const currentTurn = context.currentTurn ?? 1;
    const budget = context.budget ?? 5000;
    const currentCosts = context.currentCosts ?? 0;
    const businessActions = context.businessActions || [];
    const teamDossiers = context.teamDossiers || {};
    const systemTools = context.systemTools || [];
    const selectedTools = context.selectedTools || [];
    const prioritizedKpis = context.prioritizedKpis || {};
    const prioritizedOpportunity = context.prioritizedOpportunity || null;
    const campaigns = context.campaigns || [];
    const catalog = context.catalog || [];
    const wellnessLevel = context.wellnessLevel || 0;

    const gaps: SkillGapAnalysis[] = [];

    // =========================================================================
    // 1. COMPETENCY: Budgeting & Resource Management
    // "Takes account of good resource management principles for investing in the
    // right things to get better at the skill."
    // =========================================================================
    let budgetScore = 0;
    const budgetDrivers: string[] = [];

    // Factor A: Investing in high-leverage software tools and infrastructure
    const unlockedSystemTools = systemTools.filter((t: any) => t.unlocked);
    const equippedToolsCount = unlockedSystemTools.length + selectedTools.length;
    if (equippedToolsCount >= 3) {
      budgetScore += 35;
      budgetDrivers.push('Equipped 3+ high-leverage operational software tools');
    } else if (equippedToolsCount === 2) {
      budgetScore += 25;
      budgetDrivers.push('Equipped 2 operational productivity suites');
    } else if (equippedToolsCount === 1) {
      budgetScore += 15;
      budgetDrivers.push('Equipped initial high-leverage software tool');
    }

    // Factor B: Prudent capital discipline & spending within allocated means
    if (currentCosts > 0 && currentCosts <= budget) {
      budgetScore += 15;
      const reserve = budget - currentCosts;
      const reserveRatio = budget > 0 ? reserve / budget : 0;
      if (reserveRatio >= 0.15) {
        budgetScore += 15;
        budgetDrivers.push(`Maintained healthy ${Math.round(reserveRatio * 100)}% capital reserve buffer`);
      } else {
        budgetScore += 8;
        budgetDrivers.push('Committed capital within operational budget limits');
      }
    } else if (currentCosts > budget) {
      budgetScore = Math.max(0, budgetScore - 10);
      budgetDrivers.push('Overspent current capital limits');
    }

    // Factor C: Balanced resource allocation across operations, talent, and tactics
    const hasToolingSpend = equippedToolsCount > 0;
    const hasTacticsSpend = businessActions.some((a: any) => (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds || []).length > 0);
    if (hasToolingSpend && hasTacticsSpend) {
      budgetScore += 15;
      budgetDrivers.push('Balanced capital deployment between tooling and tactical execution');
    }

    // Factor D: Historical multi-turn revenue reinvestment & self-sustaining growth
    if (snapshots.length > 0) {
      const totalRev = snapshots.reduce((acc, s) => acc + s.grossRevenue, 0);
      const totalReinvested = snapshots.reduce((acc, s) => acc + s.budgetGeneratedByRevenue, 0);
      const totalInjections = snapshots.reduce((acc, s) => acc + s.budgetAddedByCompany, 0);

      if (totalRev >= 5000) {
        budgetScore += 10;
      }
      if (totalReinvested > totalInjections) {
        budgetScore += 10;
        budgetDrivers.push('Operations funded primarily through earned revenue reinvestment');
      }
    }

    budgetScore = Math.min(100, Math.max(0, budgetScore));

    let budgetPattern = 'Round 1 Initial State: No capital investments or tool allocations committed yet.';
    let budgetRecommendation = 'Invest in high-leverage software tooling, balance marketing vs operational burn, and preserve capital runway.';

    if (budgetScore > 0) {
      const toolText = equippedToolsCount > 0 ? `${equippedToolsCount} high-leverage tool(s) equipped` : 'awaiting tooling';
      const reserveText = currentCosts > 0 && currentCosts <= budget 
        ? `${Math.round(((budget - currentCosts) / Math.max(1, budget)) * 100)}% capital reserves`
        : 'reserves uncommitted';
      budgetPattern = `Disciplined capital allocation with ${toolText} and ${reserveText}. Resource investments reflect scalable operating principles.`;
      budgetRecommendation = equippedToolsCount < 2
        ? 'Equip additional productivity software (e.g. CRM or Automation suites) to reduce recurring labor costs and scale throughput.'
        : 'Continue reinvesting positive cash flows into top-performing channels while maintaining healthy runway buffers.';
    }

    gaps.push({
      competency: 'Budgeting & Resource Management',
      score: budgetScore,
      observedPattern: budgetPattern,
      recommendation: budgetRecommendation
    });

    // =========================================================================
    // 2. COMPETENCY: Analytical Prioritization & Strategy
    // "How well they leverage things from the priorities in the channels and the
    // identified opportunities or bottlenecks to resolve."
    // =========================================================================
    let analyticsScore = 0;
    const analyticsDrivers: string[] = [];

    // Factor A: Leveraging channel priorities
    const prioritizedKpiKeys = Object.keys(prioritizedKpis);
    const kpiCount = prioritizedKpiKeys.length;
    if (kpiCount >= 2) {
      analyticsScore += 35;
      analyticsDrivers.push(`Prioritized ${kpiCount} strategic channel metrics in Growth Analytics`);
    } else if (kpiCount === 1) {
      analyticsScore += 20;
      analyticsDrivers.push('Prioritized core channel KPI in Growth Analytics');
    }

    // Factor B: Diagnosing identified opportunities & bottlenecks
    const hasPrioritizedBottleneck = Boolean(prioritizedOpportunity);
    if (hasPrioritizedBottleneck) {
      analyticsScore += 25;
      analyticsDrivers.push(`Diagnosed active bottleneck: ${prioritizedOpportunity?.actionName || 'Channel Constraint'}`);
    }

    // Factor C: Taking concordance resolution action for the identified bottleneck
    if (hasPrioritizedBottleneck) {
      const hasMatchingTacticAction = businessActions.some((a: any) => 
        (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds || []).length > 0
      );
      const hasMatchingTool = equippedToolsCount > 0;
      if (hasMatchingTacticAction || hasMatchingTool) {
        analyticsScore += 20;
        analyticsDrivers.push('Deployed tactical concordance and tooling to resolve identified bottleneck');
      }
    }

    // Factor D: Channel-to-Segment alignment
    const activeCampaigns = campaigns.filter((c: any) => c.status === 'ACTIVE' || c.isActive);
    if (activeCampaigns.length > 0) {
      analyticsScore += 10;
    }

    // Factor E: Historical attribution & conversion optimization
    if (snapshots.length > 0) {
      const avgCac = snapshots.reduce((acc, s) => acc + s.cac, 0) / snapshots.length;
      if (avgCac < 120) {
        analyticsScore += 10;
        analyticsDrivers.push('Maintained efficient customer acquisition cost trajectory');
      }
    }

    analyticsScore = Math.min(100, Math.max(0, analyticsScore));

    let analyticsPattern = 'Round 1 Initial State: Channel KPIs unprioritized and no operational bottlenecks identified.';
    let analyticsRecommendation = 'Prioritize high-impact channel KPIs in Analytics and diagnose active bottlenecks in the 5-Pillar matrix.';

    if (analyticsScore > 0) {
      const kpiText = kpiCount > 0 ? `${kpiCount} prioritized channel metric(s)` : 'baseline channels';
      const bottleneckText = hasPrioritizedBottleneck 
        ? `active focus on resolving '${prioritizedOpportunity?.actionName}'` 
        : 'ongoing bottleneck auditing';
      analyticsPattern = `Leveraging ${kpiText} with ${bottleneckText}. Analytical decisions directly inform tactical resource deployment.`;
      analyticsRecommendation = !hasPrioritizedBottleneck
        ? 'Audit the 5-Pillar Growth Matrix in Analytics to identify and prioritize active channel bottlenecks for targeted resolution.'
        : 'Continue deploying matching staff specializations and tooling to eliminate the prioritized constraint.';
    }

    gaps.push({
      competency: 'Analytical Prioritization & Strategy',
      score: analyticsScore,
      observedPattern: analyticsPattern,
      recommendation: analyticsRecommendation
    });

    // =========================================================================
    // 3. COMPETENCY: People & Culture
    // "You must distribute tactics and focus points, understand your teams'
    // affinities, help lower their stress, and take other related actions in
    // teams, tactics, and campaigns."
    // =========================================================================
    let peopleScore = 0;
    const peopleDrivers: string[] = [];

    const dossiersList = Object.values(teamDossiers) as any[];

    // Factor A: Distribute tactics and focus points
    const allocatedFocusHours = businessActions.reduce((acc: number, a: any) => acc + (a.allocatedManagerFocus || 0), 0);
    if (allocatedFocusHours >= 8) {
      peopleScore += 25;
      peopleDrivers.push(`Distributed ${allocatedFocusHours} manager focus hours across execution tactics`);
    } else if (allocatedFocusHours >= 4) {
      peopleScore += 15;
      peopleDrivers.push(`Allocated ${allocatedFocusHours} focus hours to tactical sprint`);
    }

    // Distribute tactics across multiple staff members
    const assignedStaffIds = new Set<string>();
    businessActions.forEach((a: any) => {
      (a.assignedEmployeeIds || []).forEach((id: string) => assignedStaffIds.add(id));
    });
    if (assignedStaffIds.size >= 2) {
      peopleScore += 15;
      peopleDrivers.push(`Workload distributed across ${assignedStaffIds.size} team members`);
    } else if (assignedStaffIds.size === 1) {
      peopleScore += 8;
    }

    // Factor B: Understand team affinities & domain specializations
    let affinityMatches = 0;
    businessActions.forEach((a: any) => {
      const employeeIds = a.assignedEmployeeIds || [];
      if (employeeIds.includes('emp_elena') && (a.category === 'MARKETING' || a.channelCategory)) {
        affinityMatches++;
      }
      if (employeeIds.includes('emp_sofia') && (a.category === 'COMMUNITY' || a.category === 'MARKETING')) {
        affinityMatches++;
      }
      if (a.adminSpecialization) {
        employeeIds.forEach((empId: string) => {
          const dos = teamDossiers[empId];
          if (dos && (dos.department === a.adminSpecialization || dos.role?.toLowerCase().includes(a.adminSpecialization.toLowerCase()))) {
            affinityMatches++;
          }
        });
      }
    });

    if (affinityMatches >= 2) {
      peopleScore += 20;
      peopleDrivers.push('Tactical assignments strongly match team members\' core skill affinities');
    } else if (affinityMatches === 1) {
      peopleScore += 12;
      peopleDrivers.push('Assigned team member aligned with domain specialization');
    }

    // Factor C: Help lower stress & proactive wellness
    let avgTeamStress = 50;
    if (dossiersList.length > 0) {
      avgTeamStress = Math.round(dossiersList.reduce((acc, d) => acc + (d.stressLevel || 0), 0) / dossiersList.length);
    }

    if (avgTeamStress <= 40) {
      peopleScore += 20;
      peopleDrivers.push(`Team stress index maintained at healthy low levels (${avgTeamStress}%)`);
    } else if (avgTeamStress <= 60) {
      peopleScore += 10;
      peopleDrivers.push(`Team stress managed within safe operating margins (${avgTeamStress}%)`);
    }

    const hasWellnessAction = wellnessLevel > 0 || dossiersList.some((d: any) => (d.discoveredInsights || []).length > 0);
    if (hasWellnessAction) {
      peopleScore += 10;
      peopleDrivers.push('Proactive stress mitigation and 1-on-1 discovery sessions conducted');
    }

    // Factor D: Prevent repetitive toil overload
    const hasHighToil = dossiersList.some((d: any) => {
      const total = (d.strategicHours || 0) + (d.repetitiveHours || 0);
      return total > 0 && (d.repetitiveHours / total) > 0.7;
    });
    if (dossiersList.length > 0 && !hasHighToil) {
      peopleScore += 10;
      peopleDrivers.push('Repetitive administrative toil kept below burnout thresholds');
    }

    peopleScore = Math.min(100, Math.max(0, peopleScore));

    let peoplePattern = 'Round 1 Initial State: Focus hours unallocated; team affinities and workloads awaiting assignment.';
    let peopleRecommendation = 'Distribute tactics across team members matching their specializations, keep stress low, and conduct 1-on-1 check-ins.';

    if (peopleScore > 0) {
      const focusText = allocatedFocusHours > 0 ? `${allocatedFocusHours}h focus distributed` : 'focus unallocated';
      const staffText = assignedStaffIds.size > 0 ? `${assignedStaffIds.size} staff member(s)` : 'team idle';
      peoplePattern = `Empathetic leadership with ${focusText} across ${staffText}. Workload distribution reflects domain affinities and proactive stress care (${avgTeamStress}% avg stress).`;
      peopleRecommendation = avgTeamStress > 55
        ? 'High stress detected. Use Employee Dossiers to conduct 1-on-1 sessions, grant PTO, or deploy wellness actions to protect team retention.'
        : 'Sustain current rhythm; continue matching employees to high-affinity tactics and keep repetitive toil under 70%.';
    }

    gaps.push({
      competency: 'People & Culture',
      score: peopleScore,
      observedPattern: peoplePattern,
      recommendation: peopleRecommendation
    });

    // =========================================================================
    // 4. COMPETENCY: Campaign & Growth Execution
    // Active multi-channel campaigns, value content formats, and conversion mechanisms
    // =========================================================================
    let growthScore = 0;

    if (activeCampaigns.length > 0) {
      growthScore += 25;
    }
    const hasActiveOffers = catalog.some((c: any) => c.isActive);
    if (hasActiveOffers) {
      growthScore += 20;
    }
    const hasTacticSpend = businessActions.some((a: any) => (a.allocatedManagerFocus || 0) > 0 || (a.assignedEmployeeIds || []).length > 0);
    if (hasTacticSpend) {
      growthScore += 20;
    }

    if (snapshots.length > 0) {
      const totalRev = snapshots.reduce((acc, s) => acc + s.grossRevenue, 0);
      if (totalRev >= 5000) {
        growthScore += 20;
      } else if (totalRev > 0) {
        growthScore += 10;
      }
      const latest = snapshots[snapshots.length - 1];
      if (latest && latest.grossRevenue > 2500) {
        growthScore += 15;
      }
    }

    growthScore = Math.min(100, Math.max(0, growthScore));

    let growthPattern = 'Round 1 Initial State: Campaigns, value content hooks, and conversion offers awaiting deployment.';
    let growthRecommendation = 'Configure channel strategies aligned to target customer personas and activate conversion mechanisms.';

    if (growthScore > 0) {
      const campText = activeCampaigns.length > 0 ? `${activeCampaigns.length} active campaign(s)` : 'campaigns in standby';
      growthPattern = `Active commercial engine with ${campText} and structured conversion mechanisms generating customer acquisition momentum.`;
      growthRecommendation = 'Scale top-performing customer segment offers while validating lead-to-consultation conversion velocities across channels.';
    }

    gaps.push({
      competency: 'Campaign & Growth Execution',
      score: growthScore,
      observedPattern: growthPattern,
      recommendation: growthRecommendation
    });

    // Mark primary strength (highest score when score > 0)
    const maxScore = Math.max(...gaps.map(g => g.score));
    if (maxScore > 0) {
      const topGap = gaps.find(g => g.score === maxScore);
      if (topGap) {
        topGap.isPrimaryStrength = true;
      }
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
