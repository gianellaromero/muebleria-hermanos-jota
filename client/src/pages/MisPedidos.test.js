import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import MisPedidos from './MisPedidos';

const PEDIDO = {
  _id: '6650f1a2b3c4d5e6f7a8b9c0',
  estado: 'pendiente',
  fecha: '2026-11-20T15:00:00.000Z',
  total: 2500,
  productos: [
    { _id: 'i1', nombre: 'Mesa Roble', precio: 1000, cantidad: 2, subtotal: 2000 },
    { _id: 'i2', nombre: 'Silla Nórdica', precio: 500, cantidad: 1, subtotal: 500 },
  ],
};

function respuestaFalsa(status, cuerpo) {
  return Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(cuerpo) });
}

function renderMisPedidos(state) {
  const logout = jest.fn();
  render(
    <AuthContext.Provider value={{ usuario: { id: 'u1' }, token: 'token-falso', estaAutenticado: true, cargando: false, logout }}>
      <MemoryRouter initialEntries={[{ pathname: '/mis-pedidos', state }]}>
        <MisPedidos />
      </MemoryRouter>
    </AuthContext.Provider>
  );
  return { logout };
}

beforeEach(() => {
  global.fetch = jest.fn();
});

test('pide los pedidos con el JWT y los muestra', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(200, [PEDIDO]));
  renderMisPedidos();

  expect(await screen.findByRole('heading', { name: 'Pedido #A8B9C0' })).toBeInTheDocument();
  expect(screen.getByText('2 × Mesa Roble')).toBeInTheDocument();
  expect(screen.getByText('1 × Silla Nórdica')).toBeInTheDocument();
  expect(screen.getByText('Pendiente')).toBeInTheDocument();

  const [url, opciones] = global.fetch.mock.calls[0];
  expect(url).toBe('http://localhost:3001/api/pedidos/mis-pedidos');
  expect(opciones.headers.Authorization).toBe('Bearer token-falso');
});

test('avisa cuando todavía no hay pedidos', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(200, []));
  renderMisPedidos();

  expect(await screen.findByText('Todavía no tenés pedidos.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ir al catálogo' })).toHaveAttribute('href', '/productos');
});

test('después de comprar muestra el mensaje de confirmación', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(200, [PEDIDO]));
  renderMisPedidos({ pedidoCreado: PEDIDO._id });

  expect(screen.getByRole('status')).toHaveTextContent('Tu pedido se registró correctamente');
  await screen.findByText('2 × Mesa Roble');
});

test('si el token venció cierra la sesión', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(401, { mensaje: 'Token inválido o vencido' }));
  const { logout } = renderMisPedidos();

  await waitFor(() => expect(logout).toHaveBeenCalled());
});
