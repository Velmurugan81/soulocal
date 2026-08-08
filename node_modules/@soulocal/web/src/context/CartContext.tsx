import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    finalPrice: number;
    discount: number;
    unit: string;
    images: string[];
    vendor?: { storeName: string };
  };
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const refreshCart = async () => {
    if (!user || user.role !== 'CUSTOMER') {
      setItems([]);
      return;
    }
    try {
      setLoading(true);
      const res = await api.get('/cart');
      if (res.data.success) {
        setItems(res.data.data.items || []);
      }
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [user]);

  const addItem = async (productId: string, quantity = 1) => {
    try {
      await api.post('/cart/items', { productId, quantity });
      await refreshCart();
      setIsOpen(true);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to add item to cart');
    }
  };

  const updateQuantity = async (cartItemId: string, quantity: number) => {
    try {
      await api.patch(`/cart/items/${cartItemId}`, { quantity });
      await refreshCart();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update quantity');
    }
  };

  const removeItem = async (cartItemId: string) => {
    try {
      await api.delete(`/cart/items/${cartItemId}`);
      await refreshCart();
    } catch (err: any) {
      alert('Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart');
      setItems([]);
    } catch (err) {
      console.error('Failed to clear cart:', err);
    }
  };

  const subtotal = items.reduce((acc, item) => acc + item.product.finalPrice * item.quantity, 0);
  const deliveryFee = items.length > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        isOpen,
        setIsOpen,
        subtotal,
        deliveryFee,
        total,
        itemCount,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
