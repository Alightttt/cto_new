import { useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';

export const useUser = (userId: number) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const data = await api.users.getUser(userId);
        setUser(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const updateNotificationPreferences = async (preferences: Partial<User>) => {
    try {
      const updatedUser = await api.users.updateNotificationPreferences(userId, preferences);
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update preferences');
    }
  };

  return { user, loading, error, updateNotificationPreferences };
};
