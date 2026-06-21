import { useState } from 'react';
import { useCarrito } from '../context/CartContext';

const ProductCard = ({ producto }) => {
  const [cantidad, setCantidad] = useState(1);
  const { agregarAlCarrito } = useCarrito();

  const precio = Number(producto.precio) || 0;

  const handleAgregar = () => {
    if (cantidad < 1) return;
    agregarAlCarrito({ ...producto, precio }, cantidad);
    alert(`"${producto.nombre}" agregado al carrito (x${cantidad})`);
    setCantidad(1);
  };

  return (
    <div style={estilos.card}>
      <img src={producto.imagen} alt={producto.nombre} style={estilos.imagen} />
      <h3 style={estilos.nombre}>{producto.nombre}</h3>
      <p style={estilos.precio}>Q{precio.toFixed(2)}</p>
      <div style={estilos.cantidadFila}>
        <label style={estilos.label}>Cantidad:</label>
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
          style={estilos.input}
        />
      </div>
      <button onClick={handleAgregar} style={estilos.boton}>
        Agregar al carrito
      </button>
    </div>
  );
};

const estilos = {
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s',
  },
  imagen: {
    width: '100%',
    height: '180px',
    objectFit: 'contain',
    borderRadius: '6px',
  },
  nombre: {
    margin: 0,
    textAlign: 'center',
    fontSize: '1rem',
    color: '#333',
  },
  precio: {
    margin: 0,
    color: '#27ae60',
    fontWeight: 'bold',
    fontSize: '1.25rem',
  },
  cantidadFila: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    width: '100%',
    justifyContent: 'center',
  },
  label: {
    fontSize: '0.9rem',
    color: '#555',
  },
  input: {
    width: '65px',
    padding: '0.35rem 0.5rem',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '0.9rem',
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.6rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    width: '100%',
    fontSize: '0.95rem',
  },
};

export default ProductCard;
