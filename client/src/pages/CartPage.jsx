import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cart from '../components/Cart';
import { useAuth } from '../context/AuthContext';
import { crearPedido } from '../services/pedidos';

// El estado del carrito vive en App (lo usan el Navbar y varias páginas)
export default function CartPage({ items, onSumar, onRestar, onQuitar, onVaciar }) {
  const navigate = useNavigate();
  const { estaAutenticado, token, logout } = useAuth();
  const [enviando, setEnviando] = useState(false);
  const [errorCompra, setErrorCompra] = useState('');

  // Después del login, Login vuelve a la página guardada en "desde"
  function irAlLogin() {
    navigate('/login', { state: { desde: '/carrito' } });
  }

  async function finalizarCompra() {
    if (!estaAutenticado) {
      irAlLogin();
      return;
    }

    setEnviando(true);
    setErrorCompra('');

    try {
      const pedido = await crearPedido(items, token);
      // El carrito se vacía solo si el pedido se creó bien
      onVaciar();
      navigate('/mis-pedidos', { state: { pedidoCreado: pedido._id } });
    } catch (error) {
      if (error.status === 401) {
        // El token venció o ya no es válido: hay que volver a iniciar sesión
        logout();
        irAlLogin();
        return;
      }
      setErrorCompra(error.message);
      setEnviando(false);
    }
  }

  return (
    <section className="seccion-productos">
      <Cart
        items={items}
        onSumar={onSumar}
        onRestar={onRestar}
        onQuitar={onQuitar}
        onVaciar={onVaciar}
        onSeguirComprando={() => navigate('/productos')}
        onFinalizarCompra={finalizarCompra}
        enviando={enviando}
        errorCompra={errorCompra}
        necesitaLogin={!estaAutenticado}
      />
    </section>
  );
}
