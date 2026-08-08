import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  role: z.enum(['CUSTOMER', 'VENDOR', 'DRIVER']),
  // Optional vendor specific fields
  storeName: z.string().optional(),
  address: z.string().optional(),
  // Optional driver specific fields
  vehicleType: z.string().optional(),
  vehicleNumber: z.string().optional(),
  licenseNumber: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const productCreateSchema = z.object({
  categoryId: z.string().uuid().or(z.string().min(1)),
  name: z.string().min(2, 'Product name required'),
  description: z.string().min(5, 'Description required'),
  price: z.number().positive('Price must be greater than 0'),
  discount: z.number().min(0).max(100).default(0),
  stock: z.number().int().min(0).default(50),
  unit: z.string().default('unit'),
  images: z.array(z.string()).min(1, 'At least one image URL required'),
  isAvailable: z.boolean().default(true),
});

export const productUpdateSchema = productCreateSchema.partial();

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
});

export const checkoutSchema = z.object({
  deliveryAddress: z.string().min(5, 'Delivery address is required'),
  customerPhone: z.string().min(10, 'Valid phone number is required'),
  paymentMethod: z.enum(['COD', 'ONLINE']).default('COD'),
  notes: z.string().optional(),
  zoneId: z.string().optional(),
});

export const orderStatusUpdateSchema = z.object({
  status: z.enum([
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
  notes: z.string().optional(),
});

export const deliveryStatusUpdateSchema = z.object({
  status: z.enum([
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

export const driverStatusSchema = z.object({
  status: z.enum(['OFFLINE', 'ONLINE', 'BUSY']),
  currentLat: z.number().optional(),
  currentLng: z.number().optional(),
});
