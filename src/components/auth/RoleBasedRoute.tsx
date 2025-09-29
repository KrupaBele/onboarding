import React from 'react';
import { useAuthContext } from '../../hooks/useAuth';
import { Navigate } from 'react-router-dom';
import type { UserRole } from '../../types/auth';

interface RoleBasedRouteProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({
  allowedRoles,
  children,
  fallback,
}) => {
  const { authState } = useAuthContext();
  
  if (!authState.user || !allowedRoles.includes(authState.user.role)) {
    if (fallback) {
      return <>{fallback}</>;
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};