import type { TaskPlan, PlanStep } from '@shared/types';

export async function createPlan(task: string, context?: any): Promise<TaskPlan> {
  const steps: PlanStep[] = [
    {
      id: 1,
      description: `搜索关于"${task}"的信息`,
      tool: 'web_search',
      parameters: { query: task, max_results: 5 },
    },
    {
      id: 2,
      description: '分析和整理收集的信息',
      tool: 'web_fetch',
      parameters: { urls: [] },
      dependsOn: [1],
    },
    {
      id: 3,
      description: '生成最终回复',
      tool: 'file_generator',
      parameters: { filename: 'result.md', content: '', format: 'md' },
      dependsOn: [2],
    },
  ];

  return { goal: task, steps, estimatedComplexity: 'low' };
}

export function estimateComplexity(plan: TaskPlan): 'low' | 'medium' | 'high' {
  if (plan.steps.length <= 3) return 'low';
  if (plan.steps.length <= 7) return 'medium';
  return 'high';
}
