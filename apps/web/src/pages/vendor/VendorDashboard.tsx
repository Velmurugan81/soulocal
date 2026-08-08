import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Store, ShoppingBag, Package, TrendingUp, Clock, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const VendorDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendorData();
  }, []);

  const fetchVendorData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/vendor/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch vendor dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading vendor control panel...</div>;
  }

  const stats = data?.stats || {};
  const vendor = data?.vendor || {};

  const chartData = [
    { day: 'Mon', sales: 1200 },
    { day: 'Tue', sales: 1800 },
    { day: 'Wed', sales: 1400 },
    { day: 'Thu', sales: 2200 },
    { day: 'Fri', sales: 3100 },
    { day: 'Sat', sales: 4500 },
    { day: 'Sun', sales: stats.todaySales || 3800 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-amber-900/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="glow-ambient-red -top-20 -left-20 w-80 h-80" />
        <div className="space-y-2 relative z-10">
          <span className="px-3 py-1 bg-amber-950/80 border border-amber-800/50 rounded-full text-xs font-bold text-amber-400 uppercase tracking-widest">
            Vendor Command Center
          </span>
          <h1 className="text-3xl font-extrabold text-white">{vendor.storeName}</h1>
          <p className="text-sm text-gray-300">{vendor.address}</p>
        </div>

        <div className="flex items-center space-x-3 relative z-10">
          <Link
            to="/vendor/products"
            className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-glow-amber text-xs flex items-center space-x-2 transition-all"
          >
            <Package className="w-4 h-4" />
            <span>Manage Catalog ({stats.totalProducts})</span>
          </Link>
          <Link
            to="/vendor/orders"
            className="px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red text-xs flex items-center space-x-2 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders ({stats.pendingOrders} Pending)</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Today's Sales</span>
          <span className="text-3xl font-black text-amber-400">₹{stats.todaySales || 0}</span>
          <span className="text-[10px] text-gray-500 block">Total Lifetime: ₹{stats.totalSales || 0}</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Today's Orders</span>
          <span className="text-3xl font-black text-white">{stats.todayOrders || 0}</span>
          <span className="text-[10px] text-amber-400 font-bold block">{stats.pendingOrders || 0} Need Action</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Active Products</span>
          <span className="text-3xl font-black text-emerald-400">{stats.activeProducts || 0}</span>
          <span className="text-[10px] text-gray-500 block">Out of {stats.totalProducts || 0} Total</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Out of Stock</span>
          <span className="text-3xl font-black text-red-500">{stats.outOfStockProducts || 0}</span>
          <span className="text-[10px] text-red-400 font-bold block">Requires Restock</span>
        </div>
      </div>

      {/* Sales Trend Chart */}
      <div className="glass-panel p-6 rounded-3xl space-y-4 border border-white/5">
        <h3 className="text-lg font-bold text-white flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-amber-500" />
          <span>Weekly Revenue Performance</span>
        </h3>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="vendorColorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#0f0f13', borderColor: '#f59e0b' }} />
              <Area type="monotone" dataKey="sales" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#vendorColorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
