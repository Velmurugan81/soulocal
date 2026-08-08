import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { Product3DViewer } from '../../components/3d/Product3DViewer';
import { Search, Filter, ShoppingBag, Store, Star, Tag, Check, Sparkles } from 'lucide-react';

export const MarketplaceHome: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery]);

  const fetchInitialData = async () => {
    try {
      const [catRes, venRes] = await Promise.all([
        api.get('/categories'),
        api.get('/vendors'),
      ]);
      if (catRes.data.success) setCategories(catRes.data.data);
      if (venRes.data.success) setVendors(venRes.data.data);
    } catch (err) {
      console.error('Failed to load initial data:', err);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (selectedCategory) params.categoryId = selectedCategory;
      if (searchQuery) params.search = searchQuery;

      const res = await api.get('/products', { params });
      if (res.data.success) {
        setProducts(res.data.data.products);
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header & Search Banner */}
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-red-900/30">
        <div className="glow-ambient-red -top-20 -left-20 w-80 h-80" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="px-3 py-1 bg-red-950/80 border border-red-800/50 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Hyperlocal Marketplace
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Discover Fresh Local Stores & Products
          </h1>
          <p className="text-sm text-gray-300">
            Order directly from verified neighborhood vendors in Chennai.
          </p>

          {/* Search Bar */}
          <div className="relative pt-2">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products (e.g. Milk, Rice, Mangoes, Bread)..."
              className="w-full bg-black/70 border border-white/15 focus:border-red-600 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none shadow-glow-red transition-all"
            />
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Browse Categories</h3>
        <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === ''
                ? 'bg-red-600 text-white shadow-glow-red'
                : 'glass-card text-gray-300 hover:text-white border border-white/5'
            }`}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white shadow-glow-red'
                  : 'glass-card text-gray-300 hover:text-white border border-white/5'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Vendors Carousel Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Store className="w-5 h-5 text-red-500" />
            <span>Featured Neighborhood Vendors</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vendors.map((vendor) => (
            <Link
              key={vendor.id}
              to={`/vendors/${vendor.id}`}
              className="glass-card p-4 rounded-2xl border border-white/5 hover:border-red-600/40 transition-all group"
            >
              <div className="relative h-28 rounded-xl overflow-hidden mb-3 bg-black/50">
                <img
                  src={vendor.banner || 'https://images.unsplash.com/photo-1542838132-92c53300491e'}
                  alt={vendor.storeName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/70 rounded-md text-[11px] font-bold text-amber-400 flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{vendor.rating.toFixed(1)}</span>
                </div>
              </div>

              <h4 className="font-bold text-white group-hover:text-red-400 transition-colors">
                {vendor.storeName}
              </h4>
              <p className="text-xs text-gray-400 truncate mt-1">{vendor.address}</p>
              <span className="inline-block mt-2 text-[10px] font-semibold text-red-400 uppercase tracking-wider">
                {vendor.zone?.name || 'Chennai Zone'}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6">Available Products</h3>

        {loading ? (
          <div className="py-16 text-center text-gray-400">Loading fresh marketplace products...</div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center glass-card rounded-2xl">
            <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No products found matching your search</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="glass-card p-4 rounded-2xl border border-white/5 flex flex-col justify-between group hover:border-red-600/40 transition-all"
              >
                <div>
                  <div className="relative h-44 rounded-xl overflow-hidden mb-3 bg-black/50">
                    <img
                      src={product.images[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    {product.discount > 0 && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-600 text-white text-[10px] font-black rounded-md shadow-glow-red">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
                    {product.vendor?.storeName || 'Local Vendor'}
                  </span>
                  <Link to={`/products/${product.id}`}>
                    <h4 className="font-bold text-sm text-white hover:text-red-400 transition-colors line-clamp-1">
                      {product.name}
                    </h4>
                  </Link>
                  <p className="text-xs text-gray-400 line-clamp-2 mt-1">{product.description}</p>
                </div>

                <div className="pt-4 mt-3 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-base font-extrabold text-white">₹{product.finalPrice}</span>
                    {product.discount > 0 && (
                      <span className="text-xs text-gray-500 line-through ml-1.5">₹{product.price}</span>
                    )}
                    <span className="block text-[10px] text-gray-400">per {product.unit}</span>
                  </div>

                  <button
                    onClick={() => addItem(product.id, 1)}
                    disabled={!product.isAvailable || product.stock === 0}
                    className="px-3.5 py-2 bg-red-600 hover:bg-red-500 disabled:bg-gray-800 text-white text-xs font-bold rounded-xl shadow-glow-red flex items-center space-x-1.5 transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
