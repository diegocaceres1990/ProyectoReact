import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const usuarioId = localStorage.getItem('usuarioId');

  if (!usuarioId) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
