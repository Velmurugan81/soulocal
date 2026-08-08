import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { ShoppingBag, Clock, Truck, ArrowRight } from 'lucide-react';

export const CustomerOrdersPage: React.FC = () => {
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
      console.error('Failed to fetch customer orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return 'bg-emerald-950/80 border-emerald-800 text-emerald-400';
      case 'CANCELLED':
        return 'bg-red-950/80 border-red-800 text-red-400';
      case 'OUT_FOR_DELIVERY':
      case 'DRIVER_ASSIGNED':
      case 'PICKED_UP':
        return 'bg-amber-950/80 border-amber-800 text-amber-400';
      default:
        return 'bg-blue-950/80 border-blue-800 text-blue-400';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white">My Orders</h1>
          <p className="text-sm text-gray-400">Track current orders and view order history</p>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center space-y-4">
          <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Orders Placed Yet</h3>
          <p className="text-xs text-gray-400">Start browsing local stores and place your first order.</p>
          <Link
            to="/marketplace"
            className="inline-block px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red"
          >
            Explore Marketplace
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-red-600/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-sm font-extrabold text-white">#{order.orderNumber}</span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold border uppercase tracking-wider ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <p className="text-xs text-gray-300">
                  Store: <strong className="text-white">{order.vendor?.storeName}</strong> • Items:{' '}
                  <strong className="text-white">{order.items?.length || 0}</strong>
                </p>

                <p className="text-xs text-gray-400 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  <span>Placed on {new Date(order.createdAt).toLocaleString()}</span>
                </p>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <span className="block text-xs text-gray-400">Total Paid</span>
                  <span className="text-xl font-black text-red-400">₹{order.total}</span>
                </div>

                <Link
                  to={`/orders/${order.id}/tracking`}
                  className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-glow-red flex items-center space-x-2 transition-all"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track Order</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
