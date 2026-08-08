import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { ShoppingBag, MapPin, Phone, ShieldCheck, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState(
    user?.customerProfile?.defaultAddress || 'Block 4, 3rd Main Road, Anna Nagar, Chennai'
  );
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+919711100001');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('COD');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/orders', {
        deliveryAddress,
        customerPhone,
        paymentMethod,
        notes,
      });

      if (res.data.success) {
        const newOrder = res.data.data;
        await clearCart();
        navigate(`/orders/${newOrder.id}/tracking`);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h2>
        <p className="text-sm text-gray-400 mb-6">Add products from local stores to proceed with checkout.</p>
        <button
          onClick={() => navigate('/marketplace')}
          className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red"
        >
          Browse Marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Order Checkout</h1>
        <p className="text-sm text-gray-400">Review items and confirm your delivery details</p>
      </div>

      {error && (
        <div className="p-4 bg-red-950/80 border border-red-800/50 rounded-2xl text-sm text-red-300 font-medium max-w-2xl mx-auto">
          {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Delivery & Payment Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-4 border border-red-900/30">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-red-500" />
              <span>1. Delivery Destination</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Full Street Address
              </label>
              <textarea
                required
                rows={3}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl p-3 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Contact Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Special Delivery Instructions (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Ring doorbell, leave package with security"
                className="w-full bg-black/60 border border-white/10 focus:border-red-600 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl space-y-4 border border-red-900/30">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-red-500" />
              <span>2. Payment Option</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('COD')}
                className={`p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all ${
                  paymentMethod === 'COD'
                    ? 'bg-red-950/60 border-red-600 text-white shadow-glow-red'
                    : 'glass-card border-white/10 text-gray-400'
                }`}
              >
                <CheckCircle2 className={`w-5 h-5 ${paymentMethod === 'COD' ? 'text-red-500' : 'text-gray-600'}`} />
                <div>
                  <span className="block font-bold text-sm text-white">Cash on Delivery</span>
                  <span className="text-xs text-gray-400">Pay when order arrives</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('ONLINE')}
                className={`p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all ${
                  paymentMethod === 'ONLINE'
                    ? 'bg-red-950/60 border-red-600 text-white shadow-glow-red'
                    : 'glass-card border-white/10 text-gray-400'
                }`}
              >
                <CheckCircle2 className={`w-5 h-5 ${paymentMethod === 'ONLINE' ? 'text-red-500' : 'text-gray-600'}`} />
                <div>
                  <span className="block font-bold text-sm text-white">Online Gateway</span>
                  <span className="text-xs text-gray-400">UPI / Cards (Simulated)</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Order Items Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-4 border border-red-900/30">
            <h3 className="text-lg font-bold text-white mb-2">Order Items ({items.length})</h3>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                  <div>
                    <span className="font-semibold text-white block truncate max-w-[200px]">{item.product.name}</span>
                    <span className="text-gray-400">
                      ₹{item.product.finalPrice} × {item.quantity}
                    </span>
                  </div>
                  <span className="font-bold text-white">₹{item.product.finalPrice * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Hyperlocal Delivery Fee</span>
                <span className="text-white font-medium">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="text-red-500 text-base">₹{total}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-2xl shadow-glow-red flex items-center justify-center space-x-2 transition-all text-base mt-4"
            >
              <span>{loading ? 'Processing Order Transaction...' : 'Place Order & Track Live'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
