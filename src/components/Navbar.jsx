import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/CartContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { carrito } = useCarrito();
  const cantidadEnCarrito = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioId');
    navigate('/');
  };

  return (
    <nav style={estilos.nav}>
      <h1 style={estilos.titulo}>🛒 Tienda Online</h1>
      <div style={estilos.links}>
        <Link to="/catalogo" style={estilos.link}>Catálogo</Link>
        <Link to="/carrito" style={estilos.link}>
          Carrito {cantidadEnCarrito > 0 && (
            <span style={estilos.badge}>{cantidadEnCarrito}</span>
          )}
        </Link>
        <Link to="/ordenes" style={estilos.link}>Mis Órdenes</Link>
        <button onClick={cerrarSesion} style={estilos.botonSalir}>Salir</button>
      </div>
    </nav>
  );
};

const estilos = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#1a1a2e',
    color: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  titulo: {
    margin: 0,
    fontSize: '1.4rem',
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    position: 'relative',
  },
  badge: {
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 7px',
    fontSize: '0.75rem',
    marginLeft: '4px',
  },
  botonSalir: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};

export default Navbar;
