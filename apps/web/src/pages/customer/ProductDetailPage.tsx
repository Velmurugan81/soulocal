import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { Product3DViewer } from '../../components/3d/Product3DViewer';
import { ShoppingBag, ArrowLeft, Star, ShieldCheck, Plus, Minus, Truck } from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/products/${id}`);
      if (res.data.success) {
        setProduct(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch product details:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-gray-400">Loading product view...</div>;
  }

  if (!product) {
    return <div className="max-w-7xl mx-auto py-20 text-center text-red-400">Product not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Marketplace</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 3D & Image Preview */}
        <div className="lg:col-span-6 space-y-4">
          <Product3DViewer productName={product.name} categoryName={product.category?.name} />

          <div className="h-64 rounded-2xl overflow-hidden glass-card">
            <img
              src={product.images[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 glass-panel p-8 rounded-3xl space-y-6 border border-red-900/30">
          <div>
            <span className="px-3 py-1 bg-red-950 border border-red-800/40 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest">
              {product.category?.name || 'Groceries'}
            </span>
            <h1 className="text-3xl font-extrabold text-white mt-2">{product.name}</h1>
            <Link
              to={`/vendors/${product.vendor?.id}`}
              className="text-sm font-semibold text-gray-400 hover:text-red-400 transition-colors inline-block mt-1"
            >
              Sold by: <strong className="text-white">{product.vendor?.storeName}</strong>
            </Link>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed">{product.description}</p>

          <div className="flex items-baseline space-x-3 pt-2">
            <span className="text-3xl font-black text-white">₹{product.finalPrice}</span>
            {product.discount > 0 && (
              <>
                <span className="text-lg text-gray-500 line-through">₹{product.price}</span>
                <span className="text-xs font-bold px-2 py-0.5 bg-red-600 text-white rounded-md">
                  Save {product.discount}%
                </span>
              </>
            )}
            <span className="text-xs text-gray-400">/ per {product.unit}</span>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Availability:</span>
              <span className={`font-bold ${product.stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Estimated Delivery:</span>
              <span className="text-white font-bold flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-red-500" /> 15-25 Mins
              </span>
            </div>
          </div>

          {/* Quantity selector */}
          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-300">Quantity</span>
            <div className="flex items-center space-x-3 bg-black/60 border border-white/10 rounded-xl p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-sm px-2 text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => addItem(product.id, quantity)}
            disabled={!product.isAvailable || product.stock === 0}
            className="w-full py-4 bg-red-600 hover:bg-red-500 disabled:bg-gray-800 text-white font-bold rounded-2xl shadow-glow-red flex items-center justify-center space-x-2 transition-all text-base"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add To Shopping Cart (₹{product.finalPrice * quantity})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
