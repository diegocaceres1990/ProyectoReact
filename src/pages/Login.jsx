import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Si ya hay sesión guardada, ir directo al catálogo
  useEffect(() => {
    const usuarioId = localStorage.getItem('usuarioId');
    if (usuarioId) {
      navigate('/catalogo');
    }
  }, [navigate]);

  const handleIngresar = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Por favor ingrese un correo electrónico.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const usuariosRef = collection(db, 'usuarios');
      const q = query(usuariosRef, where('email', '==', email.trim()));
      const snapshot = await getDocs(q);

      let usuarioId;

      if (!snapshot.empty) {
        // Usuario ya existe → obtener su id
        usuarioId = snapshot.docs[0].id;
      } else {
        // Usuario no existe → crearlo
        const docRef = await addDoc(usuariosRef, { email: email.trim() });
        usuarioId = docRef.id;
      }

      localStorage.setItem('usuarioId', usuarioId);
      navigate('/catalogo');
    } catch (err) {
      setError('Error al ingresar. Verifique su conexión e intente de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={estilos.pagina}>
      <div style={estilos.card}>
        <h1 style={estilos.titulo}>🛒 Tienda Online</h1>
        <h2 style={estilos.subtitulo}>Iniciar Sesión</h2>

        <form onSubmit={handleIngresar} style={estilos.form}>
          <div style={estilos.grupo}>
            <label style={estilos.label}>Correo Electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="usuario@ejemplo.com"
              style={estilos.input}
              disabled={loading}
            />
          </div>

          {error && <p style={estilos.error}>{error}</p>}

          <button type="submit" disabled={loading} style={estilos.boton}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
};

const estilos = {
  pagina: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
  },
  card: {
    backgroundColor: 'white',
    padding: '2.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
    width: '100%',
    maxWidth: '420px',
  },
  titulo: {
    textAlign: 'center',
    color: '#1a1a2e',
    margin: '0 0 0.25rem',
    fontSize: '1.8rem',
  },
  subtitulo: {
    textAlign: 'center',
    color: '#666',
    margin: '0 0 2rem',
    fontWeight: 'normal',
    fontSize: '1.1rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  grupo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: 'bold',
    color: '#444',
    fontSize: '0.95rem',
  },
  input: {
    padding: '0.8rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '1rem',
  },
  error: {
    color: '#e74c3c',
    margin: 0,
    fontSize: '0.875rem',
  },
  boton: {
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    padding: '0.85rem',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
};

export default Login;
