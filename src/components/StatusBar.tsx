import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePingPongStore } from '../store/pingPongStore.ts';

const formatDuration = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${(minutes % 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
};

const getMemoryUsage = (): string => {
  if ('memory' in performance) {
    const memory = (performance as any).memory;
    return `${Math.round(memory.usedJSHeapSize / 1024 / 1024)}MB`;
  }
  return 'N/A';
};

const getFPS = (): number => {
  let fps = 60; // Default value

  if ('requestAnimationFrame' in window) {
    let frames = 0;
    let lastTime = performance.now();

    const countFrames = () => {
      frames++;
      const currentTime = performance.now();
      if (currentTime - lastTime >= 1000) {
        fps = frames;
        frames = 0;
        lastTime = currentTime;
      }
      requestAnimationFrame(countFrames);
    };

    requestAnimationFrame(countFrames);
  }

  return fps;
};

export const StatusBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [performanceMetrics, setPerformanceMetrics] = useState({
    fps: 60,
    memory: 'N/A',
  });

  const { statistics, messages, state, pingAgent, pongAgent } =
    usePingPongStore();

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Update performance metrics
  useEffect(() => {
    const updateMetrics = () => {
      setPerformanceMetrics({
        fps: getFPS(),
        memory: getMemoryUsage(),
      });
    };

    const metricsTimer = setInterval(updateMetrics, 2000);
    updateMetrics(); // Initial update

    return () => clearInterval(metricsTimer);
  }, []);

  const getLastActionText = (): string => {
    if (messages.length === 0) return 'No activity';

    const lastMessage = messages[messages.length - 1];
    const nextAgent = lastMessage.agentType === 'ping' ? 'PONG' : 'PING';

    return `${lastMessage.agentType.toUpperCase()}→${nextAgent}`;
  };

  const getLastActionTime = (): string => {
    if (messages.length === 0) return '--:--:--';

    const lastMessage = messages[messages.length - 1];
    return lastMessage.timestamp.toLocaleTimeString();
  };

  const getSessionDuration = (): string => {
    if (!statistics.startTime || state === 'idle') return '00:00';

    const duration =
      state === 'running'
        ? currentTime.getTime() - statistics.startTime.getTime()
        : statistics.duration;

    return formatDuration(duration);
  };

  const getConnectionStatus = (): { status: string; color: string } => {
    switch (state) {
      case 'running':
        return { status: 'Connected', color: '#10B981' };
      case 'paused':
        return { status: 'Paused', color: '#F59E0B' };
      case 'error':
        return { status: 'Error', color: '#DC2626' };
      default:
        return { status: 'Idle', color: '#6B7280' };
    }
  };

  const connectionInfo = getConnectionStatus();

  return (
    <footer className="status-bar" role="contentinfo">
      <div className="status-bar-content">
        {/* Left Section - Session Info */}
        <div className="status-section status-left">
          <div className="status-item">
            <span className="status-label">Messages:</span>
            <motion.span
              className="status-value"
              animate={{ scale: messages.length > 0 ? [1, 1.05, 1] : 1 }}
              transition={{ duration: 0.2 }}
            >
              {statistics.totalMessages.toLocaleString()}
            </motion.span>
          </div>

          <div className="status-separator">|</div>

          <div className="status-item">
            <span className="status-label">Running:</span>
            <span className="status-value">{getSessionDuration()}</span>
          </div>

          <div className="status-separator">|</div>

          <div className="status-item">
            <span className="status-label">Speed:</span>
            <span className="status-value">
              {statistics.messagesPerSecond.toFixed(1)}/s
            </span>
          </div>
        </div>

        {/* Center Section - Last Action */}
        <div className="status-section status-center">
          <div className="status-item last-action">
            <span className="status-label">Last:</span>
            <motion.span
              className="status-value last-action-value"
              key={getLastActionText()}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {getLastActionText()}
            </motion.span>
            <span className="last-action-time">{getLastActionTime()}</span>
          </div>

          {/* Activity Indicators */}
          <div className="activity-indicators">
            <motion.div
              className={`activity-dot ping ${pingAgent.isActive ? 'active' : ''}`}
              animate={{
                scale: pingAgent.isActive ? [1, 1.2, 1] : 1,
                backgroundColor: pingAgent.isActive ? '#10B981' : '#374151',
              }}
              transition={{
                duration: 0.5,
                repeat: pingAgent.isActive ? Infinity : 0,
              }}
              title="PING Agent"
            />
            <motion.div
              className={`activity-dot pong ${pongAgent.isActive ? 'active' : ''}`}
              animate={{
                scale: pongAgent.isActive ? [1, 1.2, 1] : 1,
                backgroundColor: pongAgent.isActive ? '#3B82F6' : '#374151',
              }}
              transition={{
                duration: 0.5,
                repeat: pongAgent.isActive ? Infinity : 0,
              }}
              title="PONG Agent"
            />
          </div>
        </div>

        {/* Right Section - Performance & Connection */}
        <div className="status-section status-right">
          <div className="status-item">
            <span className="status-label">FPS:</span>
            <span className="status-value">{performanceMetrics.fps}</span>
          </div>

          <div className="status-separator">|</div>

          <div className="status-item">
            <span className="status-label">Mem:</span>
            <span className="status-value">{performanceMetrics.memory}</span>
          </div>

          <div className="status-separator">|</div>

          <div className="status-item connection-status">
            <motion.div
              className="connection-indicator"
              style={{ backgroundColor: connectionInfo.color }}
              animate={{
                opacity: state === 'running' ? [1, 0.6, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: state === 'running' ? Infinity : 0,
              }}
            />
            <span className="status-value">{connectionInfo.status}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar for Running Sessions */}
      {state === 'running' && (
        <motion.div
          className="session-progress-bar"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="progress-fill"
            animate={{
              backgroundPosition: ['0% 0%', '100% 0%'],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      )}
    </footer>
  );
};
