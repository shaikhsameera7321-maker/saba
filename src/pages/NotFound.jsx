import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function NotFound({ message = 'The page you’re looking for doesn’t exist.' }) {
  const { user } = useAuth();
  const home = user ? `/${user.role.toLowerCase()}` : '/login';
  return <div className="not-found"><span>404</span><h1>Page not found</h1><p>{message}</p><Link className="button button-primary" to={home}>Go to workspace</Link></div>;
}
