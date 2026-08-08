import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Lock, Mail, ArrowRight, Shield, Store, Bike, ShoppingBag } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, demoLogin } = useAuth();
  const [email, setEmail] = useState('admin@soulocal.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/marketplace');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoClick = async (role: 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN') => {
    setError('');
    setLoading(true);
    try {
      await demoLogin(role);
      if (role === 'ADMIN') navigate('/admin/dashboard');
      else if (role === 'VENDOR') navigate('/vendor/dashboard');
      else if (role === 'DRIVER') navigate('/driver/dashboard');
      else navigate('/marketplace');
    } catch (err: any) {
      setError(err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 border border-red-900/30 shadow-glow-red relative overflow-hidden">
        <div className="glow-ambient-red -top-20 -right-20 w-64 h-64" />

        <div className="text-center mb-8 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white mx-auto mb-3 shadow-glow-red">
            <Zap className="w-7 h-7 fill-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Sign In to SOULocal</h2>
          <p className="text-xs text-gray-400 mt-1">Access your customer, vendor, driver or admin account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/80 border border-red-800/50 rounded-xl text-xs text-red-300 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                placeholder="name@soulocal.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red transition-all flex items-center justify-center space-x-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Roles Quick Login Grid */}
        <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
          <span className="block text-[11px] font-bold text-center text-gray-400 uppercase tracking-wider mb-3">
            One-Click Demo Account Login
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleDemoClick('CUSTOMER')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-red-950/40 border border-white/5 hover:border-red-600/40 text-gray-300 hover:text-white flex items-center space-x-2 transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-red-500" />
              <span>Customer</span>
            </button>
            <button
              onClick={() => handleDemoClick('VENDOR')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-amber-950/40 border border-white/5 hover:border-amber-600/40 text-gray-300 hover:text-white flex items-center space-x-2 transition-all"
            >
              <Store className="w-4 h-4 text-amber-500" />
              <span>Vendor</span>
            </button>
            <button
              onClick={() => handleDemoClick('DRIVER')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-emerald-950/40 border border-white/5 hover:border-emerald-600/40 text-gray-300 hover:text-white flex items-center space-x-2 transition-all"
            >
              <Bike className="w-4 h-4 text-emerald-500" />
              <span>Driver</span>
            </button>
            <button
              onClick={() => handleDemoClick('ADMIN')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-purple-950/40 border border-white/5 hover:border-purple-600/40 text-gray-300 hover:text-white flex items-center space-x-2 transition-all"
            >
              <Shield className="w-4 h-4 text-purple-400" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6 relative z-10">
          Don't have an account?{' '}
          <Link to="/register" className="text-red-400 hover:underline font-bold">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};
