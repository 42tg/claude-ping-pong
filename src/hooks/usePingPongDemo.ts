import { useEffect, useRef } from 'react';
import { usePingPongStore } from '../store/pingPongStore.ts';

interface UsePingPongDemoProps {
  autoStart?: boolean;
}

export const usePingPongDemo = ({
  autoStart = false,
}: UsePingPongDemoProps = {}) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const messageCountRef = useRef(0);

  const {
    state,
    configuration,
    addMessage,
    updateAgentStatus,
    startSession,
    stopSession,
  } = usePingPongStore();

  // Simulate ping-pong message exchange
  useEffect(() => {
    if (state === 'running') {
      const baseDelay = Math.max(100, 1100 - configuration.speed * 100); // Speed affects delay

      intervalRef.current = setInterval(() => {
        const isEvenMessage = messageCountRef.current % 2 === 0;
        const agentType = isEvenMessage ? 'ping' : 'pong';
        const targetAgent = isEvenMessage ? '@agent-pong' : '@agent-ping';
        const messageContent = `${agentType.toUpperCase()} - ${targetAgent}`;

        // Add some randomness to response times
        const randomDelay = Math.random() * 200 + 50; // 50-250ms

        setTimeout(() => {
          // Update agent status before sending message
          updateAgentStatus(agentType, {
            state: 'active',
            isActive: true,
            responseTime: randomDelay,
          });

          // Update the other agent to waiting
          updateAgentStatus(agentType === 'ping' ? 'pong' : 'ping', {
            state: 'waiting',
            isActive: false,
          });

          // Add the message
          addMessage(messageContent, agentType);
          messageCountRef.current++;

          // Check if we've reached the message limit
          if (
            configuration.messageLimit > 0 &&
            messageCountRef.current >= configuration.messageLimit
          ) {
            stopSession();
            messageCountRef.current = 0;
          }
        }, randomDelay);
      }, baseDelay);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (state === 'stopped' || state === 'idle') {
        messageCountRef.current = 0;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [
    state,
    configuration.speed,
    configuration.messageLimit,
    addMessage,
    updateAgentStatus,
    stopSession,
  ]);

  // Auto-start demo if requested
  useEffect(() => {
    if (autoStart && state === 'idle') {
      // Small delay to let the UI initialize
      setTimeout(() => {
        startSession();
      }, 1000);
    }
  }, [autoStart, state, startSession]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    isRunning: state === 'running',
    isPaused: state === 'paused',
    messageCount: messageCountRef.current,
  };
};
