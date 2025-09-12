import { motion } from 'framer-motion';
import { useState } from 'react';
import { usePingPongStore } from '../store/pingPongStore.ts';
import type { SessionState } from '../types/index.ts';

interface ControlButtonProps {
  onClick: () => void;
  disabled?: boolean;
  variant: 'primary' | 'secondary' | 'danger';
  icon: string;
  label: string;
  ariaLabel?: string;
  loading?: boolean;
}

const ControlButton = ({
  onClick,
  disabled = false,
  variant,
  icon,
  label,
  ariaLabel,
  loading = false,
}: ControlButtonProps) => {
  const baseClasses = 'control-button';
  const variantClasses = {
    primary: 'control-button-primary',
    secondary: 'control-button-secondary',
    danger: 'control-button-danger',
  };

  return (
    <motion.button
      type="button"
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel || label}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      transition={{ duration: 0.15 }}
    >
      <span className="control-icon">
        {loading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            ⟳
          </motion.span>
        ) : (
          icon
        )}
      </span>
      <span className="control-label">{label}</span>
    </motion.button>
  );
};

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: 'json' | 'csv') => void;
}

const ExportModal = ({ isOpen, onClose, onExport }: ExportModalProps) => {
  const { statistics, messages } = usePingPongStore();

  if (!isOpen) return null;

  const handleExport = (format: 'json' | 'csv') => {
    onExport(format);
    onClose();
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>Export Session Data</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close export modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="export-preview">
            <h4>Session Summary</h4>
            <div className="export-stats">
              <div>Total Messages: {statistics.totalMessages}</div>
              <div>Duration: {Math.floor(statistics.duration / 1000)}s</div>
              <div>
                Average Speed: {statistics.averageMessagesPerSecond.toFixed(1)}
                /s
              </div>
              <div>
                Data Size: ~{Math.round(JSON.stringify(messages).length / 1024)}
                KB
              </div>
            </div>
          </div>

          <div className="export-formats">
            <h4>Choose Format</h4>
            <div className="format-buttons">
              <button
                type="button"
                className="format-button"
                onClick={() => handleExport('json')}
              >
                <span className="format-icon">📄</span>
                <div>
                  <div className="format-name">JSON</div>
                  <div className="format-desc">
                    Complete session data with metadata
                  </div>
                </div>
              </button>

              <button
                type="button"
                className="format-button"
                onClick={() => handleExport('csv')}
              >
                <span className="format-icon">📊</span>
                <div>
                  <div className="format-name">CSV</div>
                  <div className="format-desc">
                    Message data for spreadsheet analysis
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ControlPanel = () => {
  const [showExportModal, setShowExportModal] = useState(false);
  const [showConfirmStop, setShowConfirmStop] = useState(false);

  const {
    state,
    configuration,
    startSession,
    pauseSession,
    stopSession,
    clearMessages,
    exportSessionData,
    setSpeed,
    setMessageLimit,
    setAutoRestart,
    messages,
  } = usePingPongStore();

  const handleStart = () => {
    startSession();
  };

  const handlePause = () => {
    pauseSession();
  };

  const handleStop = () => {
    if (messages.length > 0) {
      setShowConfirmStop(true);
    } else {
      stopSession();
    }
  };

  const handleConfirmStop = () => {
    stopSession();
    setShowConfirmStop(false);
  };

  const handleClear = () => {
    clearMessages();
  };

  const handleExport = (format: 'json' | 'csv') => {
    const data = exportSessionData();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `ping-pong-session-${timestamp}.${format}`;

    let exportData = data;
    let mimeType = 'application/json';

    if (format === 'csv') {
      // Convert to CSV format
      const lines = ['Agent,Message,Timestamp,Response Time,Sequence'];
      messages.forEach((msg) => {
        lines.push(
          [
            msg.agentType,
            `"${msg.content.replace(/"/g, '""')}"`,
            msg.timestamp.toISOString(),
            msg.responseTime?.toString() || '0',
            msg.sequenceNumber.toString(),
          ].join(','),
        );
      });
      exportData = lines.join('\n');
      mimeType = 'text/csv';
    }

    const blob = new Blob([exportData], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getPrimaryButton = () => {
    switch (state) {
      case 'running':
        return {
          icon: '⏸️',
          label: 'Pause',
          onClick: handlePause,
          variant: 'secondary' as const,
        };
      case 'paused':
        return {
          icon: '▶️',
          label: 'Resume',
          onClick: handleStart,
          variant: 'primary' as const,
        };
      case 'stopped':
      case 'idle':
      default:
        return {
          icon: '▶️',
          label: 'Start',
          onClick: handleStart,
          variant: 'primary' as const,
        };
    }
  };

  const primaryButton = getPrimaryButton();

  return (
    <section className="control-panel" aria-label="Session Controls">
      {/* Primary Controls */}
      <div className="primary-controls">
        <ControlButton {...primaryButton} />

        <ControlButton
          icon="⏹️"
          label="Stop"
          variant="danger"
          onClick={handleStop}
          disabled={state === 'idle' || state === 'stopped'}
        />

        <ControlButton
          icon="🗑️"
          label="Clear"
          variant="secondary"
          onClick={handleClear}
          disabled={messages.length === 0}
          ariaLabel="Clear all messages"
        />

        <ControlButton
          icon="📤"
          label="Export"
          variant="secondary"
          onClick={() => setShowExportModal(true)}
          disabled={messages.length === 0}
          ariaLabel="Export session data"
        />
      </div>

      {/* Secondary Controls */}
      <div className="secondary-controls">
        <div className="control-group">
          <label htmlFor="speed-slider" className="control-label">
            Speed: {configuration.speed}/10
          </label>
          <input
            id="speed-slider"
            type="range"
            min="1"
            max="10"
            value={configuration.speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="speed-slider"
            aria-describedby="speed-description"
          />
          <div id="speed-description" className="sr-only">
            Controls how fast messages are exchanged between agents
          </div>
        </div>

        <div className="control-group">
          <label htmlFor="message-limit-input" className="control-label">
            Limit:
          </label>
          <input
            id="message-limit-input"
            type="number"
            min="0"
            max="10000"
            value={configuration.messageLimit}
            onChange={(e) => setMessageLimit(Number(e.target.value))}
            className="limit-input"
            placeholder="0 = unlimited"
          />
          <span className="control-unit">msgs</span>
        </div>

        <div className="control-group">
          <label htmlFor="auto-restart-toggle" className="checkbox-label">
            <input
              id="auto-restart-toggle"
              type="checkbox"
              checked={configuration.autoRestart}
              onChange={(e) => setAutoRestart(e.target.checked)}
              className="auto-restart-checkbox"
            />
            Auto-restart
          </label>
        </div>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
      />

      {/* Stop Confirmation Modal */}
      {showConfirmStop && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowConfirmStop(false)}
        >
          <motion.div
            className="modal-content confirm-modal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Stop Session?</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to stop the current session?</p>
              <p className="confirm-details">
                This will end the ping-pong interaction with {messages.length}{' '}
                messages exchanged.
              </p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="modal-button secondary"
                onClick={() => setShowConfirmStop(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="modal-button danger"
                onClick={handleConfirmStop}
              >
                Stop Session
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};
