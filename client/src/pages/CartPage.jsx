import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Cart from '../components/Cart';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const API_URL = "http://localhost:3001/api";

export default function CartPage() {
  const navigate = useNavigate();
  
  // 1. Obtenemos el carrito y las funciones del contexto global
  const { carrito, agregarAlCarrito, restarDelCarrito, quitarDelCarrito, vaciarCarrito } = useContext(CartContext);
  
  // 2. Obtenemos el estado de autenticación y el token
  const { estaAutenticado, token } = useContext(AuthContext);

  // 3. Función para enviar el pedido al backend
  async function finalizarCompra() {
    if (!estaAutenticado) {
      alert("Debés iniciar sesión para finalizar la compra");
      navigate("/login");
      return;
    }

    if (carrito.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    try {
      // Armamos el formato que espera el backend (usando 'id' o '_id' según cómo venga tu producto)
      const productosPedido = carrito.map((item) => ({
        producto: item.id || item._id, 
        cantidad: item.cantidad,
      }));

      const response = await fetch(`${API_URL}/pedidos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Enviamos el JWT
        },
        body: JSON.stringify({ productos: productosPedido }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo crear el pedido");
      }

      // Si todo salió bien:
      alert("¡Compra realizada con éxito! 🎉");
      vaciarCarrito(); // Limpiamos el carrito global
      navigate("/");   // Volvemos al inicio
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <section className="seccion-productos">
      <Cart
        items={carrito}
        onSumar={agregarAlCarrito}
        onRestar={restarDelCarrito}
        onQuitar={quitarDelCarrito}
        onVaciar={vaciarCarrito}
        onSeguirComprando={() => navigate('/productos')}
        onFinalizarCompra={finalizarCompra} 
      />
    </section>
  );
}