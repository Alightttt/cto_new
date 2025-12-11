export interface User {
  id: number;
  email: string;
  notification_preference: 'email' | 'in_app' | 'both';
  email_notifications_enabled: boolean;
  in_app_notifications_enabled: boolean;
  created_at: string;
}

export interface Session {
  id: number;
  user_id: number;
  category: string;
  scheduled_time: string;
  completed: boolean;
  created_at: string;
}

export interface OutcomeLog {
  id: number;
  session_id: number;
  user_id: number;
  followed_plan: boolean;
  regret_level: number;
  notes: string | null;
  logged_at: string;
  created_at: string;
  category?: string;
  scheduled_time?: string;
}

export interface Analytics {
  streak: number;
  categoryDistribution: {
    category: string;
    count: number;
    percentage: number;
  }[];
  regretHeatmap: {
    hour: number;
    avgRegret: number;
    count: number;
  }[];
  totalLogs: number;
  avgRegretLevel: number;
  followedPlanRate: number;
}

export interface CreateOutcomeLogInput {
  session_id: number;
  user_id: number;
  followed_plan: boolean;
  regret_level: number;
  notes?: string;
}

export interface NotificationPreferences {
  notification_preference: 'email' | 'in_app' | 'both';
  email_notifications_enabled: boolean;
  in_app_notifications_enabled: boolean;
}
