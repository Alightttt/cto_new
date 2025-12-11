export interface CreateUserDTO {
  email: string;
  name: string;
}

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDecisionSessionDTO {
  title: string;
  description?: string;
  context?: string;
  userId: string;
}

export interface UpdateDecisionSessionDTO {
  title?: string;
  description?: string;
  context?: string;
  status?: 'active' | 'completed' | 'archived';
}

export interface DecisionSessionDTO {
  id: string;
  title: string;
  description: string | null;
  context: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface DecisionSessionWithMessagesDTO extends DecisionSessionDTO {
  messages: MessageDTO[];
  outcomeLogs: OutcomeLogDTO[];
}

export interface CreateMessageDTO {
  content: string;
  sender: 'user' | 'assistant' | 'system';
  decisionSessionId: string;
  userId: string;
}

export interface MessageDTO {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
  decisionSessionId: string;
  userId: string;
}

export interface CreateOutcomeLogDTO {
  outcome: string;
  notes?: string;
  decisionSessionId: string;
  userId: string;
}

export interface OutcomeLogDTO {
  id: string;
  outcome: string;
  notes: string | null;
  timestamp: Date;
  decisionSessionId: string;
  userId: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
