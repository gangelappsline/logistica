import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Guards private routes. `role` restricts access to a single role.
 * Redirects to /login when unauthenticated, or to the user's own
 * dashboard when the role doesn't match.
 */
export default function ProtectedRoute({ children, role }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/cliente'} replace />;
  }
  return children;
}
