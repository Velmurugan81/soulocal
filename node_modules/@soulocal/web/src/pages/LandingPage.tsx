import React from 'react';
import { Link } from 'react-router-dom';
import { Hero3DScene } from '../components/3d/Hero3DScene';
import {
  Zap,
  ShoppingBag,
  Store,
  Bike,
  ShieldCheck,
  Clock,
  MapPin,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative pt-8 lg:pt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800/50 text-red-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
              <span>Next-Gen Hyperlocal Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Everything Local. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-amber-400">
                Delivered Faster.
              </span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed font-normal">
              Discover local neighborhood stores, shop fresh organic groceries, daily kitchen staples & snacks, and get them delivered to your doorstep in minutes.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/marketplace"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-xl shadow-glow-red flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Explore Local Stores</span>
              </Link>
              <Link
                to="/register?role=VENDOR"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold rounded-xl flex items-center space-x-2 transition-all"
              >
                <Store className="w-5 h-5 text-red-400" />
                <span>Become a Vendor</span>
              </Link>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/10 text-center">
              <div>
                <span className="text-2xl font-black text-white">15 Min</span>
                <span className="block text-xs text-gray-400">Average Delivery</span>
              </div>
              <div>
                <span className="text-2xl font-black text-white">100%</span>
                <span className="block text-xs text-gray-400">Verified Stores</span>
              </div>
              <div>
                <span className="text-2xl font-black text-white">5 Zones</span>
                <span className="block text-xs text-gray-400">Chennai Covered</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Hero3DScene />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How SOULocal Operates</h2>
          <p className="text-gray-400 text-sm">Seamless workflow connecting buyers, sellers, and dispatch drivers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl relative border border-white/5 hover:border-red-600/40 transition-all">
            <span className="absolute -top-3 left-6 w-8 h-8 rounded-full bg-red-600 text-white font-black flex items-center justify-center text-sm shadow-glow-red">
              1
            </span>
            <div className="w-12 h-12 rounded-xl bg-red-950/60 flex items-center justify-center text-red-500 mb-4 mt-2">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">1. Browse & Order</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Customers discover nearby stores, browse live catalog prices, and checkout with zero friction.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl relative border border-white/5 hover:border-red-600/40 transition-all">
            <span className="absolute -top-3 left-6 w-8 h-8 rounded-full bg-red-600 text-white font-black flex items-center justify-center text-sm shadow-glow-red">
              2
            </span>
            <div className="w-12 h-12 rounded-xl bg-amber-950/60 flex items-center justify-center text-amber-500 mb-4 mt-2">
              <Store className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">2. Store Prepares</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Vendor receives order notification, accepts, packs fresh items, and marks ready for pickup.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl relative border border-white/5 hover:border-red-600/40 transition-all">
            <span className="absolute -top-3 left-6 w-8 h-8 rounded-full bg-red-600 text-white font-black flex items-center justify-center text-sm shadow-glow-red">
              3
            </span>
            <div className="w-12 h-12 rounded-xl bg-emerald-950/60 flex items-center justify-center text-emerald-500 mb-4 mt-2">
              <Bike className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">3. Driver Dispatched</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Auto-assignment matches closest online driver in zone to pick up and rush order to location.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl relative border border-white/5 hover:border-red-600/40 transition-all">
            <span className="absolute -top-3 left-6 w-8 h-8 rounded-full bg-red-600 text-white font-black flex items-center justify-center text-sm shadow-glow-red">
              4
            </span>
            <div className="w-12 h-12 rounded-xl bg-blue-950/60 flex items-center justify-center text-blue-500 mb-4 mt-2">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">4. 3D Live Tracking</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Customer tracks driver vehicle on interactive 3D route map until safe doorstep delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Role Portals Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500">Ecosystem Roles</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Built For All 4 Stakeholders</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Customers */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 border border-red-900/30">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Customer Marketplace</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Browse stores in Anna Nagar, T Nagar, Adyar & Velachery. Filter by category, compare prices, and track live deliveries.
            </p>
            <Link to="/marketplace" className="inline-flex items-center space-x-2 text-sm font-bold text-red-400 hover:text-red-300">
              <span>Start Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Vendors */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 border border-amber-900/30">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/20 text-amber-500 flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Vendor Portal</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Manage product listings, inventory stock, live order notifications, and store sales analytics effortlessly.
            </p>
            <Link to="/vendor/dashboard" className="inline-flex items-center space-x-2 text-sm font-bold text-amber-400 hover:text-amber-300">
              <span>Open Vendor Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Drivers */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 border border-emerald-900/30">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-500 flex items-center justify-center">
              <Bike className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Driver Fleet Console</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Toggle Online/Offline status, receive zone job dispatches, and execute step-by-step pickup to delivery workflows.
            </p>
            <Link to="/driver/dashboard" className="inline-flex items-center space-x-2 text-sm font-bold text-emerald-400 hover:text-emerald-300">
              <span>Go To Driver Console</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Admin */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 border border-purple-900/30">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Admin Command Center</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              3D Live Fleet Operations map, vendor approvals, zone configuration, manual driver dispatch override, and revenue metrics.
            </p>
            <Link to="/admin/dashboard" className="inline-flex items-center space-x-2 text-sm font-bold text-purple-400 hover:text-purple-300">
              <span>Open Operations Room</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-10 md:p-16 text-center relative overflow-hidden border border-red-800/40 shadow-glow-red-lg">
          <div className="glow-ambient-red top-0 left-1/2 -translate-x-1/2 w-96 h-96" />
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-white">
              Ready to Experience Hyperlocal Speed?
            </h2>
            <p className="text-gray-300 text-base">
              Join thousands of customers and hundreds of local store partners in Chennai.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Link
                to="/register"
                className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-xl shadow-glow-red transition-all"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
