import { useState, useCallback } from 'react';
import { taskRouter, type AgentContext } from '../../agent/orchestrator';
import type { TaskResult } from '@shared/types';

export function useAgent() {
  const [result, setResult] = useState<TaskResult | null>(null);
  const [running, setRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const executeTask = useCallback(async (task: string, context?: Partial<AgentContext>) => {
    setRunning(true);
    setError(null);
    setCurrentStep('分析任务...');
    setResult(null);

    try {
      const ctx: AgentContext = {
        task,
        currentUrl: context?.currentUrl,
        currentTitle: context?.currentTitle,
        pageContent: context?.pageContent,
        selection: context?.selection,
      };

      const taskResult = await taskRouter.executeTask(task, ctx);
      setResult(taskResult);
      setCurrentStep('');
    } catch (e: any) {
      setError(e.message);
      setCurrentStep('');
    } finally {
      setRunning(false);
    }
  }, []);

  const cancelTask = useCallback(() => {
    setRunning(false);
    setCurrentStep('已取消');
  }, []);

  return { executeTask, cancelTask, result, running, currentStep, error };
}
