/**
 * PermissionGuard
 * Protects routes and components based on user permissions
 */

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '../config';
import { hasPermission, hasAnyPermission, hasAllPermissions } from '../utils/permissions';

const PermissionGuard = ({ 
  children, 
  requiredPermissions = [],
  requireAll = false, // true: needs all permissions, false: needs any permission
  redirectTo = ROUTES.FORBIDDEN,
  fallback = null, // Optional: render fallback instead of redirecting
}) => {
  const { user } = useSelector((state) => state.auth);

  // Check if user has required permissions
  const hasRequiredPermissions = () => {
    if (!user || !user.permissions) return false;
    if (requiredPermissions.length === 0) return true; // No permission restriction
    
    if (requireAll) {
      return hasAllPermissions(user.permissions, requiredPermissions);
    } else {
      return hasAnyPermission(user.permissions, requiredPermissions);
    }
  };

  const authorized = hasRequiredPermissions();

  // Render fallback if provided and not authorized
  if (!authorized && fallback) {
    return fallback;
  }

  // Redirect if not authorized
  if (!authorized) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

/**
 * Hook version for conditional rendering
 */
export const usePermission = (permission) => {
  const { user } = useSelector((state) => state.auth);
  
  if (!user || !user.permissions) return false;
  return hasPermission(user.permissions, permission);
};

/**
 * Component wrapper for permission-based rendering
 */
export const WithPermission = ({ permission, children, fallback = null }) => {
  const hasAccess = usePermission(permission);
  
  if (!hasAccess) {
    return fallback;
  }
  
  return children;
};

export default PermissionGuard;

