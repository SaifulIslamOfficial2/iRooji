import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * PrivateRoute — protects routes by authentication and optional role check.
 * Fix #5: instead of silently redirecting to '/', it redirects to the correct
 * dashboard based on the user's actual role, preventing a confusing blank page.
 */
export default function PrivateRoute({ children, roles }) {
  const { user } = useAuth();
  const location = useLocation();

  // Not logged in → go to login, preserve the intended destination
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  // Logged in but wrong role → redirect to their correct dashboard
  if (roles && !roles.includes(user.role)) {
    if (user.role === 'admin' || user.role === 'subadmin') return <Navigate to="/admin" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
