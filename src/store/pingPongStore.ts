import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  AgentStatus,
  Message,
  PingPongSession,
  SessionState,
  VisualizationMode,
} from '../types/index.ts';

interface PingPongStore extends PingPongSession {
  // Actions
  startSession: () => void;
  pauseSession: () => void;
  stopSession: () => void;
  resetSession: () => void;
  addMessage: (content: string, agentType: 'ping' | 'pong') => void;
  updateAgentStatus: (
    agentType: 'ping' | 'pong',
    updates: Partial<AgentStatus>,
  ) => void;
  setSelectedMessage: (message: Message | null) => void;
  setVisualizationMode: (mode: VisualizationMode) => void;
  toggleSound: () => void;
  setMessageLimit: (limit: number) => void;
  setSpeed: (speed: number) => void;
  setAutoRestart: (autoRestart: boolean) => void;
  clearMessages: () => void;
  exportSessionData: () => string;
}

const createInitialAgentStatus = (type: 'ping' | 'pong'): AgentStatus => ({
  id: uuidv4(),
  type,
  state: 'idle',
  messageCount: 0,
  averageResponseTime: 0,
  isActive: false,
});

const createInitialSession = (): Omit<
  PingPongSession,
  keyof PingPongStore
> => ({
  id: uuidv4(),
  state: 'idle',
  configuration: {
    messageLimit: 1000,
    speed: 8,
    autoRestart: false,
    soundEnabled: true,
    visualizationMode: 'linear',
  },
  statistics: {
    totalMessages: 0,
    duration: 0,
    messagesPerSecond: 0,
    averageMessagesPerSecond: 0,
    longestStreak: 0,
    currentStreak: 0,
  },
  messages: [],
  pingAgent: createInitialAgentStatus('ping'),
  pongAgent: createInitialAgentStatus('pong'),
  selectedMessage: null,
  lastUpdate: new Date(),
});

export const usePingPongStore = create<PingPongStore>()(
  subscribeWithSelector((set, get) => ({
    ...createInitialSession(),

    startSession: () => {
      const state = get();
      if (state.state === 'idle' || state.state === 'stopped') {
        set({
          state: 'running',
          statistics: {
            ...state.statistics,
            startTime: new Date(),
          },
          pingAgent: { ...state.pingAgent, state: 'active', isActive: true },
          pongAgent: { ...state.pongAgent, state: 'waiting', isActive: false },
          lastUpdate: new Date(),
        });
      } else if (state.state === 'paused') {
        set({
          state: 'running',
          lastUpdate: new Date(),
        });
      }
    },

    pauseSession: () => {
      const state = get();
      if (state.state === 'running') {
        set({
          state: 'paused',
          pingAgent: { ...state.pingAgent, state: 'waiting', isActive: false },
          pongAgent: { ...state.pongAgent, state: 'waiting', isActive: false },
          lastUpdate: new Date(),
        });
      }
    },

    stopSession: () => {
      const state = get();
      set({
        state: 'stopped',
        statistics: {
          ...state.statistics,
          endTime: new Date(),
          duration: state.statistics.startTime
            ? Date.now() - state.statistics.startTime.getTime()
            : 0,
        },
        pingAgent: { ...state.pingAgent, state: 'idle', isActive: false },
        pongAgent: { ...state.pongAgent, state: 'idle', isActive: false },
        lastUpdate: new Date(),
      });
    },

    resetSession: () => {
      set({
        ...createInitialSession(),
        configuration: get().configuration, // Preserve user settings
      });
    },

    addMessage: (content: string, agentType: 'ping' | 'pong') => {
      const state = get();
      const now = new Date();
      const lastMessage = state.messages[state.messages.length - 1];
      const responseTime = lastMessage
        ? now.getTime() - lastMessage.timestamp.getTime()
        : 0;

      const newMessage: Message = {
        id: uuidv4(),
        content,
        timestamp: now,
        agentType,
        responseTime,
        sequenceNumber: state.messages.length + 1,
      };

      const newMessages = [...state.messages, newMessage];

      // Apply message limit if set
      const limitedMessages =
        state.configuration.messageLimit > 0
          ? newMessages.slice(-state.configuration.messageLimit)
          : newMessages;

      const totalMessages = state.statistics.totalMessages + 1;
      const duration = state.statistics.startTime
        ? now.getTime() - state.statistics.startTime.getTime()
        : 0;
      const messagesPerSecond =
        duration > 0 ? (totalMessages / duration) * 1000 : 0;

      // Update agent status
      const updatedAgent = agentType === 'ping' ? 'pingAgent' : 'pongAgent';
      const otherAgent = agentType === 'ping' ? 'pongAgent' : 'pingAgent';

      const currentAgent = state[updatedAgent];
      const newMessageCount = currentAgent.messageCount + 1;
      const newAverageResponseTime =
        responseTime > 0
          ? (currentAgent.averageResponseTime * (newMessageCount - 1) +
              responseTime) /
            newMessageCount
          : currentAgent.averageResponseTime;

      set({
        messages: limitedMessages,
        statistics: {
          ...state.statistics,
          totalMessages,
          duration,
          messagesPerSecond,
          averageMessagesPerSecond: messagesPerSecond,
          currentStreak: totalMessages,
          longestStreak: Math.max(
            state.statistics.longestStreak,
            totalMessages,
          ),
        },
        [updatedAgent]: {
          ...currentAgent,
          state: 'waiting' as const,
          isActive: false,
          messageCount: newMessageCount,
          averageResponseTime: newAverageResponseTime,
          responseTime,
          lastAction: now,
        },
        [otherAgent]: {
          ...state[otherAgent],
          state: 'active' as const,
          isActive: true,
        },
        lastUpdate: now,
      });
    },

    updateAgentStatus: (
      agentType: 'ping' | 'pong',
      updates: Partial<AgentStatus>,
    ) => {
      const agentKey = agentType === 'ping' ? 'pingAgent' : 'pongAgent';
      const currentAgent = get()[agentKey];

      set({
        [agentKey]: { ...currentAgent, ...updates },
        lastUpdate: new Date(),
      });
    },

    setSelectedMessage: (message: Message | null) => {
      set({
        selectedMessage: message,
        lastUpdate: new Date(),
      });
    },

    setVisualizationMode: (mode: VisualizationMode) => {
      const state = get();
      set({
        configuration: { ...state.configuration, visualizationMode: mode },
        lastUpdate: new Date(),
      });
    },

    toggleSound: () => {
      const state = get();
      set({
        configuration: {
          ...state.configuration,
          soundEnabled: !state.configuration.soundEnabled,
        },
        lastUpdate: new Date(),
      });
    },

    setMessageLimit: (limit: number) => {
      const state = get();
      set({
        configuration: { ...state.configuration, messageLimit: limit },
        lastUpdate: new Date(),
      });
    },

    setSpeed: (speed: number) => {
      const state = get();
      set({
        configuration: {
          ...state.configuration,
          speed: Math.max(1, Math.min(10, speed)),
        },
        lastUpdate: new Date(),
      });
    },

    setAutoRestart: (autoRestart: boolean) => {
      const state = get();
      set({
        configuration: { ...state.configuration, autoRestart },
        lastUpdate: new Date(),
      });
    },

    clearMessages: () => {
      set({
        messages: [],
        selectedMessage: null,
        statistics: {
          ...get().statistics,
          totalMessages: 0,
          currentStreak: 0,
          messagesPerSecond: 0,
        },
        lastUpdate: new Date(),
      });
    },

    exportSessionData: () => {
      const state = get();
      const exportData = {
        sessionId: state.id,
        exportTime: new Date().toISOString(),
        statistics: state.statistics,
        configuration: state.configuration,
        messages: state.messages,
        agentStatus: {
          ping: state.pingAgent,
          pong: state.pongAgent,
        },
      };
      return JSON.stringify(exportData, null, 2);
    },
  })),
);
