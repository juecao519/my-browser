export interface WebSearchParams {
  query: string;
  max_results?: number;
}

export interface WebFetchParams {
  urls: string[];
}

export interface BrowserActionParams {
  action: 'click' | 'type' | 'scroll' | 'select' | 'hover' | 'wait' | 'screenshot';
  selector?: string;
  value?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  amount?: number;
}

export interface FileGeneratorParams {
  filename: string;
  content: string;
  format: 'html' | 'md' | 'txt' | 'csv' | 'json' | 'py' | 'js' | 'ts';
  savePath?: string;
}

export interface CodeExecutorParams {
  language: 'javascript' | 'python' | 'typescript';
  code: string;
  timeout?: number;
}

export interface ToolResult {
  success: boolean;
  data?: any;
  error?: string;
}

export async function webSearch(query: string, maxResults = 5): Promise<ToolResult> {
  try {
    const { webSearch: search } = await import('../../src/services/search-service');
    const results = await search(query, maxResults);
    return { success: true, data: results };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function webFetch(urls: string[]): Promise<ToolResult> {
  try {
    const { webFetch: fetchUrl } = await import('../../src/services/search-service');
    const results = [];
    for (const url of urls.slice(0, 10)) {
      results.push({ url, content: await fetchUrl(url) });
    }
    return { success: true, data: results };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function browserAction(params: BrowserActionParams): Promise<ToolResult> {
  return {
    success: true,
    data: { message: `[模拟] 执行 ${params.action} 操作` },
  };
}

export async function fileGenerator(params: FileGeneratorParams): Promise<ToolResult> {
  return { success: true, data: { path: `/tmp/${params.filename}`, size: params.content.length } };
}

export async function codeExecutor(params: CodeExecutorParams): Promise<ToolResult> {
  const { code, language } = params;
  if (language === 'javascript' || language === 'typescript') {
    try {
      const vm = require('vm');
      const result = vm.runInNewContext(code, {}, { timeout: params.timeout || 30000 });
      return { success: true, data: { output: String(result) } };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }
  return { success: false, error: `暂不支持 ${language} 执行` };
}
