import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ShoppingBag, Truck, UserCheck, Clock } from 'lucide-react';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get('/orders');
      if (res.data.success) {
        setOrders(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch admin orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleManualAssign = async (orderId: string) => {
    try {
      const res = await api.post(`/admin/deliveries/${orderId}/assign`);
      alert(res.data.message || 'Driver auto-assigned.');
      fetchOrders();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Driver assignment failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Platform Orders Monitor</h1>
        <p className="text-sm text-gray-400">Monitor all hyperlocal orders across Chennai and manually override driver assignments</p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading orders list...</div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-sm font-extrabold text-white">#{order.orderNumber}</span>
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-purple-950 text-purple-300 border border-purple-800 uppercase">
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-xs text-gray-300">
                  Store: <strong className="text-white">{order.vendor?.storeName}</strong> • Customer:{' '}
                  <strong className="text-white">{order.customer?.user?.name}</strong> • Driver:{' '}
                  <strong className="text-red-400">{order.driver?.user?.name || 'Unassigned'}</strong>
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <span className="block text-xs text-gray-400">Total Price</span>
                  <span className="text-xl font-black text-white">₹{order.total}</span>
                </div>

                {order.status === 'READY_FOR_PICKUP' && !order.driverId && (
                  <button
                    onClick={() => handleManualAssign(order.id)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-glow-amber flex items-center space-x-1"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Dispatch Driver</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
