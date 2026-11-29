import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CartPage from './CartPage';

const ITEMS = [
  { id: 'p1', nombre: 'Mesa Roble', precio: 1000, cantidad: 2, imagenUrl: '/img/mesa.png' },
  { id: 'p2', nombre: 'Silla Nórdica', precio: 500, cantidad: 1, imagenUrl: '/img/silla.png' },
];

const SESION = {
  usuario: { id: 'u1', nombre: 'Ana', email: 'ana@mail.com' },
  token: 'token-falso',
  estaAutenticado: true,
  cargando: false,
};

const SIN_SESION = { usuario: null, token: null, estaAutenticado: false, cargando: false };

function respuestaFalsa(status, cuerpo) {
  return Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(cuerpo) });
}

// Muestra a qué ruta se llegó y con qué state, para comprobar las redirecciones
function Destino({ nombre }) {
  const location = useLocation();
  return <p>{nombre} {JSON.stringify(location.state)}</p>;
}

function renderCarrito(sesion, onVaciar = jest.fn()) {
  const logout = jest.fn();
  render(
    <AuthContext.Provider value={{ ...sesion, logout }}>
      <MemoryRouter initialEntries={['/carrito']}>
        <Routes>
          <Route
            path="/carrito"
            element={
              <CartPage items={ITEMS} onSumar={jest.fn()} onRestar={jest.fn()} onQuitar={jest.fn()} onVaciar={onVaciar} />
            }
          />
          <Route path="/login" element={<Destino nombre="Login" />} />
          <Route path="/mis-pedidos" element={<Destino nombre="Mis pedidos" />} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
  return { onVaciar, logout };
}

beforeEach(() => {
  global.fetch = jest.fn();
});

test('sin sesión, Finalizar compra manda al login y no crea el pedido', () => {
  renderCarrito(SIN_SESION);

  expect(screen.getByText(/vas a tener que iniciar sesión/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Finalizar compra' }));

  expect(screen.getByText('Login {"desde":"/carrito"}')).toBeInTheDocument();
  expect(global.fetch).not.toHaveBeenCalled();
});

test('con sesión envía el pedido con el JWT y vacía el carrito', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(201, { _id: 'pedido123' }));
  const { onVaciar } = renderCarrito(SESION);

  fireEvent.click(screen.getByRole('button', { name: 'Finalizar compra' }));

  expect(await screen.findByText('Mis pedidos {"pedidoCreado":"pedido123"}')).toBeInTheDocument();
  const [url, opciones] = global.fetch.mock.calls[0];
  expect(url).toBe('http://localhost:3001/api/pedidos');
  expect(opciones.method).toBe('POST');
  expect(opciones.headers.Authorization).toBe('Bearer token-falso');
  expect(JSON.parse(opciones.body)).toEqual({
    productos: [
      { producto: 'p1', cantidad: 2 },
      { producto: 'p2', cantidad: 1 },
    ],
  });
  expect(onVaciar).toHaveBeenCalled();
});

test('si el pedido falla muestra el error y no vacía el carrito', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(404, { mensaje: 'Uno o más productos no existen' }));
  const { onVaciar } = renderCarrito(SESION);

  fireEvent.click(screen.getByRole('button', { name: 'Finalizar compra' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Uno o más productos no existen');
  expect(onVaciar).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Finalizar compra' })).toBeEnabled();
});

test('si el token venció cierra la sesión y manda al login sin vaciar el carrito', async () => {
  global.fetch.mockReturnValue(respuestaFalsa(401, { mensaje: 'Token inválido o vencido' }));
  const { onVaciar, logout } = renderCarrito(SESION);

  fireEvent.click(screen.getByRole('button', { name: 'Finalizar compra' }));

  expect(await screen.findByText('Login {"desde":"/carrito"}')).toBeInTheDocument();
  expect(logout).toHaveBeenCalled();
  expect(onVaciar).not.toHaveBeenCalled();
});
