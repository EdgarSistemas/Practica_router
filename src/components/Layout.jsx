import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children, isAuthenticated, user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Practica React ROUTER
          </Link>
          
          <div className="navbar-nav ms-auto">
            {isAuthenticated ? (
              <div className="d-flex align-items-center">
                <span className="navbar-text me-3">
                  Hola, {user?.nombre}
                </span>
                <button 
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div>
                <Link className="btn btn-outline-light btn-sm me-2" to="/login">
                  Iniciar Sesión
                </Link>
                <Link className="btn btn-light btn-sm" to="/register">
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="container mt-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;