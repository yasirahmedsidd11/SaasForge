/**
 * useAuth Hook
 * Custom hook for authentication operations
 */

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    loginStart,
    loginSuccess,
    loginFailure,
    registerStart,
    registerSuccess,
    registerFailure,
    logout as logoutAction,
} from '../redux';
import { AuthService } from '../services';
import { ROUTES } from '../config';
import analytics from '../lib/analytics';
import logger from '../lib/logger';

export const useAuth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, isAuthenticated, isLoading, error } = useSelector((state) => state.auth);

    /**
     * Login user
     */
    const login = async (credentials, redirectPath = ROUTES.DASHBOARD) => {
        try {
            dispatch(loginStart());
            const { user, token } = await AuthService.login(credentials);

            dispatch(loginSuccess({ user, token }));
            analytics.login();
            logger.info('User logged in', { userId: user.id });

            if (redirectPath) {
                navigate(redirectPath);
            }

            return { success: true, user };
        } catch (error) {
            const errorMessage = error.message || 'Login failed';
            dispatch(loginFailure(errorMessage));
            logger.error('Login error', error);
            return { success: false, error: errorMessage };
        }
    };

    /**
     * Register user
     */
    const register = async (userData, redirectPath = ROUTES.DASHBOARD) => {
        try {
            dispatch(registerStart());
            const { user, token } = await AuthService.register(userData);

            dispatch(registerSuccess({ user, token }));
            analytics.signUp();
            logger.info('User registered', { userId: user.id });

            if (redirectPath) {
                navigate(redirectPath);
            }

            return { success: true, user };
        } catch (error) {
            const errorMessage = error.message || 'Registration failed';
            dispatch(registerFailure(errorMessage));
            logger.error('Registration error', error);
            return { success: false, error: errorMessage };
        }
    };

    /**
     * Logout user
     */
    const logout = async (redirectPath = ROUTES.LOGIN) => {
        try {
            await AuthService.logout();
            dispatch(logoutAction());
            analytics.logout();
            logger.info('User logged out');

            if (redirectPath) {
                navigate(redirectPath);
            }
        } catch (error) {
            logger.error('Logout error', error);
            // Still log out locally even if API call fails
            dispatch(logoutAction());
            if (redirectPath) {
                navigate(redirectPath);
            }
        }
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        register,
        logout,
    };
};

export default useAuth;

