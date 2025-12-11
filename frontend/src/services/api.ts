import { User, OutcomeLog, Analytics, CreateOutcomeLogInput, NotificationPreferences, Session } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

export const api = {
  users: {
    getUser: (userId: number) => 
      fetchApi<User>(`/users/${userId}`),
    
    getAllUsers: () => 
      fetchApi<User[]>('/users'),
    
    createUser: (data: { email: string; notification_preference?: 'email' | 'in_app' | 'both' }) =>
      fetchApi<User>('/users', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    updateNotificationPreferences: (userId: number, preferences: Partial<NotificationPreferences>) =>
      fetchApi<User>(`/users/${userId}/notifications`, {
        method: 'PATCH',
        body: JSON.stringify(preferences),
      }),
  },

  sessions: {
    createSession: (data: { user_id: number; category: string; scheduled_time: string }) =>
      fetchApi<Session>('/sessions', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    getUserSessions: (userId: number) =>
      fetchApi<Session[]>(`/users/${userId}/sessions`),
  },

  outcomeLogs: {
    createOutcomeLog: (data: CreateOutcomeLogInput) =>
      fetchApi<OutcomeLog>('/outcome-logs', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    getUserOutcomeLogs: (userId: number) =>
      fetchApi<OutcomeLog[]>(`/users/${userId}/outcome-logs`),
  },

  analytics: {
    getUserAnalytics: (userId: number) =>
      fetchApi<Analytics>(`/users/${userId}/analytics`),
  },
};
