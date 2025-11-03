import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';

const NotFound = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <Layout isAuthenticated={isAuthenticated} user={user} onLogout={logout}>
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <div className="card border-0 shadow">
            <div className="card-body py-5">
              <div className="text-muted mb-4" style={{ fontSize: '6rem' }}>
                404
              </div>
              <h2 className="h1 mb-3">Página No Encontrada</h2>
              <p className="text-muted mb-4">
                Lo sentimos, la página que estás buscando no existe o ha sido movida.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/" className="btn btn-primary">
                  Volver al Inicio
                </Link>
                <button 
                  onClick={() => window.history.back()} 
                  className="btn btn-outline-secondary"
                >
                  Regresar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;