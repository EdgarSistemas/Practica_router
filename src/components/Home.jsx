import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ isAuthenticated, user }) => {
  return (
    <div className="row justify-content-center">
      <div className="col-md-8 text-center">
        <div className="jumbotron bg-light p-5 rounded">
          <h1 className="display-4">¡Bienvenido!</h1>
          <p className="lead">
            Esta es una aplicación de ejemplo con React y .NET Framework
          </p>
          <hr className="my-4" />
          {/* !isAuthenticated significa que: el usuario no ha iniciado sesión */}
          {!isAuthenticated ? (
            <div>
              <p>¿Tienes una cuenta? Inicia sesión. ¿No la tienes? Regístrate</p>
              <div className="mt-4">
                <Link className="btn btn-primary btn-lg me-3" to="/login">
                  Iniciar Sesión
                </Link>
                <Link className="btn btn-outline-primary btn-lg" to="/register">
                  Registrarse
                </Link>
              </div>
            </div>
           
          ) : (
          <div>
              <p className="text-success">
                ¡Has iniciado sesión correctamente!
              </p>
              <div className="mt-4">
                <h3>Información del Usuario</h3>
                <div className="card mt-3">
                  <div className="card-body text-start">
                    <p><strong>ID:</strong> {user?.id}</p>
                    <p><strong>Nombre:</strong> {user?.nombre}</p>
                    <p><strong>Apellido:</strong> {user?.apellido}</p>
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Teléfono:</strong> {user?.telefono || 'No proporcionado'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;