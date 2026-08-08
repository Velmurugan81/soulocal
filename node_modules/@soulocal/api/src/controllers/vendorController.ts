import { Response } from 'express';
import { PrismaClient, OrderStatus } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { assignDriverToOrder } from '../services/driverAssignmentService';

const prisma = new PrismaClient();

// Public: Get all active approved vendors with optional search and zone filter
export const getVendors = async (req: AuthRequest, res: Response) => {
  try {
    const { search, zoneId, categoryId } = req.query;

    const where: any = {
      isApproved: true,
      isActive: true,
    };

    if (search) {
      where.OR = [
        { storeName: { contains: String(search) } },
        { description: { contains: String(search) } },
      ];
    }

    if (zoneId) {
      where.zoneId = String(zoneId);
    }

    if (categoryId) {
      where.products = {
        some: {
          categoryId: String(categoryId),
        },
      };
    }

    const vendors = await prisma.vendor.findMany({
      where,
      include: {
        zone: true,
        _count: { select: { products: true } },
      },
      orderBy: { rating: 'desc' },
    });

    res.json({ success: true, data: vendors });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Public: Get single vendor by ID or slug
export const getVendorById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const vendor = await prisma.vendor.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        zone: true,
        products: {
          where: { isAvailable: true },
          include: { category: true },
        },
      },
    });

    if (!vendor) {
      return res.status(404).json({ success: false, error: 'Vendor not found' });
    }

    res.json({ success: true, data: vendor });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Vendor Dashboard KPIs (for VENDOR role)
export const getVendorDashboard = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== 'VENDOR') {
      return res.status(403).json({ success: false, error: 'Forbidden' });
    }

    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user.id },
    });

    if (!vendor) {
      return res.status(404).json({ success: false, error: 'Vendor profile not found' });
    }

    const totalProducts = await prisma.product.count({ where: { vendorId: vendor.id } });
    const activeProducts = await prisma.product.count({ where: { vendorId: vendor.id, isAvailable: true } });
    const outOfStockProducts = await prisma.product.count({ where: { vendorId: vendor.id, stock: 0 } });

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayOrders = await prisma.order.count({
      where: { vendorId: vendor.id, createdAt: { gte: todayStart } },
    });

    const pendingOrders = await prisma.order.count({
      where: { vendorId: vendor.id, status: { in: ['ORDER_PLACED', 'VENDOR_ACCEPTED', 'PREPARING'] } },
    });

    const completedOrders = await prisma.order.count({
      where: { vendorId: vendor.id, status: 'DELIVERED' },
    });

    const salesAggregate = await prisma.order.aggregate({
      where: { vendorId: vendor.id, status: 'DELIVERED' },
      _sum: { total: true },
    });

    const todaySalesAggregate = await prisma.order.aggregate({
      where: { vendorId: vendor.id, status: 'DELIVERED', createdAt: { gte: todayStart } },
      _sum: { total: true },
    });

    const recentOrders = await prisma.order.findMany({
      where: { vendorId: vendor.id },
      include: { customer: { include: { user: true } }, items: true, delivery: true },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    res.json({
      success: true,
      data: {
        vendor,
        stats: {
          totalProducts,
          activeProducts,
          outOfStockProducts,
          todayOrders,
          pendingOrders,
          completedOrders,
          todaySales: todaySalesAggregate._sum.total || 0,
          totalSales: salesAggregate._sum.total || 0,
        },
        recentOrders,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Vendor: Update Order Status (Accept, Prepare, Mark Ready)
export const updateVendorOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.params;
    const { status, notes } = req.body;

    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id },
    });

    if (!vendor) {
      return res.status(404).json({ success: false, error: 'Vendor profile not found' });
    }

    const order = await prisma.order.findFirst({
      where: { id: orderId, vendorId: vendor.id },
      include: { customer: true },
    });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found for this vendor' });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: status as OrderStatus },
    });

    await prisma.orderStatusHistory.create({
      data: {
        orderId,
        status: status as OrderStatus,
        changedBy: `VENDOR (${vendor.storeName})`,
        notes: notes || `Order status updated to ${status} by vendor`,
      },
    });

    // Send customer notification
    await prisma.notification.create({
      data: {
        userId: order.customer.userId,
        title: `Order Update: #${order.orderNumber}`,
        message: `Vendor ${vendor.storeName} has updated your order status to ${status.replace('_', ' ')}.`,
        type: 'ORDER',
      },
    });

    // Trigger auto driver assignment engine if READY_FOR_PICKUP
    if (status === 'READY_FOR_PICKUP') {
      assignDriverToOrder(orderId);
    }

    res.json({ success: true, message: `Order status updated to ${status}`, data: updatedOrder });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
