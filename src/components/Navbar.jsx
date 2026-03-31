import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`font-body text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-200
        ${location.pathname === to
          ? 'bg-forest-600 text-white dark:bg-forest-600 dark:text-forest-200'
          : 'text-forest-800 dark:text-forest-200 hover:bg-forest-200/40 dark:hover:bg-forest-800/40'
        }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-forest-950/80 border-b border-forest-200/30 dark:border-forest-800/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-forest-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
            🍅
          </div>
          <span className="font-display font-semibold text-forest-950 dark:text-forest-200 text-lg tracking-tight">
            Pomo<span className="text-forest-600">Flow</span>
          </span>
        </Link>

        {/* Nav links */}
        {user && (
          <div className="flex items-center gap-1">
            {navLink('/', 'Timer')}
            {navLink('/tasks', 'Tasks')}
            {navLink('/stats', 'Stats')}
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:block font-body text-xs text-forest-600 dark:text-forest-200/60">
                {user.get('username')}
              </span>
              <button
                onClick={handleLogout}
                className="text-xs font-body font-medium px-3 py-1.5 rounded-lg border border-forest-600/40 text-forest-800 dark:text-forest-200 hover:bg-forest-600 hover:text-white dark:hover:bg-forest-600 transition-all duration-200"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-xs font-body font-medium px-3 py-1.5 rounded-lg bg-forest-600 text-white hover:bg-forest-800 transition-all duration-200"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
