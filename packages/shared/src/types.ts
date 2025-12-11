export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DecisionIntake {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  emotionalState: string;
  alternative?: string;
  feelings?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  decisionIntakeId?: string;
  title?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export interface DecisionOutcome {
  id: string;
  userId: string;
  decisionTitle: string;
  decisionDesc: string;
  outcome: string;
  regretLevel: number;
  lessons?: string;
  createdAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface HealthCheck {
  status: 'ok' | 'error';
  timestamp: string;
  uptime: number;
  version: string;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  ssl?: boolean;
}

// Chat-specific types
export interface ChatStreamResponse {
  type: 'message' | 'error' | 'done';
  content?: string;
  role?: 'user' | 'assistant';
  error?: string;
}

export interface FutureYouPrompt {
  decisionIntake: DecisionIntake;
  previousOutcomes: DecisionOutcome[];
  currentMessage: string;
  conversationHistory: ChatMessage[];
}
