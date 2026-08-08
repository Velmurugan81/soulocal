import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Bike, Power, MapPin, CheckCircle2, Clock, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  const { user } = useAuth();
  const [driverProfile, setDriverProfile] = useState<any>(null);
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDriverData();
  }, []);

  const fetchDriverData = async () => {
    try {
      setLoading(true);
      const [meRes, delRes] = await Promise.all([
        api.get('/auth/me'),
        api.get('/deliveries/my'),
      ]);

      if (meRes.data.success) {
        setDriverProfile(meRes.data.data.driverProfile);
      }
      if (delRes.data.success) {
        setDeliveries(delRes.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch driver info:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (newStatus: 'ONLINE' | 'OFFLINE') => {
    try {
      const res = await api.post('/driver/status', { status: newStatus });
      if (res.data.success) {
        setDriverProfile(res.data.data);
      }
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to toggle status');
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading driver dispatch console...</div>;
  }

  const isOnline = driverProfile?.status === 'ONLINE' || driverProfile?.status === 'BUSY';
  const activeDelivery = deliveries.find((d) => d.status !== 'DELIVERED' && d.status !== 'CANCELLED');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Driver Header & Online Switcher Banner */}
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-emerald-900/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="glow-ambient-red -top-20 -left-20 w-80 h-80" />
        <div className="space-y-2 relative z-10">
          <span className="px-3 py-1 bg-emerald-950/80 border border-emerald-800/50 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Fleet Dispatch Console
          </span>
          <h1 className="text-3xl font-extrabold text-white">{user?.name}</h1>
          <p className="text-sm text-gray-300">
            Vehicle: <strong className="text-white">{driverProfile?.vehicleType}</strong> ({driverProfile?.vehicleNumber}) • Zone:{' '}
            <strong className="text-emerald-400">{driverProfile?.zone?.name || 'Anna Nagar'}</strong>
          </p>
        </div>

        {/* Online / Offline Toggle Button */}
        <div className="flex items-center space-x-4 relative z-10">
          <button
            onClick={() => handleToggleStatus(isOnline ? 'OFFLINE' : 'ONLINE')}
            className={`px-6 py-3.5 rounded-2xl font-extrabold text-xs flex items-center space-x-2 shadow-2xl transition-all ${
              isOnline
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow-emerald'
                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{isOnline ? 'ONLINE & READY FOR DISPATCH' : 'GO ONLINE'}</span>
          </button>
        </div>
      </div>

      {/* Driver Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Total Completed Jobs</span>
          <span className="text-3xl font-black text-emerald-400">{driverProfile?.totalDeliveries || 0}</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Driver Rating</span>
          <span className="text-3xl font-black text-amber-400">★ {driverProfile?.rating?.toFixed(2) || 4.9}</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Active Job Status</span>
          <span className="text-2xl font-extrabold text-white">
            {activeDelivery ? activeDelivery.status.replace(/_/g, ' ') : 'NO ACTIVE JOB'}
          </span>
        </div>
      </div>

      {/* Quick Action to Available Deliveries */}
      <div className="flex items-center justify-between p-6 glass-panel rounded-2xl border border-white/5">
        <div>
          <h3 className="text-lg font-bold text-white">Dispatch Queue</h3>
          <p className="text-xs text-gray-400">Check for available orders ready for pickup in your assigned zone</p>
        </div>
        <Link
          to="/driver/deliveries"
          className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red text-xs flex items-center space-x-2 transition-all"
        >
          <Bike className="w-4 h-4" />
          <span>View Available Delivery Jobs</span>
        </Link>
      </div>
    </div>
  );
};
