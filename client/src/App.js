import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useContext } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider, CartContext } from "./context/CartContext";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import CrearProducto from "./pages/CrearProducto";
import EditarProducto from "./pages/EditarProducto";
import Perfil from "./pages/Perfil";
import MisPedidos from "./pages/MisPedidos";
import "./App.css";
import Login from "./pages/Login";
import Registro from "./pages/Registro";


function AppContent() {
  const navigate = useNavigate();

  //  El carrito ahora viene del contexto global
  const {
    carrito,
    cantidadTotal,
    agregarAlCarrito,
    restarDelCarrito,
    quitarDelCarrito,
    vaciarCarrito,
    actualizarEnCarrito,
  } = useContext(CartContext);

  return (
    <div className="App" id="inicio">
      <Navbar contadorCarrito={cantidadTotal} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/productos"
            element={
              <ProductsPage
                onVerDetalle={(producto) => navigate(`/productos/${producto.id}`)}
                onAgregarAlCarrito={agregarAlCarrito}
              />
            }
          />

          <Route
            path="/productos/:id"
            element={
              <ProductDetailPage
                onAgregarAlCarrito={agregarAlCarrito}
                onEliminado={quitarDelCarrito}
              />
            }
          />

          <Route
            path="/carrito"
            element={
              <CartPage
                items={carrito}
                onSumar={agregarAlCarrito}
                onRestar={restarDelCarrito}
                onQuitar={quitarDelCarrito}
                onVaciar={vaciarCarrito}
              />
            }
          />

          <Route path="/contacto" element={<ContactPage />} />

          <Route path="/admin/crear-producto" element={<CrearProducto />} />
          <Route
            path="/admin/editar-producto/:id"
            element={<EditarProducto onGuardado={actualizarEnCarrito} />}
          />

          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mis-pedidos"
            element={
              <ProtectedRoute>
                <MisPedidos />
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ScrollToTop />
      </main>

      <Footer />
    </div>
  );
}

//  Router, Auth y Cart
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}