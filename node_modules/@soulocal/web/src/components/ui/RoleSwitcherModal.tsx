import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, Store, Bike, ShoppingBag, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const RoleSwitcherModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { demoLogin } = useAuth();

  if (!isOpen) return null;

  const handleSelectRole = async (role: 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN') => {
    try {
      await demoLogin(role);
      onClose();
    } catch (err: any) {
      alert(err.message || 'Demo login failed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-lg glass-panel rounded-2xl p-6 relative border border-red-800/40 shadow-glow-red-lg">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg bg-white/5 hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <span className="px-3 py-1 bg-red-950 border border-red-800/60 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest">
            Quick Persona Switcher
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-2">Test SOULocal Portals</h2>
          <p className="text-sm text-gray-400 mt-1">Switch instantly between seeded demo role profiles</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Customer */}
          <button
            onClick={() => handleSelectRole('CUSTOMER')}
            className="flex flex-col items-center justify-center p-5 rounded-xl glass-card hover:bg-red-950/40 hover:border-red-600 transition-all group text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform mb-3">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white group-hover:text-red-400">Customer</h3>
            <p className="text-xs text-gray-400 mt-1">Deepak V (Anna Nagar)</p>
          </button>

          {/* Vendor */}
          <button
            onClick={() => handleSelectRole('VENDOR')}
            className="flex flex-col items-center justify-center p-5 rounded-xl glass-card hover:bg-red-950/40 hover:border-red-600 transition-all group text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform mb-3">
              <Store className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white group-hover:text-amber-400">Vendor</h3>
            <p className="text-xs text-gray-400 mt-1">Local Fresh Mart</p>
          </button>

          {/* Driver */}
          <button
            onClick={() => handleSelectRole('DRIVER')}
            className="flex flex-col items-center justify-center p-5 rounded-xl glass-card hover:bg-red-950/40 hover:border-red-600 transition-all group text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform mb-3">
              <Bike className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white group-hover:text-emerald-400">Driver</h3>
            <p className="text-xs text-gray-400 mt-1">Karthik (TVS iQube EV)</p>
          </button>

          {/* Admin */}
          <button
            onClick={() => handleSelectRole('ADMIN')}
            className="flex flex-col items-center justify-center p-5 rounded-xl glass-card hover:bg-red-950/40 hover:border-red-600 transition-all group text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white group-hover:text-purple-400">Admin</h3>
            <p className="text-xs text-gray-400 mt-1">Platform Control Room</p>
          </button>
        </div>
      </div>
    </div>
  );
};
