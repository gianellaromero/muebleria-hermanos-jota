// Llamadas a la API de pedidos. Son rutas privadas: siempre se manda
// el JWT del usuario en el encabezado Authorization.
import { API_URL, pedir } from './api';

const PEDIDOS_URL = `${API_URL}/api/pedidos`;

function autorizacion(token) {
  return { Authorization: `Bearer ${token}` };
}

// El backend solo necesita el id y la cantidad: el nombre, el precio
// y el total los toma de la base de datos.
export function crearPedido(items, token) {
  return pedir(PEDIDOS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...autorizacion(token) },
    body: JSON.stringify({
      productos: items.map((item) => ({ producto: item.id, cantidad: item.cantidad })),
    }),
  });
}

export function obtenerMisPedidos(token) {
  return pedir(`${PEDIDOS_URL}/mis-pedidos`, { headers: autorizacion(token) });
}
