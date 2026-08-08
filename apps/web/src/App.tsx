import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { MarketplaceHome } from './pages/customer/MarketplaceHome';
import { ProductDetailPage } from './pages/customer/ProductDetailPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { CustomerOrdersPage } from './pages/customer/CustomerOrdersPage';
import { DeliveryTrackingPage } from './pages/customer/DeliveryTrackingPage';
import { VendorDashboard } from './pages/vendor/VendorDashboard';
import { VendorProductsPage } from './pages/vendor/VendorProductsPage';
import { VendorOrdersPage } from './pages/vendor/VendorOrdersPage';
import { DriverDashboard } from './pages/driver/DriverDashboard';
import { DriverDeliveriesPage } from './pages/driver/DriverDeliveriesPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminLiveOpsPage } from './pages/admin/AdminLiveOpsPage';
import { AdminVendorsPage } from './pages/admin/AdminVendorsPage';
import { AdminDriversPage } from './pages/admin/AdminDriversPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminZonesPage } from './pages/admin/AdminZonesPage';

const queryClient = new QueryClient();

// Protected Route Guard Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({
  children,
  allowedRoles,
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400">Verifying session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#050505] text-white">
      <div>
        <Navbar />
        <CartDrawer />
        <main>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/marketplace" element={<MarketplaceHome />} />
            <Route path="/vendors/:id" element={<MarketplaceHome />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />

            {/* Customer Protected Routes */}
            <Route
              path="/checkout"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:id/tracking"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN', 'VENDOR', 'DRIVER']}>
                  <DeliveryTrackingPage />
                </ProtectedRoute>
              }
            />

            {/* Vendor Protected Routes */}
            <Route
              path="/vendor/dashboard"
              element={
                <ProtectedRoute allowedRoles={['VENDOR']}>
                  <VendorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/products"
              element={
                <ProtectedRoute allowedRoles={['VENDOR', 'ADMIN']}>
                  <VendorProductsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/orders"
              element={
                <ProtectedRoute allowedRoles={['VENDOR']}>
                  <VendorOrdersPage />
                </ProtectedRoute>
              }
            />

            {/* Driver Protected Routes */}
            <Route
              path="/driver/dashboard"
              element={
                <ProtectedRoute allowedRoles={['DRIVER']}>
                  <DriverDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/driver/deliveries"
              element={
                <ProtectedRoute allowedRoles={['DRIVER']}>
                  <DriverDeliveriesPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Protected Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/live-ops"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminLiveOpsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/vendors"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminVendorsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/drivers"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDriversPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/zones"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminZonesPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <Router>
            <AppContent />
          </Router>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
