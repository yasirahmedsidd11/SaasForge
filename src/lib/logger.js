/**
 * Logger Library
 * Centralized logging utility with different log levels
 */

import { ENV } from '../config';

const LOG_LEVELS = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error',
};

const LOG_COLORS = {
  debug: '#9E9E9E',
  info: '#2196F3',
  warn: '#FF9800',
  error: '#F44336',
};

class Logger {
  constructor() {
    this.enabled = ENV.ENABLE_DEBUG_LOGS || ENV.IS_DEV;
    this.history = [];
    this.maxHistorySize = 100;
  }

  /**
   * Format log message
   */
  _formatMessage(level, message, data) {
    const timestamp = new Date().toISOString();
    return {
      timestamp,
      level,
      message,
      data,
    };
  }

  /**
   * Add to history
   */
  _addToHistory(logEntry) {
    this.history.push(logEntry);
    if (this.history.length > this.maxHistorySize) {
      this.history.shift();
    }
  }

  /**
   * Output log to console
   */
  _output(level, message, data) {
    if (!this.enabled && level !== LOG_LEVELS.ERROR) {
      return;
    }

    const logEntry = this._formatMessage(level, message, data);
    this._addToHistory(logEntry);

    const color = LOG_COLORS[level];
    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

    if (data) {
      console[level](
        `%c${prefix}%c ${message}`,
        `color: ${color}; font-weight: bold`,
        'color: inherit',
        data
      );
    } else {
      console[level](
        `%c${prefix}%c ${message}`,
        `color: ${color}; font-weight: bold`,
        'color: inherit'
      );
    }
  }

  /**
   * Debug level logging
   */
  debug(message, data) {
    this._output(LOG_LEVELS.DEBUG, message, data);
  }

  /**
   * Info level logging
   */
  info(message, data) {
    this._output(LOG_LEVELS.INFO, message, data);
  }

  /**
   * Warning level logging
   */
  warn(message, data) {
    this._output(LOG_LEVELS.WARN, message, data);
  }

  /**
   * Error level logging
   */
  error(message, data) {
    this._output(LOG_LEVELS.ERROR, message, data);
    
    // Send to error tracking service if enabled
    if (ENV.ENABLE_ERROR_TRACKING) {
      this._sendToErrorTracking(message, data);
    }
  }

  /**
   * Send error to tracking service
   */
  _sendToErrorTracking(message, data) {
    // TODO: Integrate with Sentry or similar service
    // Example:
    // Sentry.captureException(new Error(message), {
    //   extra: data,
    // });
  }

  /**
   * Get log history
   */
  getHistory() {
    return [...this.history];
  }

  /**
   * Clear log history
   */
  clearHistory() {
    this.history = [];
  }

  /**
   * Enable logging
   */
  enable() {
    this.enabled = true;
  }

  /**
   * Disable logging
   */
  disable() {
    this.enabled = false;
  }

  /**
   * Group logs
   */
  group(label) {
    if (this.enabled) {
      console.group(label);
    }
  }

  /**
   * End group
   */
  groupEnd() {
    if (this.enabled) {
      console.groupEnd();
    }
  }

  /**
   * Log table
   */
  table(data) {
    if (this.enabled) {
      console.table(data);
    }
  }

  /**
   * Log time start
   */
  time(label) {
    if (this.enabled) {
      console.time(label);
    }
  }

  /**
   * Log time end
   */
  timeEnd(label) {
    if (this.enabled) {
      console.timeEnd(label);
    }
  }
}

// Create singleton instance
const logger = new Logger();

export default logger;
export { LOG_LEVELS };

