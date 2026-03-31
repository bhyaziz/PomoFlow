import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await register(form.username, form.email, form.password);
      } else {
        await login(form.username, form.password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full px-4 py-3 rounded-xl border font-body text-sm bg-white/60 dark:bg-forest-950/60 border-forest-200/50 dark:border-forest-800/50 text-forest-950 dark:text-forest-200 focus:outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20 transition-all placeholder:text-forest-600/40";

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-200/30 via-white to-forest-200/10 dark:from-forest-950 dark:via-forest-950 dark:to-forest-800/20 flex items-center justify-center p-4">
      {/* Theme toggle top right */}
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-forest-600/10 dark:bg-forest-600/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-forest-200/30 dark:bg-forest-800/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-forest-600 shadow-lg shadow-forest-600/30 mb-4">
            <span className="text-3xl">🍅</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-forest-950 dark:text-forest-200">
            Pomo<span className="text-forest-600">Flow</span>
          </h1>
          <p className="font-body text-sm text-forest-600/70 dark:text-forest-200/50 mt-1">
            Focus deeper, achieve more.
          </p>
        </div>

        <div className="bg-white/80 dark:bg-[#0e1e1c]/80 backdrop-blur-lg rounded-2xl border border-forest-200/30 dark:border-forest-800/40 shadow-xl p-7">
          {/* Tabs */}
          <div className="flex rounded-xl bg-forest-200/20 dark:bg-forest-800/30 p-1 mb-6">
            {['Sign In', 'Sign Up'].map((tab, i) => (
              <button
                key={tab}
                onClick={() => { setIsRegister(i === 1); setError(''); }}
                className={`flex-1 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200
                  ${(i === 1) === isRegister
                    ? 'bg-white dark:bg-forest-950 text-forest-950 dark:text-forest-200 shadow-sm'
                    : 'text-forest-600/70 dark:text-forest-200/50 hover:text-forest-800 dark:hover:text-forest-200'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Username</label>
              <input
                type="text"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                className={inputCls}
                placeholder="your_username"
                required
              />
            </div>
            {isRegister && (
              <div>
                <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className={inputCls}
                  placeholder="you@example.com"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className={inputCls}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 px-3 py-2">
                <p className="text-xs font-body text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-body font-semibold text-sm bg-forest-600 text-white hover:bg-forest-800 disabled:opacity-50 shadow-md shadow-forest-600/30 transition-all duration-200 active:scale-95"
            >
              {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
