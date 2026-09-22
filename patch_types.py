import re

with open('src/types.ts', 'r') as f:
    content = f.read()

new_sim_results = """  simulation_results: {
    metrics: {
      impressions: number;
      leads_generated: number;
      conversion_rate: number;
      total_revenue: number;
      customer_acquisition_cost: number;
    };
    resource_state: {
      remaining_budget: number;
      available_hours: number;
      stress_index: number;
    };
    gamification: {
      xp_earned: number;
      stat_points_available: number;
    };
    customer_feedback_samples: Array<{
      avatar: string;
      segment: string;
      action_taken: string;
      reasoning: string;
    }>;
  };"""

content = re.sub(r'  simulation_results: \{\n    metrics: \{.*?    \};\n  \};', new_sim_results, content, flags=re.DOTALL)

with open('src/types.ts', 'w') as f:
    f.write(content)
