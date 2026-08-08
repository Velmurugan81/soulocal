import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { RoleSwitcherModal } from '../ui/RoleSwitcherModal';
import {
  ShoppingBag,
  User as UserIcon,
  LogOut,
  Zap,
  Store,
  Bike,
  Shield,
  Search,
  Menu,
  X,
  Package,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { itemCount, setIsOpen } = useCart();
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <nav className="sticky top-0 z-40 w-full glass-panel border-b border-red-900/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-burgundy-800 flex items-center justify-center text-white shadow-glow-red group-hover:scale-105 transition-transform">
              <Zap className="w-6 h-6 fill-white text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-wider text-white">
                SOUL<span className="text-red-500">OCAL</span>
              </span>
              <span className="block text-[10px] text-gray-400 -mt-1 font-medium tracking-widest">
                HYPERLOCAL LOGISTICS
              </span>
            </div>
          </Link>

          {/* Nav Links based on Role */}
          <div className="hidden md:flex items-center space-x-6">
            {!user || user.role === 'CUSTOMER' ? (
              <>
                <Link to="/marketplace" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Marketplace
                </Link>
                <Link to="/vendors" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Local Stores
                </Link>
                <Link to="/orders" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  My Orders
                </Link>
              </>
            ) : user.role === 'VENDOR' ? (
              <>
                <Link to="/vendor/dashboard" className="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5">
                  <Store className="w-4 h-4" /> Vendor Hub
                </Link>
                <Link to="/vendor/products" className="text-sm font-medium text-gray-300 hover:text-white">
                  Products
                </Link>
                <Link to="/vendor/orders" className="text-sm font-medium text-gray-300 hover:text-white">
                  Store Orders
                </Link>
              </>
            ) : user.role === 'DRIVER' ? (
              <>
                <Link to="/driver/dashboard" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5">
                  <Bike className="w-4 h-4" /> Driver Hub
                </Link>
                <Link to="/driver/deliveries" className="text-sm font-medium text-gray-300 hover:text-white">
                  Available Jobs
                </Link>
              </>
            ) : user.role === 'ADMIN' ? (
              <>
                <Link to="/admin/dashboard" className="text-sm font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> Admin Control Center
                </Link>
                <Link to="/admin/live-ops" className="text-sm font-medium text-red-400 hover:text-red-300">
                  Live Operations
                </Link>
                <Link to="/admin/vendors" className="text-sm font-medium text-gray-300 hover:text-white">
                  Vendors
                </Link>
                <Link to="/admin/drivers" className="text-sm font-medium text-gray-300 hover:text-white">
                  Drivers
                </Link>
              </>
            ) : null}
          </div>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center space-x-3">
            {/* Quick Demo Switcher Trigger */}
            <button
              onClick={() => setIsRoleModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900/80 border border-red-800/60 text-red-300 text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-red-400" />
              <span>Demo Roles</span>
            </button>

            {/* Cart Trigger (Customer Only) */}
            {(!user || user.role === 'CUSTOMER') && (
              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
              >
                <ShoppingBag className="w-5 h-5 text-gray-200" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-extrabold flex items-center justify-center shadow-glow-red">
                    {itemCount}
                  </span>
                )}
              </button>
            )}

            {/* User Account / Profile */}
            {user ? (
              <div className="flex items-center space-x-2 border-l border-white/10 pl-3">
                <div className="text-right hidden sm:block">
                  <span className="block text-xs font-bold text-white leading-tight">{user.name}</span>
                  <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider">{user.role}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  title="Logout"
                  className="p-2 rounded-xl bg-white/5 hover:bg-red-950/50 text-gray-400 hover:text-red-400 border border-transparent hover:border-red-800/30 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-1.5 rounded-lg text-sm font-bold bg-red-600 hover:bg-red-500 text-white shadow-glow-red transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal isOpen={isRoleModalOpen} onClose={() => setIsRoleModalOpen(false)} />
    </>
  );
};
