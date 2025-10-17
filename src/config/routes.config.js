/**
 * Routes Configuration
 * Centralized route path definitions
 */

export const ROUTES = {
    // Public Routes
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    VERIFY_EMAIL: '/verify-email',

    // Protected Routes
    DASHBOARD: '/dashboard',

    // User Management
    USERS: '/users',
    USER_PROFILE: '/users/:id',
    USER_SETTINGS: '/users/settings',

    // Settings
    SETTINGS: '/settings',
    SETTINGS_PROFILE: '/settings/profile',
    SETTINGS_SECURITY: '/settings/security',
    SETTINGS_PREFERENCES: '/settings/preferences',
    SETTINGS_NOTIFICATIONS: '/settings/notifications',

    // Error Pages
    NOT_FOUND: '/404',
    UNAUTHORIZED: '/401',
    FORBIDDEN: '/403',
    SERVER_ERROR: '/500',

    // Wildcard
    CATCH_ALL: '*',
};

// Route Metadata
export const ROUTE_META = {
    [ROUTES.LOGIN]: {
        title: 'Login',
        requiresAuth: false,
        redirectIfAuth: ROUTES.DASHBOARD,
    },
    [ROUTES.REGISTER]: {
        title: 'Register',
        requiresAuth: false,
        redirectIfAuth: ROUTES.DASHBOARD,
    },
    [ROUTES.DASHBOARD]: {
        title: 'Dashboard',
        requiresAuth: true,
        roles: [],
    },
    [ROUTES.USERS]: {
        title: 'Users',
        requiresAuth: true,
        roles: ['admin', 'manager'],
        permissions: ['users.view'],
    },
    [ROUTES.SETTINGS]: {
        title: 'Settings',
        requiresAuth: true,
        roles: [],
    },
};

// Helper function to generate route with params
export const generatePath = (path, params = {}) => {
    let generatedPath = path;
    Object.entries(params).forEach(([key, value]) => {
        generatedPath = generatedPath.replace(`:${key}`, value);
    });
    return generatedPath;
};

export default ROUTES;

