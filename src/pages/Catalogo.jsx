import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import productosIniciales from '../utils/productosIniciales';

const Catalogo = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [seedLoading, setSeedLoading] = useState(false);

  const obtenerProductos = async () => {
    try {
      const productosRef = collection(db, 'productos');
      const snapshot = await getDocs(productosRef);
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProductos(lista);
    } catch (err) {
      setError('Error al cargar los productos. Verifique la configuración de Firebase.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);


  const seedearProductos = async () => {
    setSeedLoading(true);
    try {
      const productosRef = collection(db, 'productos');
      for (const producto of productosIniciales) {
        await addDoc(productosRef, producto);
      }
      await obtenerProductos();
    } catch (err) {
      setError('Error al agregar productos de ejemplo.');
      console.error(err);
    } finally {
      setSeedLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div style={estilos.container}>
        <h1 style={estilos.titulo}>Catálogo de Productos</h1>

        {loading && <p style={estilos.mensaje}>Cargando productos...</p>}
        {error && <p style={estilos.error}>{error}</p>}

        {!loading && !error && productos.length === 0 && (
          <div style={estilos.sinProductos}>
            <p>No hay productos en la tienda aún.</p>
            <button
              onClick={seedearProductos}
              disabled={seedLoading}
              style={estilos.botonSeed}
            >
              {seedLoading ? 'Agregando...' : 'Agregar productos de ejemplo'}
            </button>
          </div>
        )}

        <div style={estilos.grid}>
          {productos.map(producto => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </div>
  );
};

const estilos = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  titulo: {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#1a1a2e',
    fontSize: '1.8rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  mensaje: {
    textAlign: 'center',
    color: '#666',
    fontSize: '1.1rem',
  },
  error: {
    textAlign: 'center',
    color: '#e74c3c',
    fontSize: '1rem',
  },
  sinProductos: {
    textAlign: 'center',
    color: '#666',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3rem 0',
  },
  botonSeed: {
    backgroundColor: '#8e44ad',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default Catalogo;
