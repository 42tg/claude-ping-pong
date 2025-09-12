import type { AgentType } from './agent.ts';

export interface Message {
  id: string;
  content: string;
  timestamp: Date;
  agentType: AgentType;
  targetAgent?: string;
  responseTime?: number; // time taken to respond to previous message
  sequenceNumber: number;
  networkLatency?: number;
  processingTime?: number;
}

export interface MessageFlow {
  messages: Message[];
  currentIndex: number;
  totalCount: number;
  startTime: Date;
  endTime?: Date;
}

export type VisualizationMode = 'linear' | 'circular' | 'graph';
