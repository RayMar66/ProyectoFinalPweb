import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/Authcontext';
import Loading from './Loading';

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <Loading message="Verificando autenticación..." />;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;