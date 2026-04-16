import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Layout = () => {
  const { token, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 p-4 text-white shadow">
        <div className="container mx-auto flex justify-between">
          <Link to="/" className="text-xl font-bold">Task Manager</Link>
          {token ? (
            <div>
              <Link to="/dashboard" className="mr-4 hover:underline">Dashboard</Link>
              <button onClick={logout} className="hover:underline">Logout</button>
            </div>
          ) : (
            <div>
              <Link to="/login" className="mr-4 hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </div>
          )}
        </div>
      </nav>
      <main className="container mx-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

