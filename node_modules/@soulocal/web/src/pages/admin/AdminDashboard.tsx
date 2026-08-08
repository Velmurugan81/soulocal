import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Shield, Users, Store, Bike, ShoppingBag, TrendingUp, DollarSign, Activity, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch admin dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading admin operations center...</div>;
  }

  const stats = data?.stats || {};
  const recentOrders = data?.recentOrders || [];

  const revenueChartData = [
    { day: 'Mon', revenue: 4200 },
    { day: 'Tue', revenue: 5800 },
    { day: 'Wed', revenue: 6400 },
    { day: 'Thu', revenue: 7200 },
    { day: 'Fri', revenue: 8900 },
    { day: 'Sat', revenue: 11200 },
    { day: 'Sun', revenue: stats.todayRevenue || 9800 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Header Banner */}
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-purple-900/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="glow-ambient-red -top-20 -left-20 w-80 h-80" />
        <div className="space-y-2 relative z-10">
          <span className="px-3 py-1 bg-purple-950/90 border border-purple-800/50 rounded-full text-xs font-extrabold text-purple-300 uppercase tracking-widest">
            Platform Master Operations
          </span>
          <h1 className="text-3xl font-extrabold text-white">SOULocal Control Room</h1>
          <p className="text-sm text-gray-300">Live platform monitoring & multi-vendor delivery operations</p>
        </div>

        <div className="flex items-center space-x-3 relative z-10">
          <Link
            to="/admin/live-ops"
            className="px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red text-xs flex items-center space-x-2 transition-all"
          >
            <Activity className="w-4 h-4" />
            <span>3D Live Fleet Operations Map</span>
          </Link>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Total Platform Revenue</span>
          <span className="text-3xl font-black text-purple-400">₹{stats.totalRevenue || 0}</span>
          <span className="text-[10px] text-gray-500 block">Today: ₹{stats.todayRevenue || 0}</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Today's Orders</span>
          <span className="text-3xl font-black text-white">{stats.todayOrders || 0}</span>
          <span className="text-[10px] text-emerald-400 font-bold block">{stats.completedOrders || 0} Delivered</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Active Fleet Deliveries</span>
          <span className="text-3xl font-black text-red-500">{stats.activeDeliveries || 0}</span>
          <span className="text-[10px] text-gray-400 block">Live In-Transit</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Stakeholders</span>
          <div className="flex items-center space-x-2 text-xs font-bold text-gray-300 pt-1">
            <span className="text-red-400">{stats.totalCustomers || 0} Customers</span> •{' '}
            <span className="text-amber-400">{stats.totalVendors || 0} Vendors</span> •{' '}
            <span className="text-emerald-400">{stats.totalDrivers || 0} Drivers</span>
          </div>
        </div>
      </div>

      {/* Revenue Analytics Chart */}
      <div className="glass-panel p-6 rounded-3xl space-y-4 border border-white/5">
        <h3 className="text-lg font-bold text-white flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          <span>Hyperlocal Marketplace Revenue Trend</span>
        </h3>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="adminColorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c084fc" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#0f0f13', borderColor: '#c084fc' }} />
              <Area type="monotone" dataKey="revenue" stroke="#c084fc" strokeWidth={3} fillOpacity={1} fill="url(#adminColorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Admin Action Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold">
        <Link to="/admin/vendors" className="p-4 glass-card rounded-2xl hover:border-amber-600/40 text-amber-400 flex items-center space-x-2">
          <Store className="w-5 h-5" />
          <span>Vendor Approvals & Management</span>
        </Link>
        <Link to="/admin/drivers" className="p-4 glass-card rounded-2xl hover:border-emerald-600/40 text-emerald-400 flex items-center space-x-2">
          <Bike className="w-5 h-5" />
          <span>Driver Fleet & Zone Assignment</span>
        </Link>
        <Link to="/admin/orders" className="p-4 glass-card rounded-2xl hover:border-red-600/40 text-red-400 flex items-center space-x-2">
          <ShoppingBag className="w-5 h-5" />
          <span>Order Dispatch & Manual Override</span>
        </Link>
        <Link to="/admin/zones" className="p-4 glass-card rounded-2xl hover:border-purple-600/40 text-purple-400 flex items-center space-x-2">
          <Shield className="w-4 h-4" />
          <span>Chennai Delivery Zones Manager</span>
        </Link>
      </div>
    </div>
  );
};
