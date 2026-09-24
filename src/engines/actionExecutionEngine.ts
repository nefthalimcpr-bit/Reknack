import { BusinessAction, Employee, ManagerProfile, MonthlyExecutionResult, SystemTool } from '../types/zeroBasedTypes';

export class ActionExecutionEngine {
  /**
   * Returns all active/unlocked tools that target a specific action or its category.
   */
  public static getActiveToolsForAction(
    action: BusinessAction,
    systemTools: SystemTool[]
  ): SystemTool[] {
    return systemTools.filter(tool => {
      if (!tool.unlocked) return false;
      const targetsId = tool.targetActionIds.includes(action.id);
      const targetsCat = tool.targetCategories ? tool.targetCategories.includes(action.category) : false;
      return targetsId || targetsCat;
    });
  }

  /**
   * Calculates the net Manager Focus Points required for an action after accounting for 
   * active multi-action system tools, assigned employee hours, and employee skill alignment.
   */
  public static calculateEffectiveFocusRequired(
    action: BusinessAction,
    assignedEmployees: Employee[],
    systemTools: SystemTool[] = []
  ): number {
    let focusRequired = action.baseFocusHoursRequired;

    // 1. Apply multi-action system tool reduction factor
    const activeTargetingTools = this.getActiveToolsForAction(action, systemTools);
    if (activeTargetingTools.length > 0) {
      // Compound reduction factor with a floor of 0.25 (up to 75% focus reduction)
      const combinedReduction = activeTargetingTools.reduce(
        (factor, tool) => factor * tool.focusReductionMultiplier, 
        1.0
      );
      focusRequired *= Math.max(0.25, combinedReduction);
    }

    // 2. Reduce Focus needed based on Employee/Freelancer Hours and Skill Alignment
    let delegatedFocusOffset = 0;
    assignedEmployees.forEach(emp => {
      let efficiency = 1.0;
      
      // Category Skill Match Bonus (+20%)
      const isSkillMatch = emp.primarySkill === action.category || 
        (action.category === 'MARKETING' && emp.primarySkill === 'COMMUNITY');
      if (isSkillMatch) {
        efficiency += 0.20;
      }

      // Tailored Marketing Specialization Bonus (+25%):
      // When working in MARKETING (Campaigns, Community, or Sales Focus), matching specialists achieve peak velocity
      if (
        action.category === 'MARKETING' &&
        action.marketingSpecialization &&
        emp.marketingSpecialization === action.marketingSpecialization
      ) {
        efficiency += 0.25;
      }

      // Tailored Role Specialization Bonus (+25%):
      // When working in ADMINISTRATION, employees with matching HR or FINANCE specialization achieve peak efficiency
      if (
        action.category === 'ADMINISTRATION' &&
        action.adminSpecialization &&
        emp.adminSpecialization === action.adminSpecialization
      ) {
        efficiency += 0.25;
      }

      // Preference Alignment Bonus (+15%)
      const isPrefMatch = emp.preferenceCategory === action.category ||
        (action.category === 'MARKETING' && emp.preferenceCategory === 'COMMUNITY');
      if (isPrefMatch) {
        efficiency += 0.15;
      }

      // Convert employee hours into Focus Point reduction (every 10 hours = 1 focus point * efficiency)
      delegatedFocusOffset += (emp.assignedHours / 10) * efficiency;
    });

    return Math.max(0, Math.round(focusRequired - delegatedFocusOffset));
  }

  /**
   * Evaluates an individual action's performance preview based on current state.
   */
  public static previewActionPerformance(
    action: BusinessAction,
    employees: Employee[],
    manager: ManagerProfile,
    systemTools: SystemTool[] = []
  ) {
    const assignedEmps = employees.filter(e => action.assignedEmployeeIds.includes(e.id));
    const activeTools = this.getActiveToolsForAction(action, systemTools);
    const totalEmpHours = assignedEmps.reduce((acc, e) => acc + e.assignedHours, 0);

    return action.calculatePerformance(
      action.allocatedManagerFocus,
      totalEmpHours,
      activeTools,
      manager.skillLevel
    );
  }

  /**
   * Executes the monthly action loop and returns total performance metrics.
   */
  public static executeMonthlyActions(
    actions: BusinessAction[],
    employees: Employee[],
    manager: ManagerProfile,
    systemTools: SystemTool[] = []
  ): MonthlyExecutionResult {
    let totalRevenue = 0;
    let totalLeads = 0;
    let totalFocusSpent = 0;
    let totalToolCost = 0;
    let totalFreelancerCost = 0;

    // Tool subscription costs
    systemTools.forEach(tool => {
      if (tool.unlocked) {
        totalToolCost += tool.monthlyCost;
      }
    });

    // Active freelancer contract costs
    employees.forEach(emp => {
      if (emp.isFreelancer && emp.isContractActive && emp.monthlyContractCost) {
        totalFreelancerCost += emp.monthlyContractCost;
      }
    });

    const actionResults = actions.map(action => {
      const assignedEmps = employees.filter(e => action.assignedEmployeeIds.includes(e.id));
      const activeTools = this.getActiveToolsForAction(action, systemTools);
      const totalEmpHours = assignedEmps.reduce((acc, e) => acc + e.assignedHours, 0);

      const result = action.calculatePerformance(
        action.allocatedManagerFocus,
        totalEmpHours,
        activeTools,
        manager.skillLevel
      );

      // Only add revenue and leads if action has effort invested (focus or staff)
      const hasEffort = action.allocatedManagerFocus > 0 || totalEmpHours > 0;
      if (hasEffort) {
        totalRevenue += result.revenueGenerated;
        totalLeads += result.leadsGenerated;
        totalFocusSpent += action.allocatedManagerFocus;

        if (action.upfrontCost > 0) {
          totalToolCost += action.upfrontCost;
        }
      }

      return {
        actionId: action.id,
        title: action.title,
        category: action.category,
        metrics: result,
        focusSpent: action.allocatedManagerFocus,
        employeeCount: assignedEmps.length,
        activeToolCount: activeTools.length
      };
    });

    return {
      totalRevenue,
      totalLeads,
      totalFocusSpent,
      totalToolCost,
      totalFreelancerCost,
      actionResults
    };
  }
}
