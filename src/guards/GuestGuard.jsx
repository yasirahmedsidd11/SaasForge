/**
 * GuestGuard
 * Redirects authenticated users away from guest-only routes (like login)
 */

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '../config';

const GuestGuard = ({ children, redirectTo = ROUTES.DASHBOARD }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default GuestGuard;

