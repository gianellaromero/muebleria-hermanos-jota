import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ contadorCarrito = 0 }) {
  const { estaAutenticado, usuario, logout } = useAuth();
  const navigate = useNavigate();

  const claseActiva = ({ isActive }) => (isActive ? 'activo' : '');

  function handleLogout() {
    logout();
    navigate('/'); // Vuelve al inicio al cerrar sesion
  }

  return (
    <header className="encabezado">
      <NavLink to="/" className="marca" aria-label="Ir al inicio">
        <img src="/img/logo.svg" alt="Logo Mueblería Hermanos Jota" width="180" height="60" />
        <span className="marca-texto">
          <span className="marca-nombre">Hermanos Jota</span>
          <span className="marca-lema">Mueblería artesanal</span>
        </span>
      </NavLink>

      <nav aria-label="Navegación principal">
        <ul className="navegacion">
          <li><NavLink to="/" end className={claseActiva}>Inicio</NavLink></li>
          <li><NavLink to="/productos" className={claseActiva}>Productos</NavLink></li>
          <li><NavLink to="/contacto" className={claseActiva}>Contacto</NavLink></li>

          <li>
            <NavLink
              to="/carrito"
              className={({ isActive }) => `enlace-carrito${isActive ? ' activo' : ''}`}
            >
              Carrito <span className="contador-carrito">{contadorCarrito}</span>
            </NavLink>
          </li>

          {/*  si esta logueado muestra Perfil, si no, Login */}
          {estaAutenticado ? (
            <>
              <li>
                <NavLink
                  to="/perfil"
                  className={({ isActive }) => `enlace-usuario${isActive ? ' activo' : ''}`}
                >
                  <span className="avatar-usuario" aria-hidden="true">
                    {usuario.nombre.trim().charAt(0).toUpperCase()}
                  </span>
                  Hola, {usuario.nombre}
                </NavLink>
              </li>
              <li>
                <button onClick={handleLogout} className="boton-logout">
                  Cerrar sesión
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/login" className={claseActiva}>Iniciar sesión</NavLink></li>
              <li>
                <NavLink
                  to="/registro"
                  className={({ isActive }) => `enlace-registro${isActive ? ' activo' : ''}`}
                >
                  Registrarme
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
