import { useState, useCallback } from 'react';
import { webSearch, webFetch, type SearchResult } from '../services/search-service';

export function useWebSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await webSearch(query);
      setResults(res);
    } catch (e: any) {
      setError(e.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUrl = useCallback(async (url: string) => {
    setLoading(true);
    try {
      return await webFetch(url);
    } catch (e: any) {
      setError(e.message);
      return '';
    } finally {
      setLoading(false);
    }
  }, []);

  return { search, fetchUrl, results, loading, error };
}
