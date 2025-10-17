/**
 * Main Component
 * Main layout and routing wrapper
 */

import { BrowserRouter } from 'react-router-dom';
import AppRouter from './AppRouter';
import ErrorBoundary from './ErrorBoundary';

const Main = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default Main;

