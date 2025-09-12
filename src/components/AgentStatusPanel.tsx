import { motion } from 'framer-motion';
import { usePingPongStore } from '../store/pingPongStore.ts';
import type { AgentState, AgentStatus } from '../types/index.ts';

const getAgentColor = (type: 'ping' | 'pong'): string => {
  return type === 'ping' ? '#10B981' : '#3B82F6'; // Green for ping, blue for pong
};

const getStateColor = (state: AgentState): string => {
  switch (state) {
    case 'active':
      return '#10B981'; // Green
    case 'waiting':
      return '#F59E0B'; // Amber
    case 'error':
      return '#DC2626'; // Red
    default:
      return '#6B7280'; // Gray
  }
};

const getStateIcon = (state: AgentState): string => {
  switch (state) {
    case 'active':
      return '●';
    case 'waiting':
      return '○';
    case 'error':
      return '✕';
    default:
      return '○';
  }
};

const formatTime = (ms?: number): string => {
  if (!ms) return '0.00s';
  return `${(ms / 1000).toFixed(2)}s`;
};

const formatTimestamp = (date?: Date): string => {
  if (!date) return '--:--:--';
  return date.toLocaleTimeString();
};

interface AgentStatusCardProps {
  agent: AgentStatus;
  isActive: boolean;
}

const AgentStatusCard = ({ agent, isActive }: AgentStatusCardProps) => {
  const agentColor = getAgentColor(agent.type);
  const stateColor = getStateColor(agent.state);
  const activityPercent = Math.min(100, (agent.messageCount / 100) * 100); // Simple activity calculation

  return (
    <motion.div
      className="agent-status-card"
      style={{ borderColor: agentColor }}
      animate={{
        boxShadow: isActive
          ? `0 0 20px ${agentColor}40`
          : '0 2px 4px rgba(0,0,0,0.1)',
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="agent-header">
        <motion.div
          className="agent-status-dot"
          style={{ backgroundColor: stateColor }}
          animate={{
            scale: agent.state === 'active' ? [1, 1.2, 1] : 1,
            opacity: agent.state === 'active' ? [1, 0.7, 1] : 1,
          }}
          transition={{
            duration: 1,
            repeat: agent.state === 'active' ? Infinity : 0,
          }}
        >
          {getStateIcon(agent.state)}
        </motion.div>
        <h3 className="agent-title" style={{ color: agentColor }}>
          {agent.type.toUpperCase()} AGENT
        </h3>
      </div>

      <div className="agent-info">
        <div className="agent-stat">
          <span className="stat-label">Status</span>
          <span className="stat-value" style={{ color: stateColor }}>
            {agent.state}{' '}
            {agent.responseTime ? `• ${formatTime(agent.responseTime)}` : ''}
          </span>
        </div>

        <div className="agent-stat">
          <span className="stat-label">Last Action</span>
          <span className="stat-value">
            {formatTimestamp(agent.lastAction)}
          </span>
        </div>

        <div className="agent-stat">
          <span className="stat-label">Messages</span>
          <span className="stat-value">
            {agent.messageCount.toLocaleString()}
          </span>
        </div>

        <div className="agent-stat">
          <span className="stat-label">Avg Response</span>
          <span className="stat-value">
            {formatTime(agent.averageResponseTime)}
          </span>
        </div>

        {agent.error && (
          <div className="agent-error">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{agent.error}</span>
          </div>
        )}
      </div>

      {/* Activity Bar */}
      <div className="activity-bar">
        <div className="activity-label">Activity</div>
        <div className="activity-track">
          <motion.div
            className="activity-fill"
            style={{ backgroundColor: agentColor }}
            initial={{ width: 0 }}
            animate={{ width: `${activityPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="activity-percent">{Math.round(activityPercent)}%</div>
      </div>
    </motion.div>
  );
};

export const AgentStatusPanel = () => {
  const { pingAgent, pongAgent, statistics, state } = usePingPongStore();

  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${(minutes % 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  return (
    <aside className="agent-status-panel" aria-label="Agent Status Panel">
      <div className="panel-header">
        <h2>Agent Status</h2>
      </div>

      <div className="agent-cards">
        <AgentStatusCard agent={pingAgent} isActive={pingAgent.isActive} />
        <AgentStatusCard agent={pongAgent} isActive={pongAgent.isActive} />
      </div>

      <div className="statistics-section">
        <h3>Session Statistics</h3>

        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">
              {statistics.totalMessages.toLocaleString()}
            </span>
            <span className="stat-label">Total Messages</span>
          </div>

          <div className="stat-item">
            <span className="stat-number">
              {statistics.startTime
                ? formatDuration(statistics.duration)
                : '00:00'}
            </span>
            <span className="stat-label">Duration</span>
          </div>

          <div className="stat-item">
            <span className="stat-number">
              {statistics.messagesPerSecond.toFixed(1)}/s
            </span>
            <span className="stat-label">Current Speed</span>
          </div>

          <div className="stat-item">
            <span className="stat-number">
              {statistics.averageMessagesPerSecond.toFixed(1)}/s
            </span>
            <span className="stat-label">Avg Speed</span>
          </div>

          <div className="stat-item">
            <span className="stat-number">
              {statistics.currentStreak.toLocaleString()}
            </span>
            <span className="stat-label">Current Streak</span>
          </div>

          <div className="stat-item">
            <span className="stat-number">
              {statistics.longestStreak.toLocaleString()}
            </span>
            <span className="stat-label">Longest Streak</span>
          </div>
        </div>

        {/* Session Progress */}
        {state === 'running' && (
          <div className="session-progress">
            <div className="progress-header">
              <span>Session Progress</span>
              {statistics.startTime && (
                <span className="live-timer">
                  🔴{' '}
                  {formatDuration(Date.now() - statistics.startTime.getTime())}
                </span>
              )}
            </div>
            <motion.div
              className="progress-bar"
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="progress-fill" />
            </motion.div>
          </div>
        )}
      </div>
    </aside>
  );
};
