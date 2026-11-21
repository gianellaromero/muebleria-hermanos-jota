// Base común para todas las llamadas a la API.
// La URL sale de client/.env (REACT_APP_API_URL), así en el deploy
// solo hay que cambiar esa variable y no tocar ningún componente.
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Hace el pedido y devuelve el JSON, o lanza un Error con un mensaje
// pensado para mostrarle al usuario (y el código HTTP en error.status).
export async function pedir(url, opciones) {
  let respuesta;
  try {
    respuesta = await fetch(url, opciones);
  } catch {
    // fetch solo falla así cuando no hay conexión con el servidor
    throw new Error('No pudimos conectarnos con el servidor. Verificá que la API esté encendida.');
  }

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    // La API responde los errores como { error: "mensaje" }, y las rutas
    // de autenticación y pedidos como { mensaje: "..." }
    const error = new Error(
      datos?.error || datos?.mensaje || `Error ${respuesta.status} al comunicarse con la API.`
    );
    error.status = respuesta.status;
    throw error;
  }

  return datos;
}
