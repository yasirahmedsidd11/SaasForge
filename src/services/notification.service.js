/**
 * Notification Service
 * Toast/notification management utility
 */

import logger from '../lib/logger';

// This service can be used with libraries like react-toastify, react-hot-toast, etc.
// For now, it's a wrapper that can be easily integrated with any notification library

class NotificationServiceClass {
  constructor() {
    this.notificationLib = null;
    this.initialized = false;
  }

  /**
   * Initialize with a notification library
   * @param {Object} lib - Notification library (e.g., toast from react-hot-toast)
   */
  init(lib) {
    this.notificationLib = lib;
    this.initialized = true;
    logger.info('Notification service initialized');
  }

  /**
   * Show success notification
   */
  success(message, options = {}) {
    if (!this.initialized) {
      console.log('✅', message);
      return;
    }

    try {
      this.notificationLib.success(message, {
        duration: 4000,
        position: 'top-right',
        ...options,
      });
    } catch (error) {
      logger.error('Failed to show success notification', error);
    }
  }

  /**
   * Show error notification
   */
  error(message, options = {}) {
    if (!this.initialized) {
      console.error('❌', message);
      return;
    }

    try {
      this.notificationLib.error(message, {
        duration: 5000,
        position: 'top-right',
        ...options,
      });
    } catch (error) {
      logger.error('Failed to show error notification', error);
    }
  }

  /**
   * Show warning notification
   */
  warning(message, options = {}) {
    if (!this.initialized) {
      console.warn('⚠️', message);
      return;
    }

    try {
      // Some libraries don't have warning, use custom or error
      if (this.notificationLib.warning) {
        this.notificationLib.warning(message, {
          duration: 4000,
          position: 'top-right',
          ...options,
        });
      } else {
        this.notificationLib(message, {
          icon: '⚠️',
          duration: 4000,
          position: 'top-right',
          ...options,
        });
      }
    } catch (error) {
      logger.error('Failed to show warning notification', error);
    }
  }

  /**
   * Show info notification
   */
  info(message, options = {}) {
    if (!this.initialized) {
      console.info('ℹ️', message);
      return;
    }

    try {
      if (this.notificationLib.info) {
        this.notificationLib.info(message, {
          duration: 4000,
          position: 'top-right',
          ...options,
        });
      } else {
        this.notificationLib(message, {
          icon: 'ℹ️',
          duration: 4000,
          position: 'top-right',
          ...options,
        });
      }
    } catch (error) {
      logger.error('Failed to show info notification', error);
    }
  }

  /**
   * Show loading notification
   */
  loading(message, options = {}) {
    if (!this.initialized) {
      console.log('⏳', message);
      return null;
    }

    try {
      return this.notificationLib.loading(message, {
        position: 'top-right',
        ...options,
      });
    } catch (error) {
      logger.error('Failed to show loading notification', error);
      return null;
    }
  }

  /**
   * Show promise notification
   * Automatically shows loading, success, or error based on promise result
   */
  promise(promise, messages = {}, options = {}) {
    if (!this.initialized) {
      return promise;
    }

    try {
      return this.notificationLib.promise(
        promise,
        {
          loading: messages.loading || 'Loading...',
          success: messages.success || 'Success!',
          error: messages.error || 'Error occurred',
        },
        {
          position: 'top-right',
          ...options,
        }
      );
    } catch (error) {
      logger.error('Failed to show promise notification', error);
      return promise;
    }
  }

  /**
   * Dismiss notification by ID
   */
  dismiss(toastId) {
    if (!this.initialized) {
      return;
    }

    try {
      this.notificationLib.dismiss(toastId);
    } catch (error) {
      logger.error('Failed to dismiss notification', error);
    }
  }

  /**
   * Dismiss all notifications
   */
  dismissAll() {
    if (!this.initialized) {
      return;
    }

    try {
      this.notificationLib.dismiss();
    } catch (error) {
      logger.error('Failed to dismiss all notifications', error);
    }
  }

  /**
   * Show custom notification
   */
  custom(content, options = {}) {
    if (!this.initialized) {
      console.log(content);
      return;
    }

    try {
      return this.notificationLib.custom(content, {
        duration: 4000,
        position: 'top-right',
        ...options,
      });
    } catch (error) {
      logger.error('Failed to show custom notification', error);
    }
  }
}

// Create singleton instance
const NotificationService = new NotificationServiceClass();

export default NotificationService;

