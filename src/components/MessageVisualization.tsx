import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { usePingPongStore } from '../store/pingPongStore.ts';
import type { VisualizationMode } from '../types/index.ts';
import { MessageBubble } from './MessageBubble.tsx';

interface VisualizationModeSelectorProps {
  currentMode: VisualizationMode;
  onModeChange: (mode: VisualizationMode) => void;
}

const VisualizationModeSelector = ({
  currentMode,
  onModeChange,
}: VisualizationModeSelectorProps) => {
  const modes: { value: VisualizationMode; label: string; icon: string }[] = [
    { value: 'linear', label: 'Linear Stream', icon: '━' },
    { value: 'circular', label: 'Circular', icon: '○' },
    { value: 'graph', label: 'Graph Network', icon: '◇' },
  ];

  return (
    <div
      className="visualization-mode-selector"
      role="tablist"
      aria-label="Visualization modes"
    >
      {modes.map((mode) => (
        <button
          key={mode.value}
          type="button"
          className={`mode-button ${currentMode === mode.value ? 'active' : ''}`}
          onClick={() => onModeChange(mode.value)}
          role="tab"
          aria-selected={currentMode === mode.value}
          aria-controls="message-visualization-content"
          title={mode.label}
        >
          <span className="mode-icon">{mode.icon}</span>
          <span className="mode-label">{mode.label}</span>
        </button>
      ))}
    </div>
  );
};

const LinearVisualization = () => {
  const { messages, selectedMessage, setSelectedMessage } = usePingPongStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to latest message
    if (scrollRef.current && messages.length > 0) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="linear-visualization">
      <div
        className="message-stream"
        ref={scrollRef}
        role="log"
        aria-label="Message stream"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              layout
              className="message-container"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ delay: index * 0.05 }}
            >
              <MessageBubble
                message={message}
                onClick={() =>
                  setSelectedMessage(
                    selectedMessage?.id === message.id ? null : message,
                  )
                }
                isSelected={selectedMessage?.id === message.id}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {messages.length === 0 && (
          <div className="empty-state">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="empty-message"
            >
              <div className="empty-icon">🏓</div>
              <p>Ready to start ping-pong!</p>
              <p className="empty-subtitle">
                Click start to begin the agent interaction
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

const CircularVisualization = () => {
  const { messages, pingAgent, pongAgent, statistics } = usePingPongStore();
  const recentMessages = messages.slice(-10); // Show last 10 messages

  return (
    <div className="circular-visualization">
      <div className="circular-container">
        {/* Center Statistics */}
        <motion.div
          className="center-stats"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="total-messages">{statistics.totalMessages}</div>
          <div className="stats-label">Messages</div>
          {statistics.messagesPerSecond > 0 && (
            <div className="current-speed">
              {statistics.messagesPerSecond.toFixed(1)}/s
            </div>
          )}
        </motion.div>

        {/* PING Agent */}
        <motion.div
          className="circular-agent ping-agent"
          animate={{
            scale: pingAgent.isActive ? [1, 1.1, 1] : 1,
            boxShadow: pingAgent.isActive
              ? [
                  '0 0 20px #10B98140',
                  '0 0 30px #10B98160',
                  '0 0 20px #10B98140',
                ]
              : '0 4px 12px rgba(0, 0, 0, 0.1)',
          }}
          transition={{
            duration: 1,
            repeat: pingAgent.isActive ? Infinity : 0,
          }}
        >
          <div className="agent-icon">🏓</div>
          <div className="agent-label">PING</div>
          <div className="agent-count">{pingAgent.messageCount}</div>
        </motion.div>

        {/* PONG Agent */}
        <motion.div
          className="circular-agent pong-agent"
          animate={{
            scale: pongAgent.isActive ? [1, 1.1, 1] : 1,
            boxShadow: pongAgent.isActive
              ? [
                  '0 0 20px #3B82F640',
                  '0 0 30px #3B82F660',
                  '0 0 20px #3B82F640',
                ]
              : '0 4px 12px rgba(0, 0, 0, 0.1)',
          }}
          transition={{
            duration: 1,
            repeat: pongAgent.isActive ? Infinity : 0,
          }}
        >
          <div className="agent-icon">🏓</div>
          <div className="agent-label">PONG</div>
          <div className="agent-count">{pongAgent.messageCount}</div>
        </motion.div>

        {/* Message Flow Animation */}
        <svg className="message-flow-svg" viewBox="0 0 400 400">
          <defs>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          <motion.circle
            cx="200"
            cy="200"
            r="120"
            fill="none"
            stroke="url(#flowGradient)"
            strokeWidth="3"
            strokeDasharray="10,5"
            animate={{ rotate: messages.length > 0 ? 360 : 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '200px 200px' }}
          />
        </svg>

        {/* Recent Messages */}
        <div className="recent-messages">
          <AnimatePresence>
            {recentMessages.map((message, index) => (
              <motion.div
                key={message.id}
                className="recent-message"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: 1 - index * 0.1,
                  scale: 1 - index * 0.05,
                }}
                exit={{ opacity: 0, scale: 0 }}
                style={{
                  position: 'absolute',
                  left: `${50 + Math.cos((index * 36 * Math.PI) / 180) * 80}%`,
                  top: `${50 + Math.sin((index * 36 * Math.PI) / 180) * 80}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className={`mini-message ${message.agentType}`}>
                  #{message.sequenceNumber}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const GraphVisualization = () => {
  const { messages, pingAgent, pongAgent, statistics } = usePingPongStore();

  return (
    <div className="graph-visualization">
      <div className="graph-container">
        {/* Connection Line */}
        <svg className="connection-svg" viewBox="0 0 600 200">
          <defs>
            <linearGradient
              id="connectionGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#F59E0B" />
            </marker>
          </defs>

          <line
            x1="100"
            y1="100"
            x2="500"
            y2="100"
            stroke="url(#connectionGradient)"
            strokeWidth="4"
            markerEnd="url(#arrowhead)"
          />

          {/* Animated message particles */}
          <AnimatePresence>
            {messages.slice(-3).map((message, index) => (
              <motion.circle
                key={message.id}
                r="4"
                fill={message.agentType === 'ping' ? '#10B981' : '#3B82F6'}
                initial={{
                  cx: message.agentType === 'ping' ? 100 : 500,
                  cy: 100,
                }}
                animate={{
                  cx: message.agentType === 'ping' ? 500 : 100,
                  cy: 100 + Math.sin(index) * 10,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            ))}
          </AnimatePresence>
        </svg>

        {/* PING Node */}
        <motion.div
          className="graph-node ping-node"
          animate={{
            scale: pingAgent.isActive ? [1, 1.1, 1] : 1,
            borderColor: pingAgent.isActive ? '#10B981' : '#374151',
          }}
          transition={{
            duration: 1,
            repeat: pingAgent.isActive ? Infinity : 0,
          }}
        >
          <div className="node-header">
            <div className="node-icon">🏓</div>
            <div className="node-title">PING AGENT</div>
          </div>
          <div className="node-stats">
            <div>Messages: {pingAgent.messageCount}</div>
            <div>Avg: {(pingAgent.averageResponseTime / 1000).toFixed(2)}s</div>
            <div className={`node-status ${pingAgent.state}`}>
              {pingAgent.state}
            </div>
          </div>
        </motion.div>

        {/* PONG Node */}
        <motion.div
          className="graph-node pong-node"
          animate={{
            scale: pongAgent.isActive ? [1, 1.1, 1] : 1,
            borderColor: pongAgent.isActive ? '#3B82F6' : '#374151',
          }}
          transition={{
            duration: 1,
            repeat: pongAgent.isActive ? Infinity : 0,
          }}
        >
          <div className="node-header">
            <div className="node-icon">🏓</div>
            <div className="node-title">PONG AGENT</div>
          </div>
          <div className="node-stats">
            <div>Messages: {pongAgent.messageCount}</div>
            <div>Avg: {(pongAgent.averageResponseTime / 1000).toFixed(2)}s</div>
            <div className={`node-status ${pongAgent.state}`}>
              {pongAgent.state}
            </div>
          </div>
        </motion.div>

        {/* Network Statistics */}
        <div className="network-stats">
          <h3>Network Statistics</h3>
          <div className="network-info">
            <div>Connected Agents: 2</div>
            <div>Active Connections: 1</div>
            <div>
              Total Throughput: {statistics.messagesPerSecond.toFixed(1)} msg/s
            </div>
            <div>Network Latency: &lt;1ms</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MessageVisualization = () => {
  const { configuration, setVisualizationMode } = usePingPongStore();

  const renderVisualization = () => {
    switch (configuration.visualizationMode) {
      case 'circular':
        return <CircularVisualization />;
      case 'graph':
        return <GraphVisualization />;
      default:
        return <LinearVisualization />;
    }
  };

  return (
    <main className="message-visualization" role="main">
      <div className="visualization-header">
        <h2>Message Flow Visualization</h2>
        <VisualizationModeSelector
          currentMode={configuration.visualizationMode}
          onModeChange={setVisualizationMode}
        />
      </div>

      <div
        className="visualization-content"
        id="message-visualization-content"
        role="tabpanel"
        aria-labelledby={`${configuration.visualizationMode}-mode-button`}
      >
        {renderVisualization()}
      </div>
    </main>
  );
};
