import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Catalogo from './pages/Catalogo';
import Carrito from './pages/Carrito';
import Ordenes from './pages/Ordenes';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route path="/catalogo" element={
            <ProtectedRoute>
              <Catalogo />
            </ProtectedRoute>
          } />

          <Route path="/carrito" element={
            <ProtectedRoute>
              <Carrito />
            </ProtectedRoute>
          } />

          <Route path="/ordenes" element={
            <ProtectedRoute>
              <Ordenes />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
