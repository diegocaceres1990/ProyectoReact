import { createContext, useContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto, cantidad) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === producto.id);
      if (existe) {
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      }
      return [...prev, { ...producto, cantidad }];
    });
  };

  const actualizarCantidad = (id, cantidad) => {
    if (cantidad <= 0) {
      setCarrito(prev => prev.filter(item => item.id !== id));
    } else {
      setCarrito(prev =>
        prev.map(item => (item.id === id ? { ...item, cantidad } : item))
      );
    }
  };

  const limpiarCarrito = () => setCarrito([]);

  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{ carrito, agregarAlCarrito, actualizarCantidad, limpiarCarrito, total }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCarrito = () => useContext(CartContext);
