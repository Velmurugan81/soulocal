import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ShoppingBag, CheckCircle2, Clock, Truck, Play, Check } from 'lucide-react';

export const VendorOrdersPage: React.FC = () => {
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
      console.error('Failed to fetch vendor orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      await api.patch(`/vendor/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update order status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Store Order Management</h1>
          <p className="text-sm text-gray-400">Accept incoming customer orders, pack items, and dispatch drivers</p>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading store orders...</div>
      ) : orders.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center space-y-3">
          <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Orders Received Yet</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-base font-extrabold text-white">#{order.orderNumber}</span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-950 text-amber-400 border border-amber-800 uppercase">
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Customer: <strong className="text-white">{order.customer?.user?.name}</strong> • Phone:{' '}
                    <strong className="text-white">{order.customerPhone}</strong>
                  </p>
                </div>

                {/* Workflow Buttons */}
                <div className="flex items-center space-x-2">
                  {order.status === 'ORDER_PLACED' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'VENDOR_ACCEPTED')}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-glow-emerald flex items-center space-x-1"
                    >
                      <Check className="w-4 h-4" />
                      <span>Accept Order</span>
                    </button>
                  )}

                  {order.status === 'VENDOR_ACCEPTED' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'PREPARING')}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-glow-amber flex items-center space-x-1"
                    >
                      <Play className="w-4 h-4" />
                      <span>Start Preparing</span>
                    </button>
                  )}

                  {order.status === 'PREPARING' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'READY_FOR_PICKUP')}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-glow-red flex items-center space-x-1"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Mark Ready For Pickup</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Order Items Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{item.productName}</span>
                    <span className="font-extrabold text-amber-400">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
