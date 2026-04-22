import { useState, useEffect, useCallback } from 'react';

export function useRealTimeData(initialData, intervalMs = 5000) {
  const [data, setData] = useState(initialData);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refresh = useCallback(() => {
    setLastUpdate(new Date());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs]);

  return { data, setData, lastUpdate, refresh };
}
