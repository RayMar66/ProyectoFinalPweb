// context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthChange, getCurrentUserData, logoutUser } from '../services/authService';
import { Navigate } from 'react-router-dom';

// Crear el contexto
const AuthContext = createContext();

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};

// Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      try {
        if (user) {
          // Usuario logueado
          setCurrentUser(user);
          
          // Obtener datos adicionales del usuario
          const additionalUserData = await getCurrentUserData(user.uid);
          setUserData(additionalUserData);
        } else {
          // Usuario no logueado
          setCurrentUser(null);
          setUserData(null);
        }
      } catch (error) {
        console.error('Error al obtener datos del usuario:', error);
        setError('Error al cargar datos del usuario');
      } finally {
        setLoading(false);
      }
    });

    // Cleanup function
    return () => {
      unsubscribe();
    };
  }, []);

  // Función para logout
  const logout = async () => {
    try {
      await logoutUser();
      setCurrentUser(null);
      setUserData(null);
      setError(null);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      setError('Error al cerrar sesión');
    }
  };

  // Función para actualizar datos del usuario
  const refreshUserData = async () => {
    if (currentUser) {
      try {
        const freshUserData = await getCurrentUserData(currentUser.uid);
        setUserData(freshUserData);
      } catch (error) {
        console.error('Error al actualizar datos:', error);
      }
    }
  };

  // Verificar si el usuario está autenticado
  const isAuthenticated = currentUser !== null;

  // Verificar si el usuario actual es el autor de un post
  const isAuthor = (authorId) => {
    return currentUser && currentUser.uid === authorId;
  };

  const value = {
    // Estados
    currentUser,
    userData,
    loading,
    error,
    isAuthenticated,
    
    // Funciones
    logout,
    refreshUserData,
    isAuthor,
    
    // Utilidades
    setError // Para manejar errores desde componentes
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Componente para proteger rutas privadas
export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Cargando...</div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Componente para rutas públicas (no mostrar si está logueado)
export const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Cargando...</div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/" replace />;
};