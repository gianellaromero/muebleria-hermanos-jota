// Todas las llamadas a la API de productos pasan por este archivo.
import { API_URL, pedir } from './api';

const PRODUCTOS_URL = `${API_URL}/api/productos`;

export function obtenerProductos() {
  return pedir(PRODUCTOS_URL);
}

export function obtenerProducto(id) {
  return pedir(`${PRODUCTOS_URL}/${id}`);
}

export function crearProducto(producto) {
  return pedir(PRODUCTOS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  });
}

export function eliminarProducto(id) {
  return pedir(`${PRODUCTOS_URL}/${id}`, { method: 'DELETE' });
}

export function actualizarProducto(id, producto) {
  return pedir(`${PRODUCTOS_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  });
}
