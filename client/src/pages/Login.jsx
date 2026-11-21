import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setEnviando(true);

    try {
      await login(email, password);
     
      const destino = location.state?.desde || '/';
      navigate(destino);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="seccion-auth">
      <h1>Iniciar sesión</h1>
      <p className="etiqueta">Bienvenido de nuevo</p>

      {error && <p className="mensaje-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit} className="formulario-auth">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Iniciar sesión'}
        </button>

        <p>
          ¿No tenés cuenta? <Link to="/registro">Registrate acá</Link>
        </p>
      </form>
    </section>
  );
}