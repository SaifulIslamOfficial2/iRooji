import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * AdminPrivateRoute — protects /admin/* routes.
 * If not logged in or not admin/subadmin → redirects to /admin/login
 * This is completely separate from the normal user PrivateRoute.
 */
export default function AdminPrivateRoute({ children }) {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (_) {}

  const token = localStorage.getItem('token');

  if (!token || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user.role !== 'admin' && user.role !== 'subadmin') {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
