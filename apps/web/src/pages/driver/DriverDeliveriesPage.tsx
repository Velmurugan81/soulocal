import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Bike, Truck, CheckCircle2, MapPin, Store, User, ArrowRight } from 'lucide-react';

export const DriverDeliveriesPage: React.FC = () => {
  const [availableOrders, setAvailableOrders] = useState<any[]>([]);
  const [myDeliveries, setMyDeliveries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeliveryData();
  }, []);

  const fetchDeliveryData = async () => {
    try {
      setLoading(true);
      const [availRes, myRes] = await Promise.all([
        api.get('/deliveries/available'),
        api.get('/deliveries/my'),
      ]);

      if (availRes.data.success) setAvailableOrders(availRes.data.data || []);
      if (myRes.data.success) setMyDeliveries(myRes.data.data || []);
    } catch (err) {
      console.error('Failed to fetch deliveries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptDelivery = async (orderId: string) => {
    try {
      await api.post(`/deliveries/${orderId}/accept`);
      fetchDeliveryData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to accept delivery');
    }
  };

  const handleUpdateStatus = async (deliveryId: string, newStatus: string) => {
    try {
      await api.patch(`/deliveries/${deliveryId}/status`, { status: newStatus });
      fetchDeliveryData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update delivery status');
    }
  };

  const activeDelivery = myDeliveries.find((d) => d.status !== 'DELIVERED' && d.status !== 'CANCELLED');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Driver Delivery Console</h1>
        <p className="text-sm text-gray-400">Accept pickup jobs and execute step-by-step delivery workflow</p>
      </div>

      {/* Active Delivery Workflow Card */}
      {activeDelivery && (
        <div className="glass-panel p-6 rounded-3xl space-y-4 border border-emerald-500/40 shadow-glow-emerald">
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <span className="px-3 py-1 bg-emerald-950 border border-emerald-800 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-widest">
              Active Delivery Task
            </span>
            <span className="font-mono text-sm font-bold text-white">Order #{activeDelivery.order?.orderNumber}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-black/40 rounded-xl space-y-1">
              <span className="text-gray-400 block font-bold">STORE PICKUP</span>
              <p className="font-bold text-white text-sm">{activeDelivery.order?.vendor?.storeName}</p>
              <p className="text-gray-300">{activeDelivery.order?.vendor?.address}</p>
            </div>

            <div className="p-3 bg-black/40 rounded-xl space-y-1">
              <span className="text-gray-400 block font-bold">CUSTOMER DROPOFF</span>
              <p className="font-bold text-white text-sm">{activeDelivery.order?.customer?.user?.name}</p>
              <p className="text-gray-300">{activeDelivery.order?.deliveryAddress}</p>
            </div>
          </div>

          {/* Workflow Stepper Action Buttons */}
          <div className="pt-2 flex flex-wrap gap-3">
            {activeDelivery.status === 'DRIVER_ACCEPTED' && (
              <button
                onClick={() => handleUpdateStatus(activeDelivery.id, 'GOING_TO_VENDOR')}
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-glow-emerald"
              >
                1. Head To Store
              </button>
            )}

            {(activeDelivery.status === 'DRIVER_ACCEPTED' || activeDelivery.status === 'GOING_TO_VENDOR') && (
              <button
                onClick={() => handleUpdateStatus(activeDelivery.id, 'ARRIVED_AT_VENDOR')}
                className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-glow-amber"
              >
                2. Arrived At Store
              </button>
            )}

            {(activeDelivery.status === 'ARRIVED_AT_VENDOR' || activeDelivery.status === 'GOING_TO_VENDOR') && (
              <button
                onClick={() => handleUpdateStatus(activeDelivery.id, 'PICKED_UP')}
                className="px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-glow-purple"
              >
                3. Pick Up Order Package
              </button>
            )}

            {activeDelivery.status === 'PICKED_UP' && (
              <button
                onClick={() => handleUpdateStatus(activeDelivery.id, 'GOING_TO_CUSTOMER')}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-glow-blue"
              >
                4. En Route To Customer Address
              </button>
            )}

            {(activeDelivery.status === 'PICKED_UP' || activeDelivery.status === 'GOING_TO_CUSTOMER') && (
              <button
                onClick={() => handleUpdateStatus(activeDelivery.id, 'DELIVERED')}
                className="px-6 py-3.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-xl shadow-glow-red"
              >
                5. Mark Order Delivered & Collect Cash
              </button>
            )}
          </div>
        </div>
      )}

      {/* Available Jobs List */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Available Delivery Jobs Ready For Pickup</h3>

        {loading ? (
          <div className="py-12 text-center text-gray-400">Searching for ready dispatch orders...</div>
        ) : availableOrders.length === 0 ? (
          <div className="glass-card p-12 rounded-3xl text-center text-gray-400">
            No ready pickup orders available in your zone currently.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableOrders.map((order) => (
              <div key={order.id} className="glass-card p-5 rounded-2xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm font-extrabold text-white">#{order.orderNumber}</span>
                  <span className="text-xs font-black text-emerald-400">₹{order.total} (COD)</span>
                </div>

                <div className="text-xs space-y-1 text-gray-300">
                  <p>
                    Store: <strong className="text-white">{order.vendor?.storeName}</strong>
                  </p>
                  <p>
                    Address: <strong className="text-white">{order.vendor?.address}</strong>
                  </p>
                </div>

                <button
                  onClick={() => handleAcceptDelivery(order.id)}
                  disabled={!!activeDelivery}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-800 text-white font-bold text-xs rounded-xl shadow-glow-emerald flex items-center justify-center space-x-1.5 transition-all"
                >
                  <Bike className="w-4 h-4" />
                  <span>{activeDelivery ? 'Complete Active Job First' : 'Accept Delivery Job'}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
