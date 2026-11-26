import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Dumbbell, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(redirect === 'membership' ? '/membership' : '/');
      }
    }
  };

  // Helper to fill demo credentials for quick evaluation
  const fillCredentials = (type) => {
    if (type === 'admin') {
      setEmail('admin@irondistrict.com');
      setPassword('admin123');
    } else {
      setEmail('athlete@irondistrict.com');
      setPassword('athlete123');
    }
  };

  return (
    <div className="bg-dark-bg text-iron-white min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-dark-card border border-dark-border rounded-sm p-8 shadow-2xl space-y-6">
        
        {/* Logo and Heading */}
        <div className="text-center">
          <div className="w-12 h-12 bg-accent flex items-center justify-center rounded-sm mx-auto mb-3 text-dark-bg font-black">
            <Dumbbell className="w-6 h-6 text-dark-bg stroke-[2.5]" />
          </div>
          <h2 className="text-3xl font-heading font-bold uppercase tracking-tight text-iron-white">
            WELCOME TO <span className="text-accent">IRON DISTRICT</span>
          </h2>
          <p className="text-xs text-iron-muted mt-1 uppercase font-heading tracking-wider">
            Sign in to access your athlete portal & order history
          </p>
        </div>

        {/* Demo Fast Login Buttons */}
        <div className="bg-dark-secondary border border-dark-border p-3 rounded-sm space-y-2">
          <p className="text-[10px] text-iron-dim uppercase font-heading font-bold tracking-wider text-center">
            Demo Quick-Fill Credentials
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillCredentials('admin')}
              className="py-1.5 px-2 bg-dark-card border border-dark-border hover:border-accent hover:bg-accent/15 hover:text-accent text-[11px] font-heading uppercase text-iron-white rounded transition-colors"
            >
              👑 Fill Admin Login
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('athlete')}
              className="py-1.5 px-2 bg-dark-card border border-dark-border hover:border-accent hover:bg-accent/15 hover:text-accent text-[11px] font-heading uppercase text-iron-white rounded transition-colors"
            >
              🏋️ Fill Athlete Login
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="athlete@irondistrict.com"
                className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
              />
              <Mail className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-heading uppercase text-iron-muted">
                Password
              </label>
              <Link to="/forgot-password" className="text-[11px] text-accent hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
              />
              <Lock className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-heading font-bold uppercase tracking-wider text-sm rounded-sm transition-all flex items-center justify-center space-x-2"
          >
            <span>{isSubmitting ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2 border-t border-dark-border text-xs text-iron-muted">
          <span>Not an athlete yet? </span>
          <Link to="/register" className="text-accent font-semibold hover:underline">
            Create an Account
          </Link>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;

