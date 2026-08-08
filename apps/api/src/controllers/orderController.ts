import { Response } from 'express';
import { PrismaClient, OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { checkoutSchema, DEFAULT_DELIVERY_FEE } from '@soulocal/shared';

const prisma = new PrismaClient();

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { deliveryAddress, customerPhone, paymentMethod, notes, zoneId } = checkoutSchema.parse(req.body);

    const customerProfile = await prisma.customerProfile.findUnique({ where: { userId } });
    if (!customerProfile) {
      return res.status(404).json({ success: false, error: 'Customer profile not found' });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ success: false, error: 'Cart is empty' });
    }

    // Validate all items belong to a single vendor or handle multi-item vendor grouped order
    const vendorId = cartItems[0].product.vendorId;

    // Validate stock and availability
    for (const item of cartItems) {
      if (!item.product.isAvailable) {
        return res.status(400).json({ success: false, error: `Product "${item.product.name}" is unavailable.` });
      }
      if (item.quantity > item.product.stock) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for "${item.product.name}". Requested: ${item.quantity}, Available: ${item.product.stock}`,
        });
      }
    }

    const subtotal = cartItems.reduce((sum, item) => sum + item.product.finalPrice * item.quantity, 0);
    const deliveryFee = DEFAULT_DELIVERY_FEE;
    const total = subtotal + deliveryFee;
    const orderNumber = `SL-${Date.now().toString().slice(-6)}`;

    // Execute atomic transaction
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create Order
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          customerId: customerProfile.id,
          vendorId,
          status: OrderStatus.ORDER_PLACED,
          subtotal,
          deliveryFee,
          discount: 0,
          total,
          paymentMethod: paymentMethod as PaymentMethod,
          paymentStatus: PaymentStatus.PENDING,
          deliveryAddress,
          customerPhone,
          notes,
          deliveryZoneId: zoneId || undefined,
          estimatedDeliveryTime: new Date(Date.now() + 30 * 60 * 1000),
        },
      });

      // 2. Create OrderItems (snapshotting purchase price!)
      for (const item of cartItems) {
        await tx.orderItem.create({
          data: {
            orderId: newOrder.id,
            productId: item.productId,
            productName: item.product.name,
            unitPrice: item.product.finalPrice, // Price snapshot
            quantity: item.quantity,
            totalPrice: item.product.finalPrice * item.quantity,
          },
        });

        // 3. Deduct stock & update inventory
        const newStock = item.product.stock - item.quantity;
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: newStock, isAvailable: newStock > 0 },
        });

        await tx.inventory.update({
          where: { productId: item.productId },
          data: { quantity: newStock },
        });
      }

      // 4. Create OrderStatusHistory record
      await tx.orderStatusHistory.create({
        data: {
          orderId: newOrder.id,
          status: OrderStatus.ORDER_PLACED,
          changedBy: 'CUSTOMER',
          notes: 'Order placed by customer via checkout',
        },
      });

      // 5. Clear Cart
      await tx.cartItem.deleteMany({ where: { userId } });

      // 6. Create Initial Payment record
      await tx.payment.create({
        data: {
          orderId: newOrder.id,
          amount: total,
          status: PaymentStatus.PENDING,
          method: paymentMethod as PaymentMethod,
        },
      });

      // 7. Create Vendor Notification
      const vendorUser = await tx.vendor.findUnique({
        where: { id: vendorId },
        select: { userId: true, storeName: true },
      });

      if (vendorUser) {
        await tx.notification.create({
          data: {
            userId: vendorUser.userId,
            title: 'New Order Received! 🛒',
            message: `Order #${orderNumber} placed for ₹${total}. Please accept and prepare.`,
            type: 'ORDER',
          },
        });
      }

      return newOrder;
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: result,
    });
  } catch (error: any) {
    console.error('Order creation error:', error);
    res.status(400).json({ success: false, error: error.message || 'Failed to place order' });
  }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user!.role;
    const userId = req.user!.id;

    let where: any = {};

    if (role === 'CUSTOMER') {
      const customer = await prisma.customerProfile.findUnique({ where: { userId } });
      if (!customer) return res.status(404).json({ success: false, error: 'Customer profile not found' });
      where.customerId = customer.id;
    } else if (role === 'VENDOR') {
      const vendor = await prisma.vendor.findUnique({ where: { userId } });
      if (!vendor) return res.status(404).json({ success: false, error: 'Vendor profile not found' });
      where.vendorId = vendor.id;
    } else if (role === 'DRIVER') {
      const driver = await prisma.driverProfile.findUnique({ where: { userId } });
      if (!driver) return res.status(404).json({ success: false, error: 'Driver profile not found' });
      where.driverId = driver.id;
    }
    // ADMIN sees all orders by default

    const orders = await prisma.order.findMany({
      where,
      include: {
        vendor: { select: { id: true, storeName: true, logo: true, address: true } },
        customer: { include: { user: { select: { name: true, phone: true } } } },
        driver: { include: { user: { select: { name: true, phone: true } } } },
        items: true,
        delivery: true,
        statusHistory: { orderBy: { timestamp: 'desc' } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: orders });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        vendor: { select: { id: true, storeName: true, logo: true, address: true, lat: true, lng: true } },
        customer: { include: { user: { select: { name: true, phone: true } } } },
        driver: { include: { user: { select: { name: true, phone: true } } } },
        items: true,
        delivery: true,
        statusHistory: { orderBy: { timestamp: 'asc' } },
      },
    });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
