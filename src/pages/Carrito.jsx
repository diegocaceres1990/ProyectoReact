import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useCarrito } from '../context/CartContext';
import Navbar from '../components/Navbar';

const Carrito = () => {
  const { carrito, actualizarCantidad, limpiarCarrito, total } = useCarrito();

  const ingresarOrden = async () => {
    if (carrito.length === 0) {
      alert('El carrito está vacío.');
      return;
    }

    const confirmado = window.confirm(
      `¿Desea confirmar su orden por un total de Q${total.toFixed(2)}?`
    );
    if (!confirmado) return;

    try {
      const usuarioId = localStorage.getItem('usuarioId');
      await addDoc(collection(db, 'ordenes'), {
        productos: JSON.stringify(carrito),
        usuarioId,
        fecha: new Date().toISOString(),
      });

      limpiarCarrito();
      alert('¡Orden ingresada exitosamente!');
    } catch (err) {
      alert('Error al ingresar la orden. Intente de nuevo.');
      console.error(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div style={estilos.container}>
        <h1 style={estilos.titulo}>Mi Carrito</h1>

        {carrito.length === 0 ? (
          <p style={estilos.vacio}>El carrito está vacío.</p>
        ) : (
          <>
            <div style={estilos.lista}>
              {carrito.map(item => (
                <div key={item.id} style={estilos.item}>
                  <img src={item.imagen} alt={item.nombre} style={estilos.imagen} />

                  <div style={estilos.info}>
                    <h3 style={estilos.nombre}>{item.nombre}</h3>
                    <p style={estilos.precioUnitario}>Q{item.precio.toFixed(2)} c/u</p>
                  </div>

                  <div style={estilos.cantidadFila}>
                    <label style={estilos.label}>Cantidad:</label>
                    <input
                      type="number"
                      min="0"
                      value={item.cantidad}
                      onChange={(e) => actualizarCantidad(item.id, Number(e.target.value))}
                      style={estilos.input}
                    />
                  </div>

                  <p style={estilos.subtotal}>
                    Subtotal: Q{(item.precio * item.cantidad).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div style={estilos.resumen}>
              <h2 style={estilos.total}>Total: Q{total.toFixed(2)}</h2>
              <button onClick={ingresarOrden} style={estilos.botonOrden}>
                Ingresar Orden
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const estilos = {
  container: {
    padding: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
  },
  titulo: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '2rem',
    fontSize: '1.8rem',
  },
  vacio: {
    textAlign: 'center',
    color: '#666',
    fontSize: '1.2rem',
    padding: '3rem 0',
  },
  lista: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    padding: '1rem 1.25rem',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    backgroundColor: 'white',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    flexWrap: 'wrap',
  },
  imagen: {
    width: '80px',
    height: '80px',
    objectFit: 'contain',
    borderRadius: '6px',
    flexShrink: 0,
  },
  info: {
    flex: 1,
    minWidth: '140px',
  },
  nombre: {
    margin: 0,
    fontSize: '1rem',
    color: '#333',
  },
  precioUnitario: {
    margin: '0.25rem 0 0',
    color: '#888',
    fontSize: '0.9rem',
  },
  cantidadFila: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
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
  subtotal: {
    fontWeight: 'bold',
    color: '#27ae60',
    fontSize: '1rem',
    minWidth: '160px',
    textAlign: 'right',
    margin: 0,
  },
  resumen: {
    marginTop: '2rem',
    padding: '1.5rem',
    borderTop: '2px solid #e0e0e0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  total: {
    margin: 0,
    color: '#1a1a2e',
    fontSize: '1.5rem',
  },
  botonOrden: {
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.85rem 2rem',
    borderRadius: '8px',
    fontSize: '1.05rem',
    cursor: 'pointer',
  },
};

export default Carrito;
