import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingScreen from '../pages/LoadingScreen';

/**
 * SellerRoute: untuk role 'penjual' dan 'admin'.
 */
export default function SellerRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'penjual' && user.role !== 'admin') {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
