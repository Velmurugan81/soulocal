"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.driverStatusSchema = exports.deliveryStatusUpdateSchema = exports.orderStatusUpdateSchema = exports.checkoutSchema = exports.cartItemSchema = exports.productUpdateSchema = exports.productCreateSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
    name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
    phone: zod_1.z.string().min(10, 'Phone number must be at least 10 digits'),
    role: zod_1.z.enum(['CUSTOMER', 'VENDOR', 'DRIVER']),
    // Optional vendor specific fields
    storeName: zod_1.z.string().optional(),
    address: zod_1.z.string().optional(),
    // Optional driver specific fields
    vehicleType: zod_1.z.string().optional(),
    vehicleNumber: zod_1.z.string().optional(),
    licenseNumber: zod_1.z.string().optional(),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(1, 'Password is required'),
});
exports.productCreateSchema = zod_1.z.object({
    categoryId: zod_1.z.string().uuid().or(zod_1.z.string().min(1)),
    name: zod_1.z.string().min(2, 'Product name required'),
    description: zod_1.z.string().min(5, 'Description required'),
    price: zod_1.z.number().positive('Price must be greater than 0'),
    discount: zod_1.z.number().min(0).max(100).default(0),
    stock: zod_1.z.number().int().min(0).default(50),
    unit: zod_1.z.string().default('unit'),
    images: zod_1.z.array(zod_1.z.string()).min(1, 'At least one image URL required'),
    isAvailable: zod_1.z.boolean().default(true),
});
exports.productUpdateSchema = exports.productCreateSchema.partial();
exports.cartItemSchema = zod_1.z.object({
    productId: zod_1.z.string().min(1),
    quantity: zod_1.z.number().int().positive(),
});
exports.checkoutSchema = zod_1.z.object({
    deliveryAddress: zod_1.z.string().min(5, 'Delivery address is required'),
    customerPhone: zod_1.z.string().min(10, 'Valid phone number is required'),
    paymentMethod: zod_1.z.enum(['COD', 'ONLINE']).default('COD'),
    notes: zod_1.z.string().optional(),
    zoneId: zod_1.z.string().optional(),
});
exports.orderStatusUpdateSchema = zod_1.z.object({
    status: zod_1.z.enum([
        'ORDER_PLACED',
        'VENDOR_ACCEPTED',
        'PREPARING',
        'READY_FOR_PICKUP',
        'DRIVER_ASSIGNED',
        'PICKED_UP',
        'OUT_FOR_DELIVERY',
        'DELIVERED',
        'CANCELLED',
    ]),
    notes: zod_1.z.string().optional(),
});
exports.deliveryStatusUpdateSchema = zod_1.z.object({
    status: zod_1.z.enum([
        'DRIVER_ASSIGNED',
        'DRIVER_ACCEPTED',
        'GOING_TO_VENDOR',
        'ARRIVED_AT_VENDOR',
        'PICKED_UP',
        'GOING_TO_CUSTOMER',
        'DELIVERED',
        'CANCELLED',
    ]),
});
exports.driverStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(['OFFLINE', 'ONLINE', 'BUSY']),
    currentLat: zod_1.z.number().optional(),
    currentLng: zod_1.z.number().optional(),
});
