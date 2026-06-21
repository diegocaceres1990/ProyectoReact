import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';
import Navbar from '../components/Navbar';

const Ordenes = () => {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const obtenerOrdenes = async () => {
      try {
        const usuarioId = localStorage.getItem('usuarioId');
        const ordenesRef = collection(db, 'ordenes');
        const q = query(ordenesRef, where('usuarioId', '==', usuarioId));
        const snapshot = await getDocs(q);

        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          productos: JSON.parse(doc.data().productos),
        }));

        setOrdenes(lista);
      } catch (err) {
        setError('Error al cargar las órdenes.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    obtenerOrdenes();
  }, []);

  const calcularTotalOrden = (productos) =>
    productos.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <div>
      <Navbar />
      <div style={estilos.container}>
        <h1 style={estilos.titulo}>Mis Órdenes</h1>

        {loading && <p style={estilos.mensaje}>Cargando órdenes...</p>}
        {error && <p style={estilos.error}>{error}</p>}

        {!loading && !error && ordenes.length === 0 && (
          <p style={estilos.mensaje}>No tiene órdenes registradas aún.</p>
        )}

        <div style={estilos.lista}>
          {ordenes.map((orden, index) => (
            <div key={orden.id} style={estilos.ordenCard}>
              <h2 style={estilos.ordenTitulo}>Orden #{index + 1}</h2>

              <div style={estilos.productosGrid}>
                {orden.productos.map((item, i) => (
                  <div key={i} style={estilos.productoCard}>
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      style={estilos.imagen}
                    />
                    <h4 style={estilos.nombre}>{item.nombre}</h4>
                    <p style={estilos.precio}>Q{item.precio.toFixed(2)}</p>
                    <p style={estilos.cantidad}>Cantidad: {item.cantidad}</p>
                  </div>
                ))}
              </div>

              <p style={estilos.totalOrden}>
                Total de la orden: Q{calcularTotalOrden(orden.productos).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const estilos = {
  container: {
    padding: '2rem',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  titulo: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '2rem',
    fontSize: '1.8rem',
  },
  mensaje: {
    textAlign: 'center',
    color: '#666',
    fontSize: '1.1rem',
    padding: '2rem 0',
  },
  error: {
    textAlign: 'center',
    color: '#e74c3c',
    fontSize: '1rem',
  },
  lista: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  ordenCard: {
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '1.5rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  ordenTitulo: {
    color: '#1a1a2e',
    marginBottom: '1rem',
    paddingBottom: '0.75rem',
    borderBottom: '1px solid #eee',
    fontSize: '1.2rem',
  },
  productosGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '1rem',
    marginBottom: '1.25rem',
  },
  productoCard: {
    textAlign: 'center',
    padding: '0.75rem',
    border: '1px solid #f0f0f0',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
  },
  imagen: {
    width: '80px',
    height: '80px',
    objectFit: 'contain',
  },
  nombre: {
    margin: '0.5rem 0 0.25rem',
    fontSize: '0.875rem',
    color: '#333',
  },
  precio: {
    margin: 0,
    color: '#27ae60',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  cantidad: {
    margin: '0.25rem 0 0',
    color: '#888',
    fontSize: '0.8rem',
  },
  totalOrden: {
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: '1.15rem',
    color: '#1a1a2e',
    margin: 0,
    borderTop: '1px solid #eee',
    paddingTop: '0.75rem',
  },
};

export default Ordenes;
