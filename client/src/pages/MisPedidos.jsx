import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { obtenerMisPedidos } from '../services/pedidos';
import { formatPrice } from '../utils/formatPrice';

const ESTADOS = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Página privada (la protege ProtectedRoute): historial de pedidos del usuario
export default function MisPedidos() {
  const { token, logout } = useAuth();
  const location = useLocation();
  const pedidoCreado = location.state?.pedidoCreado;

  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [sesionVencida, setSesionVencida] = useState(false);

  useEffect(() => {
    let cancelado = false;

    obtenerMisPedidos(token)
      .then((datos) => {
        if (!cancelado) setPedidos(datos);
      })
      .catch((err) => {
        if (cancelado) return;
        if (err.status === 401) setSesionVencida(true);
        else setError(err.message);
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [token]);

  // Token vencido o inválido: al cerrar la sesión, ProtectedRoute manda a /login
  useEffect(() => {
    if (sesionVencida) logout();
  }, [sesionVencida, logout]);

  return (
    <section className="seccion-productos">
      <h1>Mis pedidos</h1>

      {pedidoCreado && (
        <p className="mensaje-exito" role="status">¡Gracias por tu compra! Tu pedido se registró correctamente.</p>
      )}

      {cargando && <p className="cargando">Cargando pedidos...</p>}
      {error && <p className="mensaje-error" role="alert">{error}</p>}

      {!cargando && !error && pedidos.length === 0 && (
        <>
          <p className="sin-resultados">Todavía no tenés pedidos.</p>
          <Link to="/productos" className="boton">
            Ir al catálogo
          </Link>
        </>
      )}

      <div className="lista-pedidos">
        {pedidos.map((pedido) => (
          <article key={pedido._id} className="tarjeta-pedido">
            <header className="encabezado-pedido">
              <div>
                <h2>Pedido #{pedido._id.slice(-6).toUpperCase()}</h2>
                <p>{formatearFecha(pedido.fecha || pedido.createdAt)}</p>
              </div>
              <span className={`estado-pedido estado-${pedido.estado}`}>
                {ESTADOS[pedido.estado] || pedido.estado}
              </span>
            </header>

            <ul className="items-pedido">
              {pedido.productos.map((item) => (
                <li key={item._id || item.producto?._id || item.nombre}>
                  <span>
                    {item.cantidad} × {item.nombre}
                  </span>
                  <span>{formatPrice(item.subtotal)}</span>
                </li>
              ))}
            </ul>

            <p className="precio">
              <strong>Total:</strong> {formatPrice(pedido.total)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
