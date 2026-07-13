import type { AgentContext } from './orchestrator';

export class ContextManager {
  private currentContext: AgentContext = {
    task: '',
  };

  updateContext(partial: Partial<AgentContext>) {
    this.currentContext = { ...this.currentContext, ...partial };
  }

  getContext(): AgentContext {
    return { ...this.currentContext };
  }

  getSystemPrompt(): string {
    const ctx = this.currentContext;
    const parts = ['You are MyBrowser AI, an AI assistant integrated into a browser.'];

    if (ctx.currentUrl) {
      parts.push(`\nCurrent page URL: ${ctx.currentUrl}`);
      parts.push(`Current page title: ${ctx.currentTitle || ''}`);
    }
    if (ctx.pageContent) {
      parts.push(`\nCurrent page content:\n${ctx.pageContent.slice(0, 4000)}`);
    }
    if (ctx.selection) {
      parts.push(`\nUser selection:\n${ctx.selection}`);
    }
    if (ctx.memories?.length) {
      parts.push(`\nRelated memories:\n${ctx.memories.join('\n')}`);
    }

    return parts.join('\n');
  }

  clear() {
    this.currentContext = { task: '' };
  }
}

export const contextManager = new ContextManager();
