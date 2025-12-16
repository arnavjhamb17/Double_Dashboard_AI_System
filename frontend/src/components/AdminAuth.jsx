import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, X, ArrowLeft } from 'lucide-react';

function AdminAuth() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // TODO: Replace with secure authentication system (JWT tokens, OAuth, etc.)
  // This is a simple MVP implementation - NOT suitable for production
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('adminAuthenticated', 'true');
      navigate('/admin');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4">
      <div className="bg-bg-secondary border border-border-default rounded-large p-8 shadow-large max-w-md w-full animate-slideUp">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-bg-tertiary rounded-full flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-accent-primary" />
          </div>
          <h1 className="text-[1.5rem] font-semibold mb-2 text-center">Admin Login</h1>
          <p className="text-small text-text-secondary text-center">
            Enter password to access admin dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="password"
              className="block text-small font-semibold text-text-secondary mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-bg-tertiary border border-border-default rounded-small focus:outline-none focus:border-2 focus:border-accent-primary focus:shadow-glow text-text-primary placeholder-text-tertiary transition-all duration-200"
              placeholder="Enter admin password"
              autoFocus
            />
          </div>

          {error && (
            <div className="p-3 bg-accent-error/10 border border-accent-error rounded-medium text-accent-error text-small animate-slideUp">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-accent-primary hover:bg-accent-primary/90 text-white rounded-small font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-text-secondary hover:text-text-primary text-small transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to User Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminAuth;
