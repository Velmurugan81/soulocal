import { Router } from 'express';
import * as authCtrl from '../controllers/authController';
import * as vendorCtrl from '../controllers/vendorController';
import * as productCtrl from '../controllers/productController';
import * as cartCtrl from '../controllers/cartController';
import * as orderCtrl from '../controllers/orderController';
import * as deliveryCtrl from '../controllers/deliveryController';
import * as adminCtrl from '../controllers/adminController';
import * as notificationCtrl from '../controllers/notificationController';
import { authenticateToken, requireRole } from '../middleware/authMiddleware';

const router = Router();

// --- Auth Routes ---
router.post('/auth/register', authCtrl.register);
router.post('/auth/login', authCtrl.login);
router.post('/auth/refresh', authCtrl.refresh);
router.get('/auth/me', authenticateToken, authCtrl.getMe);

// --- Public Vendor & Product Routes ---
router.get('/vendors', vendorCtrl.getVendors);
router.get('/vendors/:id', vendorCtrl.getVendorById);
router.get('/categories', productCtrl.getCategories);
router.get('/products', productCtrl.getProducts);
router.get('/products/:id', productCtrl.getProductById);

// --- Cart Routes (Customer) ---
router.get('/cart', authenticateToken, requireRole('CUSTOMER'), cartCtrl.getCart);
router.post('/cart/items', authenticateToken, requireRole('CUSTOMER'), cartCtrl.addCartItem);
router.patch('/cart/items/:id', authenticateToken, requireRole('CUSTOMER'), cartCtrl.updateCartItem);
router.delete('/cart/items/:id', authenticateToken, requireRole('CUSTOMER'), cartCtrl.removeCartItem);
router.delete('/cart', authenticateToken, requireRole('CUSTOMER'), cartCtrl.clearCart);

// --- Order Routes ---
router.post('/orders', authenticateToken, requireRole('CUSTOMER'), orderCtrl.createOrder);
router.get('/orders', authenticateToken, orderCtrl.getOrders);
router.get('/orders/:id', authenticateToken, orderCtrl.getOrderById);

// --- Vendor Management Panel Routes ---
router.get('/vendor/dashboard', authenticateToken, requireRole('VENDOR'), vendorCtrl.getVendorDashboard);
router.patch('/vendor/orders/:orderId/status', authenticateToken, requireRole('VENDOR'), vendorCtrl.updateVendorOrderStatus);
router.post('/products', authenticateToken, requireRole('VENDOR', 'ADMIN'), productCtrl.createProduct);
router.patch('/products/:id', authenticateToken, requireRole('VENDOR', 'ADMIN'), productCtrl.updateProduct);
router.delete('/products/:id', authenticateToken, requireRole('VENDOR', 'ADMIN'), productCtrl.deleteProduct);

// --- Driver Panel & Delivery Routes ---
router.post('/driver/status', authenticateToken, requireRole('DRIVER'), deliveryCtrl.toggleDriverStatus);
router.get('/deliveries/available', authenticateToken, requireRole('DRIVER'), deliveryCtrl.getAvailableDeliveries);
router.get('/deliveries/my', authenticateToken, requireRole('DRIVER'), deliveryCtrl.getMyDeliveries);
router.post('/deliveries/:id/accept', authenticateToken, requireRole('DRIVER'), deliveryCtrl.acceptDelivery);
router.patch('/deliveries/:id/status', authenticateToken, requireRole('DRIVER'), deliveryCtrl.updateDeliveryStatus);

// --- Admin Operations Routes ---
router.get('/admin/dashboard', authenticateToken, requireRole('ADMIN'), adminCtrl.getAdminDashboard);
router.get('/admin/live-ops', authenticateToken, requireRole('ADMIN'), adminCtrl.getLiveOperations);
router.get('/admin/vendors', authenticateToken, requireRole('ADMIN'), adminCtrl.getAdminVendors);
router.patch('/admin/vendors/:id', authenticateToken, requireRole('ADMIN'), adminCtrl.updateVendorStatus);
router.get('/admin/drivers', authenticateToken, requireRole('ADMIN'), adminCtrl.getAdminDrivers);
router.patch('/admin/drivers/:id', authenticateToken, requireRole('ADMIN'), adminCtrl.updateAdminDriver);
router.get('/admin/customers', authenticateToken, requireRole('ADMIN'), adminCtrl.getAdminCustomers);
router.post('/admin/deliveries/:orderId/assign', authenticateToken, requireRole('ADMIN'), adminCtrl.manualAssignDriver);
router.get('/admin/zones', authenticateToken, adminCtrl.getDeliveryZones);
router.post('/admin/zones', authenticateToken, requireRole('ADMIN'), adminCtrl.createDeliveryZone);

// --- Notifications ---
router.get('/notifications', authenticateToken, notificationCtrl.getNotifications);
router.patch('/notifications/:id/read', authenticateToken, notificationCtrl.markAsRead);

export default router;
