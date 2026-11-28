import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  // 1) Inicializar el carrito desde localStorage (si existe) o vacío
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  // 2) Cada vez que cambia el carrito, guardarlo en localStorage
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // 3) Agregar producto: si ya existe, suma cantidad; si no, lo agrega
  function agregarAlCarrito(producto) {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id);
      
      if (existe) {
        // No permitir superar el stock disponible
        if (existe.cantidad >= producto.stock) return actual;
        return actual.map((item) =>
          item.id === producto.id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
      }
      
      // Si no hay stock, no agregar
      if (producto.stock < 1) return actual;
      
      return [...actual, { ...producto, cantidad: 1 }];
    });
  }

  // 4) Restar una unidad (si llega a 0, lo elimina)
  function restarDelCarrito(id) {
    setCarrito((actual) =>
      actual
        .map((item) => 
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  // 5) Eliminar producto completamente
  function quitarDelCarrito(id) {
    setCarrito((actual) => actual.filter((item) => item.id !== id));
  }

  // 6) Vaciar todo el carrito
  function vaciarCarrito() {
    setCarrito([]);
  }

  // 7) Actualizar datos de un producto (por si se editó desde admin)
  function actualizarEnCarrito(producto) {
    setCarrito((actual) =>
      actual.map((item) => 
        item.id === producto.id 
          ? { ...producto, cantidad: item.cantidad } 
          : item
      )
    );
  }

  // 8) Calcular cantidad total de unidades (para el Navbar)
  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad, 
    0
  );

  // 9) Exponer todo al contexto
  return (
    <CartContext.Provider 
      value={{ 
        carrito, 
        cantidadTotal, 
        agregarAlCarrito, 
        restarDelCarrito, 
        quitarDelCarrito, 
        vaciarCarrito, 
        actualizarEnCarrito 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}