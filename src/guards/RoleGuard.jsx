/**
 * RoleGuard
 * Protects routes based on user roles
 */

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '../config';

const RoleGuard = ({
    children,
    allowedRoles = [],
    redirectTo = ROUTES.FORBIDDEN
}) => {
    const { user } = useSelector((state) => state.auth);

    // Check if user has required role
    const hasRequiredRole = () => {
        if (!user || !user.role) return false;
        if (allowedRoles.length === 0) return true; // No role restriction

        // Support both single role and multiple roles
        const userRoles = Array.isArray(user.role) ? user.role : [user.role];
        return allowedRoles.some(role => userRoles.includes(role));
    };

    if (!hasRequiredRole()) {
        return <Navigate to={redirectTo} replace />;
    }

    return children;
};

export default RoleGuard;

