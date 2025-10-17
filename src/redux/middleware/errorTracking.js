/**
 * Redux Error Tracking Middleware
 * Captures Redux errors for tracking
 */

import errorTracking from '../../lib/errorTracking';
import logger from '../../lib/logger';

const errorTrackingMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    logger.error('Redux error caught', { action, error });

    // Track error
    errorTracking.captureException(error, {
      action: action.type,
      payload: action.payload,
      state: store.getState(),
    });

    // Re-throw the error
    throw error;
  }
};

export default errorTrackingMiddleware;

