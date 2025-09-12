import { motion } from 'framer-motion';
import type { Message } from '../types/index.ts';

interface MessageBubbleProps {
  message: Message;
  onClick?: () => void;
  isSelected?: boolean;
}

const getAgentColor = (
  agentType: 'ping' | 'pong',
): { bg: string; text: string } => {
  return agentType === 'ping'
    ? { bg: 'linear-gradient(135deg, #10B981, #059669)', text: '#ffffff' }
    : { bg: 'linear-gradient(135deg, #3B82F6, #2563EB)', text: '#ffffff' };
};

const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
};

const formatResponseTime = (ms?: number): string => {
  if (!ms || ms === 0) return '';
  return `${(ms / 1000).toFixed(3)}s`;
};

export const MessageBubble = ({
  message,
  onClick,
  isSelected = false,
}: MessageBubbleProps) => {
  const colors = getAgentColor(message.agentType);
  const agentIcon = message.agentType === 'ping' ? '🏓' : '🏓';

  return (
    <motion.div
      className={`message-bubble ${message.agentType} ${isSelected ? 'selected' : ''}`}
      style={{
        background: colors.bg,
        color: colors.text,
      }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{
        opacity: 1,
        scale: isSelected ? 1.05 : 1,
        y: 0,
        boxShadow: isSelected
          ? `0 8px 25px ${message.agentType === 'ping' ? '#10B98140' : '#3B82F640'}`
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
      exit={{ opacity: 0, scale: 0.8, y: -20 }}
      transition={{
        duration: 0.3,
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 6px 20px ${message.agentType === 'ping' ? '#10B98130' : '#3B82F630'}`,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`${message.agentType.toUpperCase()} message ${message.sequenceNumber}: ${message.content}`}
    >
      <div className="message-header">
        <div className="message-agent">
          <span className="agent-icon">{agentIcon}</span>
          <span className="agent-type">{message.agentType.toUpperCase()}</span>
          <span className="message-number">#{message.sequenceNumber}</span>
        </div>

        {message.responseTime && message.responseTime > 0 && (
          <div className="response-time-badge">
            {formatResponseTime(message.responseTime)}
          </div>
        )}
      </div>

      <div className="message-content">{message.content}</div>

      {message.targetAgent && (
        <div className="message-target">→ {message.targetAgent}</div>
      )}

      <div className="message-footer">
        <div className="message-timestamp">{formatTime(message.timestamp)}</div>

        {isSelected && (
          <motion.div
            className="selected-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            ✓ Selected
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
