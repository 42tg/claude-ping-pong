import type { AgentStatus } from './agent.ts';
import type { Message, VisualizationMode } from './message.ts';

export type SessionState = 'idle' | 'running' | 'paused' | 'stopped' | 'error';

export interface SessionConfiguration {
  messageLimit: number; // 0 for unlimited
  speed: number; // 1-10 scale
  autoRestart: boolean;
  soundEnabled: boolean;
  visualizationMode: VisualizationMode;
}

export interface SessionStatistics {
  totalMessages: number;
  duration: number; // in milliseconds
  messagesPerSecond: number;
  averageMessagesPerSecond: number;
  longestStreak: number;
  currentStreak: number;
  startTime?: Date;
  endTime?: Date;
}

export interface PingPongSession {
  id: string;
  state: SessionState;
  configuration: SessionConfiguration;
  statistics: SessionStatistics;
  messages: Message[];
  pingAgent: AgentStatus;
  pongAgent: AgentStatus;
  selectedMessage?: Message | null;
  error?: string;
  lastUpdate: Date;
}
