import { motion } from 'framer-motion';
import { useState } from 'react';
import { usePingPongStore } from '../store/pingPongStore.ts';
import type { SessionState } from '../types/index.ts';

const getStatusColor = (state: SessionState): string => {
  switch (state) {
    case 'running':
      return '#10B981'; // Green
    case 'paused':
      return '#F59E0B'; // Amber
    case 'stopped':
      return '#EF4444'; // Red
    case 'error':
      return '#DC2626'; // Dark red
    default:
      return '#6B7280'; // Gray
  }
};

const getStatusText = (state: SessionState): string => {
  switch (state) {
    case 'running':
      return 'Running';
    case 'paused':
      return 'Paused';
    case 'stopped':
      return 'Stopped';
    case 'error':
      return 'Error';
    default:
      return 'Idle';
  }
};

export const Header = () => {
  const [showSettings, setShowSettings] = useState(false);
  const {
    state,
    configuration,
    toggleSound,
    setMessageLimit,
    setSpeed,
    setAutoRestart,
    setVisualizationMode,
  } = usePingPongStore();

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo and Title */}
        <div className="header-left">
          <motion.div
            className="logo"
            animate={{ rotate: state === 'running' ? 360 : 0 }}
            transition={{
              duration: 2,
              repeat: state === 'running' ? Infinity : 0,
              ease: 'linear',
            }}
          >
            🏓
          </motion.div>
          <h1 className="title">Claude Ping-Pong</h1>
        </div>

        {/* Status and Controls */}
        <div className="header-right">
          {/* Status Indicator */}
          <div className="status-indicator">
            <motion.div
              className="status-dot"
              style={{ backgroundColor: getStatusColor(state) }}
              animate={{ scale: state === 'running' ? [1, 1.2, 1] : 1 }}
              transition={{
                duration: 1.5,
                repeat: state === 'running' ? Infinity : 0,
              }}
            />
            <span className="status-text">{getStatusText(state)}</span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            className="icon-button"
            onClick={toggleSound}
            aria-label={`Sound ${configuration.soundEnabled ? 'enabled' : 'disabled'}`}
            title={`Turn sound ${configuration.soundEnabled ? 'off' : 'on'}`}
          >
            {configuration.soundEnabled ? '🔊' : '🔇'}
          </button>

          {/* Settings */}
          <div className="settings-container">
            <button
              type="button"
              className="icon-button"
              onClick={() => setShowSettings(!showSettings)}
              aria-label="Open settings"
              aria-expanded={showSettings}
            >
              ⚙️
            </button>

            {showSettings && (
              <motion.div
                className="settings-panel"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="settings-section">
                  <label htmlFor="message-limit">
                    Message Limit
                    <input
                      id="message-limit"
                      type="number"
                      min="0"
                      max="10000"
                      value={configuration.messageLimit}
                      onChange={(e) => setMessageLimit(Number(e.target.value))}
                      className="settings-input"
                    />
                    <small>0 = unlimited</small>
                  </label>
                </div>

                <div className="settings-section">
                  <label htmlFor="speed-control">
                    Speed ({configuration.speed}/10)
                    <input
                      id="speed-control"
                      type="range"
                      min="1"
                      max="10"
                      value={configuration.speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="settings-slider"
                    />
                  </label>
                </div>

                <div className="settings-section">
                  <label htmlFor="auto-restart" className="checkbox-label">
                    <input
                      id="auto-restart"
                      type="checkbox"
                      checked={configuration.autoRestart}
                      onChange={(e) => setAutoRestart(e.target.checked)}
                      className="settings-checkbox"
                    />
                    Auto-restart sessions
                  </label>
                </div>

                <div className="settings-section">
                  <label htmlFor="visualization-mode">
                    Visualization Mode
                    <select
                      id="visualization-mode"
                      value={configuration.visualizationMode}
                      onChange={(e) =>
                        setVisualizationMode(
                          e.target.value as 'linear' | 'circular' | 'graph',
                        )
                      }
                      className="settings-select"
                    >
                      <option value="linear">Linear Stream</option>
                      <option value="circular">Circular</option>
                      <option value="graph">Graph Network</option>
                    </select>
                  </label>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
