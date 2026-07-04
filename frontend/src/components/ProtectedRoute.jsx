import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center thali-plate">
        <p className="text-brinjal font-display text-lg">Thali laga rahe hain...</p>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
