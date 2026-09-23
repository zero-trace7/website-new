import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '';

export function useApi(url, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: res } = await axios.get(`${BASE}${url}`);
      setData(res.data);
    } catch (e) {
      setError(e.response?.data?.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => { fetch(); }, [url, ...deps]);

  return { data, loading, error, refetch: fetch };
}

// Direct API calls
export const api = {
  get: (url) => axios.get(`${BASE}${url}`),
  post: (url, data) => axios.post(`${BASE}${url}`, data),
  put: (url, data) => axios.put(`${BASE}${url}`, data),
  delete: (url) => axios.delete(`${BASE}${url}`),
};
