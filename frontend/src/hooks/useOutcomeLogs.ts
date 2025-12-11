import { useState, useEffect } from 'react';
import { OutcomeLog, CreateOutcomeLogInput } from '../types';
import { api } from '../services/api';

export const useOutcomeLogs = (userId: number) => {
  const [outcomeLogs, setOutcomeLogs] = useState<OutcomeLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOutcomeLogs = async () => {
    try {
      setLoading(true);
      const data = await api.outcomeLogs.getUserOutcomeLogs(userId);
      setOutcomeLogs(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch outcome logs');
      setOutcomeLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutcomeLogs();
  }, [userId]);

  const createOutcomeLog = async (data: CreateOutcomeLogInput) => {
    try {
      const newLog = await api.outcomeLogs.createOutcomeLog(data);
      setOutcomeLogs([newLog, ...outcomeLogs]);
      return newLog;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create outcome log');
    }
  };

  return { outcomeLogs, loading, error, createOutcomeLog, refetch: fetchOutcomeLogs };
};
