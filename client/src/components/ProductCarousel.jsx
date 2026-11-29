import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerProductos } from '../services/productos';
import { formatPrice } from '../utils/formatPrice';
import { imagenProducto } from '../utils/imagenProducto';

const INTERVALO_MS = 4000;

// Corre la pista una tarjeta hacia un lado; al llegar al final vuelve al principio
function mover(elemento, direccion) {
  if (!elemento) return;
  const tarjeta = elemento.querySelector('.tarjeta-carrusel');
  const paso = tarjeta ? tarjeta.offsetWidth + 20 : elemento.clientWidth;
  const final = elemento.scrollWidth - elemento.clientWidth;

  if (direccion > 0 && elemento.scrollLeft >= final - 5) {
    elemento.scrollTo({ left: 0, behavior: 'smooth' });
  } else if (direccion < 0 && elemento.scrollLeft <= 5) {
    elemento.scrollTo({ left: final, behavior: 'smooth' });
  } else {
    elemento.scrollBy({ left: paso * direccion, behavior: 'smooth' });
  }
}

// Carrusel del inicio: muestra los productos del catálogo y avanza solo.
// Se pausa cuando el mouse o el foco están encima, y no se mueve solo
// si el usuario pidió reducir las animaciones.
export default function ProductCarousel() {
  const [productos, setProductos] = useState([]);
  const [pausado, setPausado] = useState(false);
  const pista = useRef(null);

  useEffect(() => {
    let cancelado = false;
    obtenerProductos()
      .then((datos) => {
        if (!cancelado && Array.isArray(datos)) setProductos(datos);
      })
      // Si la API no responde, el inicio se muestra igual, sin el carrusel
      .catch(() => {});
    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    const reducirMovimiento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (pausado || reducirMovimiento || productos.length < 2) return;
    const timer = setInterval(() => mover(pista.current, 1), INTERVALO_MS);
    return () => clearInterval(timer);
  }, [pausado, productos.length]);

  if (productos.length === 0) return null;

  return (
    <section className="seccion-carrusel" aria-labelledby="titulo-carrusel">
      <div className="encabezado-carrusel">
        <div>
          <p className="etiqueta">Nuestro catálogo</p>
          <h2 id="titulo-carrusel">Muebles que cuentan historias</h2>
        </div>
        <div className="controles-carrusel">
          <button type="button" onClick={() => mover(pista.current, -1)} aria-label="Ver productos anteriores">
            ←
          </button>
          <button type="button" onClick={() => mover(pista.current, 1)} aria-label="Ver más productos">
            →
          </button>
        </div>
      </div>

      <div
        className="pista-carrusel"
        ref={pista}
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocus={() => setPausado(true)}
        onBlur={() => setPausado(false)}
      >
        {productos.map((producto) => (
          <Link key={producto.id} to={`/productos/${producto.id}`} className="tarjeta-carrusel">
            <img src={imagenProducto(producto)} alt={producto.nombre} loading="lazy" />
            <div>
              <span className="categoria-carrusel">{producto.categoria}</span>
              <h3>{producto.nombre}</h3>
              <p>{formatPrice(producto.precio)}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="pie-carrusel">
        <Link to="/productos" className="boton">
          Ver todo el catálogo
        </Link>
      </div>
    </section>
  );
}
