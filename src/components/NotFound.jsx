//componente para página no encontrada
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-md-6 text-center">
        <div className="card">
          <div className="card-body">
            <h1 className="display-1 text-muted">404</h1>
            <h2 className="mb-4">Página No Encontrada</h2>
            <p className="text-muted mb-4">
              La página que estás buscando no existe o ha sido movida.
            </p>
            <Link to="/" className="btn btn-primary">
              Volver al Inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
