import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, User, Mail, Phone, Lock, ArrowRight, Store, Bike, ShoppingBag } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const [searchParams] = useSearchParams();
  const defaultRole = (searchParams.get('role') as any) || 'CUSTOMER';

  const [role, setRole] = useState<'CUSTOMER' | 'VENDOR' | 'DRIVER'>(defaultRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [storeName, setStoreName] = useState('');
  const [address, setAddress] = useState('');
  const [vehicleType, setVehicleType] = useState('Scooter');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register({
        role,
        email,
        password,
        name,
        phone,
        storeName,
        address,
        vehicleType,
        vehicleNumber,
        licenseNumber,
      });

      if (role === 'VENDOR') navigate('/vendor/dashboard');
      else if (role === 'DRIVER') navigate('/driver/dashboard');
      else navigate('/marketplace');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 my-8">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-8 border border-red-900/30 shadow-glow-red relative overflow-hidden">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white mx-auto mb-3 shadow-glow-red">
            <Zap className="w-7 h-7 fill-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Create SOULocal Account</h2>
          <p className="text-xs text-gray-400 mt-1">Select your role and start your hyperlocal journey</p>
        </div>

        {/* Role Selection Tabs */}
        <div className="grid grid-cols-3 gap-2 mb-6 p-1 bg-black/60 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setRole('CUSTOMER')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              role === 'CUSTOMER' ? 'bg-red-600 text-white shadow-glow-red' : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Customer</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('VENDOR')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              role === 'VENDOR' ? 'bg-amber-600 text-white shadow-glow-amber' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Vendor</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('DRIVER')}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              role === 'DRIVER' ? 'bg-emerald-600 text-white shadow-glow-emerald' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bike className="w-3.5 h-3.5" />
            <span>Driver</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/80 border border-red-800/50 rounded-xl text-xs text-red-300 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              placeholder="Deepak V"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="name@mail.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">Phone</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="+919876543210"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {/* Role specific dynamic fields */}
          {role === 'VENDOR' && (
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Store Name</label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full bg-black/60 border border-amber-800/40 focus:border-amber-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                  placeholder="Chennai Super Store"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Store Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-black/60 border border-amber-800/40 focus:border-amber-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                  placeholder="15, Usman Road, T Nagar, Chennai"
                />
              </div>
            </div>
          )}

          {role === 'DRIVER' && (
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Vehicle Type</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="w-full bg-black/60 border border-emerald-800/40 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    <option value="Scooter">Scooter</option>
                    <option value="Electric Bike">Electric Bike</option>
                    <option value="Motorcycle">Motorcycle</option>
                    <option value="Delivery Van">Delivery Van</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Vehicle Number</label>
                  <input
                    type="text"
                    required
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    className="w-full bg-black/60 border border-emerald-800/40 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                    placeholder="TN-07-BW-1234"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red transition-all flex items-center justify-center space-x-2 mt-4"
          >
            <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Already registered?{' '}
          <Link to="/login" className="text-red-400 hover:underline font-bold">
            Sign In Here
          </Link>
        </p>
      </div>
    </div>
  );
};
