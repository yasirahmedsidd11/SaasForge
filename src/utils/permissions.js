/**
 * Permission Utilities
 * Helper functions for permission checking
 */

/**
 * Check if user has a specific permission
 * @param {Array} userPermissions - User's permissions
 * @param {string} permission - Permission to check
 * @returns {boolean}
 */
export const hasPermission = (userPermissions = [], permission) => {
  if (!Array.isArray(userPermissions)) {
    return false;
  }
  
  // Check for wildcard permission
  if (userPermissions.includes('*')) {
    return true;
  }
  
  // Check for exact match
  if (userPermissions.includes(permission)) {
    return true;
  }
  
  // Check for wildcard patterns (e.g., "users.*" matches "users.view")
  return userPermissions.some((userPerm) => {
    if (userPerm.endsWith('.*')) {
      const basePermission = userPerm.slice(0, -2);
      return permission.startsWith(basePermission + '.');
    }
    return false;
  });
};

/**
 * Check if user has any of the specified permissions
 * @param {Array} userPermissions - User's permissions
 * @param {Array} permissions - Permissions to check
 * @returns {boolean}
 */
export const hasAnyPermission = (userPermissions = [], permissions = []) => {
  return permissions.some((permission) =>
    hasPermission(userPermissions, permission)
  );
};

/**
 * Check if user has all of the specified permissions
 * @param {Array} userPermissions - User's permissions
 * @param {Array} permissions - Permissions to check
 * @returns {boolean}
 */
export const hasAllPermissions = (userPermissions = [], permissions = []) => {
  return permissions.every((permission) =>
    hasPermission(userPermissions, permission)
  );
};

/**
 * Check if user has a specific role
 * @param {string|Array} userRole - User's role(s)
 * @param {string} role - Role to check
 * @returns {boolean}
 */
export const hasRole = (userRole, role) => {
  if (Array.isArray(userRole)) {
    return userRole.includes(role);
  }
  return userRole === role;
};

/**
 * Check if user has any of the specified roles
 * @param {string|Array} userRole - User's role(s)
 * @param {Array} roles - Roles to check
 * @returns {boolean}
 */
export const hasAnyRole = (userRole, roles = []) => {
  return roles.some((role) => hasRole(userRole, role));
};

/**
 * Check if user is admin
 * @param {string|Array} userRole - User's role(s)
 * @returns {boolean}
 */
export const isAdmin = (userRole) => {
  return hasRole(userRole, 'admin');
};

/**
 * Check if user is manager or admin
 * @param {string|Array} userRole - User's role(s)
 * @returns {boolean}
 */
export const isManagerOrAdmin = (userRole) => {
  return hasAnyRole(userRole, ['admin', 'manager']);
};

/**
 * Get permission scope
 * @param {string} permission - Permission string (e.g., "users.view")
 * @returns {Object} - { resource, action }
 */
export const getPermissionScope = (permission) => {
  const parts = permission.split('.');
  return {
    resource: parts[0],
    action: parts[1] || '*',
  };
};

/**
 * Permission definitions
 */
export const PERMISSIONS = {
  // User permissions
  USERS_VIEW: 'users.view',
  USERS_CREATE: 'users.create',
  USERS_EDIT: 'users.edit',
  USERS_DELETE: 'users.delete',
  USERS_ALL: 'users.*',
  
  // Settings permissions
  SETTINGS_VIEW: 'settings.view',
  SETTINGS_MANAGE: 'settings.manage',
  
  // Dashboard permissions
  DASHBOARD_VIEW: 'dashboard.view',
  DASHBOARD_ANALYTICS: 'dashboard.analytics',
  
  // Admin permissions
  ADMIN_ALL: '*',
};

export default {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  hasRole,
  hasAnyRole,
  isAdmin,
  isManagerOrAdmin,
  getPermissionScope,
  PERMISSIONS,
};

