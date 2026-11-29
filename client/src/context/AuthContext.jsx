import { createContext, useContext, useState, useEffect } from 'react';

// Contexto de autenticacion. Lo que expone useAuth() ya es la forma acordada
// (lo usan ProtectedRoute, Perfil y MisPedidos), asi que se puede completar
// por dentro sin cambiar nada de esas paginas:
//   usuario          -> { id, nombre, email } o null si no hay sesion
//   token            -> JWT que devuelve el backend, o null
//   estaAutenticado  -> true si hay usuario y token
//   cargando         -> true mientras se recupera la sesion guardada
//   login / logout   -> iniciar y cerrar sesion
export const AuthContext = createContext(null);

// URL del backend: sale de client/.env (REACT_APP_API_URL), igual que en services/productos.js,
// así en el deploy apunta a Render y en local a localhost
const API_URL = `${process.env.REACT_APP_API_URL || "http://localhost:3001"}/api`;

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true); //  Ahora empieza en true

  
  useEffect(() => {
    const tokenGuardado = localStorage.getItem("token");
    const usuarioGuardado = localStorage.getItem("usuario");

    if (tokenGuardado && usuarioGuardado) {
      try {
        setToken(tokenGuardado);
        setUsuario(JSON.parse(usuarioGuardado));
      } catch {
        // Si el JSON esta roto, limpiamos todo
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
      }
    }
    setCargando(false);
  }, []);

  
  async function login(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.mensaje || "Credenciales incorrectas");
    }

    // Guardamos en el estado Y en localStorage (persiste al recargar)
    setToken(data.token);
    setUsuario(data.usuario);
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data.usuario));

    return data;
  }

  // funcion de registro 
  async function registro(nombre, email, password) {
    const response = await fetch(`${API_URL}/auth/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.mensaje || "No se pudo registrar");
    }

    return data;
  }

  function logout() {
    setUsuario(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  }

  const valor = {
    usuario,
    token,
    estaAutenticado: Boolean(usuario && token),
    cargando,
    login,
    registro, // Agregada al value para que las paginas la usen
    logout,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error('useAuth tiene que usarse dentro de <AuthProvider>');
  }

  return contexto;
}