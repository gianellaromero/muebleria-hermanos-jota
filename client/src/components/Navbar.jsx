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
      <NavLink to="/" className={claseActiva} aria-label="Ir al inicio">
        <img src="/img/logo.svg" alt="Logo Mueblería Hermanos Jota" width="180" height="60" />
      </NavLink>
      
      <nav aria-label="Navegación principal">
        <ul className="navegacion">
          <li><NavLink to="/" className={claseActiva}>Inicio</NavLink></li>
          <li><NavLink to="/productos" className={claseActiva}>Productos</NavLink></li>
          <li><NavLink to="/contacto" className={claseActiva}>Contacto</NavLink></li>
          
          <li>
            <NavLink to="/carrito" className={claseActiva}>
              Carrito <span className="contador-carrito">{contadorCarrito}</span>
            </NavLink>
          </li>

          {/*  si esta logueado muestra Perfil, si no, Login */}
          {estaAutenticado ? (
            <>
              <li>
                <NavLink to="/perfil" className={claseActiva}>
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
              <li><NavLink to="/registro" className={claseActiva}>Registrarme</NavLink></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}