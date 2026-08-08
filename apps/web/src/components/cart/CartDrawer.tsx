import React from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, X, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, setIsOpen, subtotal, deliveryFee, total, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0f0f13] border-l border-red-900/30 text-white p-6 shadow-2xl flex flex-col justify-between">
          {/* Cart Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-6 h-6 text-red-500" />
                <h2 className="text-xl font-bold text-white">Your Shopping Cart</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items List */}
            {items.length === 0 ? (
              <div className="py-16 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 font-medium">Your cart is currently empty</p>
                <p className="text-xs text-gray-500 mt-1">Browse stores to add fresh products</p>
              </div>
            ) : (
              <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 glass-card rounded-xl flex items-center justify-between gap-3 border border-white/5"
                  >
                    <img
                      src={item.product.images[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e'}
                      alt={item.product.name}
                      className="w-14 h-14 object-cover rounded-lg bg-black/40"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-white truncate">{item.product.name}</h4>
                      <p className="text-xs text-gray-400">₹{item.product.finalPrice} / {item.product.unit}</p>

                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-300"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold px-2">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-300"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-sm text-red-400">
                        ₹{item.product.finalPrice * item.quantity}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="block mt-2 text-gray-500 hover:text-red-500 ml-auto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Delivery Fee</span>
                <span className="text-white font-medium">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="text-red-500 text-lg">₹{total}</span>
              </div>

              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/checkout');
                }}
                className="w-full py-3.5 px-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-glow-red flex items-center justify-center space-x-2 transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
