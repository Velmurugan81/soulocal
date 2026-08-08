import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Delivery3DTracker } from '../../components/3d/Delivery3DTracker';
import { ArrowLeft, Clock, CheckCircle2, Truck, MapPin, Store, User } from 'lucide-react';

export const DeliveryTrackingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 6000); // Polling every 6 sec for live status
    return () => clearInterval(interval);
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`/orders/${id}`);
      if (res.data.success) {
        setOrder(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch order tracking:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading delivery tracking...</div>;
  }

  if (!order) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-red-400">Order tracking details not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        to="/orders"
        className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Order History</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-extrabold text-white">Order #{order.orderNumber}</h1>
            <span className="px-3 py-1 bg-red-950 border border-red-800/50 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest">
              {order.status.replace(/_/g, ' ')}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">Placed on {new Date(order.createdAt).toLocaleString()}</p>
        </div>

        <div className="text-right">
          <span className="block text-xs text-gray-400">Total Order Cost</span>
          <span className="text-2xl font-black text-red-500">₹{order.total}</span>
        </div>
      </div>

      {/* 3D Logistics Route Tracker Component */}
      <Delivery3DTracker
        status={order.status}
        vendorName={order.vendor?.storeName || 'Local Fresh Mart'}
        driverName={order.driver?.user?.name || 'Assigning Driver...'}
        customerName={order.customer?.user?.name || 'Customer'}
        etaMinutes={15}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Timeline Progress List */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl space-y-4 border border-red-900/30">
          <h3 className="text-lg font-bold text-white mb-4">Status Timeline</h3>

          <div className="space-y-4 relative pl-6 border-l border-white/10">
            {order.statusHistory?.map((hist: any, index: number) => (
              <div key={hist.id} className="relative">
                <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-red-600 shadow-glow-red" />
                <div className="text-xs font-bold text-white uppercase tracking-wider">
                  {hist.status.replace(/_/g, ' ')}
                </div>
                <span className="text-[11px] text-gray-400">{new Date(hist.timestamp).toLocaleTimeString()}</span>
                {hist.notes && <p className="text-xs text-gray-300 mt-1">{hist.notes}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Order Details Breakdown */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl space-y-4 border border-red-900/30">
          <h3 className="text-lg font-bold text-white mb-4">Order Items Summary</h3>

          <div className="space-y-3">
            {order.items?.map((item: any) => (
              <div key={item.id} className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                <div>
                  <span className="font-semibold text-white block">{item.productName}</span>
                  <span className="text-gray-400">
                    ₹{item.unitPrice} × {item.quantity}
                  </span>
                </div>
                <span className="font-bold text-white">₹{item.totalPrice}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span className="text-white">₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Delivery Fee</span>
              <span className="text-white">₹{order.deliveryFee}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-white/10">
              <span>Grand Total</span>
              <span className="text-red-500">₹{order.total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
