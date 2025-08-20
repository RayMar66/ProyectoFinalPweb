import React from 'react';
import { Link } from 'react-router-dom';
import Register from '../components/auth/Register';

const RegisterPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Crear Cuenta</h1>
          <p>Únete a nuestra comunidad y comparte tus ideas</p>
        </div>
        
        <Register />
        
        <div className="auth-footer">
          <p>
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="auth-link">
              Inicia sesión aquí
            </Link>
          </p>
          <Link to="/" className="back-home-link">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;