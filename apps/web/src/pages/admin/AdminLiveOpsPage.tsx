import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { LiveOperations3DMap } from '../../components/3d/LiveOperations3DMap';
import { Activity, Bike, Store, ShoppingBag, CheckCircle2, UserCheck, Play } from 'lucide-react';

export const AdminLiveOpsPage: React.FC = () => {
  const [liveOpsData, setLiveOpsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLiveOps();
    const interval = setInterval(fetchLiveOps, 5000); // Live poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchLiveOps = async () => {
    try {
      const res = await api.get('/admin/live-ops');
      if (res.data.success) {
        setLiveOpsData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch live ops data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleManualAssign = async (orderId: string) => {
    try {
      const res = await api.post(`/admin/deliveries/${orderId}/assign`);
      if (res.data.success) {
        alert(res.data.message || 'Driver assigned successfully.');
        fetchLiveOps();
      }
    } catch (err: any) {
      alert(err.response?.data?.error || 'Manual driver assignment failed');
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading Live Fleet Operations Room...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <span className="px-3 py-1 bg-red-950 border border-red-800 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest">
          Fleet Command Center
        </span>
        <h1 className="text-3xl font-extrabold text-white mt-2">Admin Live Delivery Operations</h1>
        <p className="text-sm text-gray-400">Real-time status of active orders, driver dispatches, and store preparation</p>
      </div>

      {/* 3D Isometric Command Center Map */}
      <LiveOperations3DMap
        activeDeliveriesCount={liveOpsData?.activeDeliveriesCount}
        driversCount={liveOpsData?.availableDriversCount}
      />

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl space-y-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active In-Transit Deliveries</span>
          <span className="text-2xl font-black text-red-500">{liveOpsData?.activeDeliveriesCount || 0}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl space-y-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Online Available Drivers</span>
          <span className="text-2xl font-black text-emerald-400">{liveOpsData?.availableDriversCount || 0}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl space-y-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Unassigned Orders</span>
          <span className="text-2xl font-black text-amber-400">{liveOpsData?.unassignedOrdersCount || 0}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl space-y-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Vendors Packing Orders</span>
          <span className="text-2xl font-black text-purple-400">{liveOpsData?.vendorsPreparingCount || 0}</span>
        </div>
      </div>

      {/* Unassigned Orders Queue & Dispatch Control */}
      {liveOpsData?.unassignedOrders?.length > 0 && (
        <div className="glass-panel p-6 rounded-3xl space-y-4 border border-amber-800/40 shadow-glow-amber">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <span>Unassigned Dispatch Queue (Needs Driver Assignment)</span>
          </h3>

          <div className="space-y-3">
            {liveOpsData.unassignedOrders.map((order: any) => (
              <div key={order.id} className="p-4 bg-black/50 rounded-2xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-mono text-sm font-extrabold text-white">#{order.orderNumber}</span>
                  <span className="text-xs text-gray-400 block mt-0.5">
                    Store: <strong className="text-white">{order.vendor?.storeName}</strong> • Address:{' '}
                    <strong className="text-white">{order.deliveryAddress}</strong>
                  </span>
                </div>

                <button
                  onClick={() => handleManualAssign(order.id)}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-glow-amber flex items-center space-x-1"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Auto-Dispatch Driver</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
