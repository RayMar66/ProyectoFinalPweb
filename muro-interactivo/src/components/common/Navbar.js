import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { useAuth } from '../../context/Authcontext';
import { Home, LogOut, User, UserPlus, MessageSquare } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { user, userProfile } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentPage('home');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <MessageSquare size={32} />
          <span>Muro Interactivo</span>
        </div>
                
        <div className="navbar-nav">
          <button
            onClick={() => setCurrentPage('home')}
            className={`navbar-button ${currentPage === 'home' ? 'active' : ''}`}
          >
            <Home size={16} />
            Inicio
          </button>

          {user ? (
            <>
              <div className="user-info">
                <User size={16} />
                <span className="user-name">
                  {userProfile 
                    ? `${userProfile.nombre} ${userProfile.apellido}` 
                    : user.displayName || user.email
                  }
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="navbar-button logout-btn"
              >
                <LogOut size={16} />
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentPage('login')}
                className={`navbar-button ${currentPage === 'login' ? 'active' : ''}`}
              >
                <User size={16} />
                Iniciar Sesión
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className={`navbar-button ${currentPage === 'register' ? 'active' : ''}`}
              >
                <UserPlus size={16} />
                Registrarse
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;