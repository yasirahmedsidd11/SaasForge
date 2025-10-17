/**
 * Redux Logger Middleware
 * Logs Redux actions and state changes in development
 */

import { ENV } from '../../config';
import logger from '../../lib/logger';

const loggerMiddleware = (store) => (next) => (action) => {
  if (!ENV.IS_DEV) {
    return next(action);
  }

  const prevState = store.getState();
  logger.group(`Action: ${action.type}`);
  logger.info('Dispatching', action);
  logger.debug('Previous State', prevState);

  const result = next(action);

  const nextState = store.getState();
  logger.debug('Next State', nextState);
  logger.groupEnd();

  return result;
};

export default loggerMiddleware;

