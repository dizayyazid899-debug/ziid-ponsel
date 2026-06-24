import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingScreen from '../pages/LoadingScreen';

/**
 * PublicRoute: hanya untuk guest (belum login).
 * Jika user sudah login, redirect ke dashboard sesuai role.
 */
export default function PublicRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) return <LoadingScreen />;

  if (user) {
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (user.role === 'penjual') return <Navigate to="/seller" replace />;
    return <Navigate to="/buyer" replace />;
  }

  return children;
}
