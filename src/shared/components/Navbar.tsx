import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { useState } from 'react';
import toast from 'react-hot-toast';

export const Navbar: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await signOut();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Error logging out');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <Link to="/" className="text-xl font-bold text-blue-600 hover:text-blue-700 transition">
        SkillSync
      </Link>

      <div className="flex gap-4 items-center">
        <Link
          to="/"
          className="text-slate-600 hover:text-blue-600 font-medium transition"
        >
          Find Jobs
        </Link>
        {user ? (
          <>
            <Link
              to="/dashboard"
              className="text-slate-600 hover:text-blue-600 font-medium transition"
            >
              My Jobs
            </Link>
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-50 hover:text-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging out...' : 'Logout'}
            </button>
          </>
        ) : (
          <>
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
            <Link
              to="/login"
              className="text-slate-600 hover:text-blue-600 font-medium transition"
            >
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};
