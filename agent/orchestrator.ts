import type { TaskPlan, PlanStep, TaskResult } from '@shared/types';

export interface AgentContext {
  task: string;
  currentUrl?: string;
  currentTitle?: string;
  pageContent?: string;
  selection?: string;
  conversationHistory?: string;
  memories?: string[];
}

export class TaskRouter {
  classify(message: string): 'chat' | 'agent' {
    const agentKeywords = [
      '生成文件', '下载', '创建', '编写', '代码', '执行',
      '打开网页', '点击', '输入', '滚动', '截图',
      '自动化', '批量', '定时', '监控',
      'file', 'generate', 'download', 'create',
      'click', 'type', 'scroll', 'screenshot',
      'automate', 'batch', 'schedule',
    ];
    const lower = message.toLowerCase();
    const matches = agentKeywords.filter(k => lower.includes(k));
    return matches.length >= 2 ? 'agent' : 'chat';
  }

  async executeTask(task: string, context: AgentContext): Promise<TaskResult> {
    const planner = new TaskPlanner();
    const plan = await planner.createPlan(task, context);

    const results: any[] = [];

    for (const step of plan.steps) {
      try {
        const stepResult = await this.executeStep(step, context);
        results.push({ step: step.id, description: step.description, result: stepResult });
      } catch (e: any) {
        results.push({ step: step.id, description: step.description, error: e.message });
      }
    }

    return {
      success: results.every(r => !r.error),
      summary: `任务"${task}"已完成 ${results.filter(r => !r.error).length}/${results.length} 步`,
      details: results,
    };
  }

  private async executeStep(step: PlanStep, context: AgentContext): Promise<any> {
    const toolName = step.tool;
    const params = step.parameters;

    switch (toolName) {
      case 'web_search':
        return this.webSearch(params.query, params.max_results);
      case 'web_fetch':
        return this.webFetch(params.urls);
      case 'read_current_page':
        return context.pageContent || '当前页面内容不可用';
      case 'memory_search':
        return this.memorySearch(params.query);
      case 'browser_action':
        return `[模拟] 浏览器操作: ${params.action} on ${params.selector}`;
      case 'file_generator':
        return `[模拟] 文件已生成: ${params.filename}`;
      case 'code_executor':
        return `[模拟] 代码已执行 (${params.language})`;
      default:
        return `[未知工具] ${toolName}`;
    }
  }

  private async webSearch(query: string, maxResults = 5) {
    const { webSearch } = await import('../services/search-service');
    return webSearch(query, maxResults);
  }

  private async webFetch(urls: string[]) {
    const { webFetch } = await import('../services/search-service');
    const results = [];
    for (const url of urls.slice(0, 10)) {
      results.push({ url, content: await webFetch(url) });
    }
    return results;
  }

  private async memorySearch(query: string) {
    return `[模拟] 记忆搜索 "${query}" 的结果`;
  }
}

export class TaskPlanner {
  async createPlan(task: string, context: AgentContext): Promise<TaskPlan> {
    const steps: PlanStep[] = [
      {
        id: 1,
        description: `搜索关于"${task}"的相关信息`,
        tool: 'web_search',
        parameters: { query: task, max_results: 5 },
      },
      {
        id: 2,
        description: '分析收集到的信息',
        tool: 'read_current_page',
        parameters: {},
        dependsOn: [1],
      },
      {
        id: 3,
        description: '生成最终结果',
        tool: 'file_generator',
        parameters: { filename: 'result.md', content: `# ${task}\n\n执行完成`, format: 'md' },
        dependsOn: [2],
      },
    ];

    return {
      goal: task,
      steps,
      estimatedComplexity: steps.length > 5 ? 'high' : steps.length > 3 ? 'medium' : 'low',
    };
  }
}

export const taskRouter = new TaskRouter();
