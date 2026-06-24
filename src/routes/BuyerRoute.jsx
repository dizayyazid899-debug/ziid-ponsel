import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingScreen from '../pages/LoadingScreen';

/**
 * BuyerRoute: untuk role 'pembeli' dan 'admin'.
 */
export default function BuyerRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'pembeli' && user.role !== 'admin') {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
