export type AgentType = 'ping' | 'pong';

export type AgentState = 'active' | 'waiting' | 'error' | 'idle';

export interface AgentStatus {
  id: string;
  type: AgentType;
  state: AgentState;
  lastAction?: Date;
  responseTime?: number; // in milliseconds
  messageCount: number;
  averageResponseTime: number;
  isActive: boolean;
  error?: string;
}

export interface AgentPerformanceMetrics {
  totalMessages: number;
  averageResponseTime: number;
  currentResponseTime?: number;
  errorCount: number;
  lastErrorTime?: Date;
  uptime: number; // in milliseconds
}
