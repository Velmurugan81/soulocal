import { Response } from 'express';
import { PrismaClient, DriverStatus } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { assignDriverToOrder } from '../services/driverAssignmentService';

const prisma = new PrismaClient();

// Admin Dashboard KPIs & Revenue Analytics
export const getAdminDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const totalCustomers = await prisma.customerProfile.count();
    const totalVendors = await prisma.vendor.count();
    const totalDrivers = await prisma.driverProfile.count();
    const totalProducts = await prisma.product.count();

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayOrders = await prisma.order.count({ where: { createdAt: { gte: todayStart } } });
    const activeDeliveries = await prisma.delivery.count({
      where: { status: { in: ['DRIVER_ASSIGNED', 'DRIVER_ACCEPTED', 'GOING_TO_VENDOR', 'ARRIVED_AT_VENDOR', 'PICKED_UP', 'GOING_TO_CUSTOMER'] } },
    });
    const completedOrders = await prisma.order.count({ where: { status: 'DELIVERED' } });
    const cancelledOrders = await prisma.order.count({ where: { status: 'CANCELLED' } });

    const totalRevenueAggregate = await prisma.order.aggregate({
      where: { status: 'DELIVERED' },
      _sum: { total: true },
    });

    const todayRevenueAggregate = await prisma.order.aggregate({
      where: { status: 'DELIVERED', createdAt: { gte: todayStart } },
      _sum: { total: true },
    });

    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        vendor: { select: { storeName: true } },
        customer: { include: { user: { select: { name: true } } } },
        driver: { include: { user: { select: { name: true } } } },
      },
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalCustomers,
          totalVendors,
          totalDrivers,
          totalProducts,
          todayOrders,
          activeDeliveries,
          completedOrders,
          cancelledOrders,
          todayRevenue: todayRevenueAggregate._sum.total || 0,
          totalRevenue: totalRevenueAggregate._sum.total || 0,
        },
        recentOrders,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Admin Live Operations Fleet Command Center Data
export const getLiveOperations = async (req: AuthRequest, res: Response) => {
  try {
    const activeDeliveries = await prisma.delivery.findMany({
      where: {
        status: { notIn: ['DELIVERED', 'CANCELLED'] },
      },
      include: {
        order: {
          include: {
            vendor: true,
            customer: { include: { user: true } },
            items: true,
          },
        },
        driver: { include: { user: true, zone: true } },
      },
    });

    const availableDrivers = await prisma.driverProfile.findMany({
      where: { status: DriverStatus.ONLINE },
      include: { user: true, zone: true },
    });

    const busyDrivers = await prisma.driverProfile.findMany({
      where: { status: DriverStatus.BUSY },
      include: { user: true, zone: true },
    });

    const unassignedOrders = await prisma.order.findMany({
      where: { status: 'READY_FOR_PICKUP', driverId: null },
      include: { vendor: true, customer: { include: { user: true } } },
    });

    const vendorsPreparing = await prisma.order.findMany({
      where: { status: 'PREPARING' },
      include: { vendor: true, items: true },
    });

    const zones = await prisma.deliveryZone.findMany({
      include: {
        _count: { select: { vendors: true, driverProfiles: true, orders: true } },
      },
    });

    res.json({
      success: true,
      data: {
        activeDeliveriesCount: activeDeliveries.length,
        availableDriversCount: availableDrivers.length,
        busyDriversCount: busyDrivers.length,
        unassignedOrdersCount: unassignedOrders.length,
        vendorsPreparingCount: vendorsPreparing.length,
        activeDeliveries,
        availableDrivers,
        busyDrivers,
        unassignedOrders,
        vendorsPreparing,
        zones,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Vendor Management: List vendors
export const getAdminVendors = async (req: AuthRequest, res: Response) => {
  try {
    const vendors = await prisma.vendor.findMany({
      include: { user: true, zone: true, _count: { select: { products: true, orders: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: vendors });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Vendor Management: Update vendor status (approve, suspend, activate)
export const updateVendorStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isApproved, isActive } = req.body;

    const vendor = await prisma.vendor.update({
      where: { id },
      data: {
        isApproved: isApproved !== undefined ? isApproved : undefined,
        isActive: isActive !== undefined ? isActive : undefined,
      },
    });

    res.json({ success: true, message: 'Vendor status updated', data: vendor });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Driver Management: List drivers
export const getAdminDrivers = async (req: AuthRequest, res: Response) => {
  try {
    const drivers = await prisma.driverProfile.findMany({
      include: { user: true, zone: true, _count: { select: { deliveries: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: drivers });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Driver Management: Update driver status or assign zone
export const updateAdminDriver = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isApproved, zoneId, status } = req.body;

    const driver = await prisma.driverProfile.update({
      where: { id },
      data: {
        isApproved: isApproved !== undefined ? isApproved : undefined,
        zoneId: zoneId !== undefined ? zoneId : undefined,
        status: status !== undefined ? status : undefined,
      },
    });

    res.json({ success: true, message: 'Driver profile updated', data: driver });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Customer Management: List customers
export const getAdminCustomers = async (req: AuthRequest, res: Response) => {
  try {
    const customers = await prisma.customerProfile.findMany({
      include: { user: true, _count: { select: { orders: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: customers });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Admin Manual Driver Assignment Override
export const manualAssignDriver = async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.params;
    const { driverId } = req.body;

    if (driverId) {
      const driver = await prisma.driverProfile.findUnique({ where: { id: driverId }, include: { user: true } });
      if (!driver) return res.status(404).json({ success: false, error: 'Driver not found' });

      await prisma.$transaction([
        prisma.order.update({
          where: { id: orderId },
          data: { driverId, status: 'DRIVER_ASSIGNED' },
        }),
        prisma.driverProfile.update({
          where: { id: driverId },
          data: { status: DriverStatus.BUSY },
        }),
        prisma.delivery.upsert({
          where: { orderId },
          create: {
            orderId,
            driverId,
            status: 'DRIVER_ASSIGNED',
            pickupLat: 13.0827,
            pickupLng: 80.2707,
            dropoffLat: 13.085,
            dropoffLng: 80.21,
          },
          update: { driverId, status: 'DRIVER_ASSIGNED' },
        }),
        prisma.orderStatusHistory.create({
          data: {
            orderId,
            status: 'DRIVER_ASSIGNED',
            changedBy: 'ADMIN_MANUAL_ASSIGN',
            notes: `Manually assigned to ${driver.user.name}`,
          },
        }),
      ]);
      return res.json({ success: true, message: `Driver ${driver.user.name} assigned manually.` });
    } else {
      const success = await assignDriverToOrder(orderId);
      if (success) {
        return res.json({ success: true, message: 'Auto-assignment engine successfully assigned driver.' });
      } else {
        return res.status(400).json({ success: false, error: 'No online driver available for auto assignment.' });
      }
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delivery Zones CRUD
export const getDeliveryZones = async (req: AuthRequest, res: Response) => {
  try {
    const zones = await prisma.deliveryZone.findMany({
      include: { _count: { select: { vendors: true, driverProfiles: true, orders: true } } },
    });
    res.json({ success: true, data: zones });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createDeliveryZone = async (req: AuthRequest, res: Response) => {
  try {
    const { name, city, code, fallbackTimeMinutes } = req.body;

    const zone = await prisma.deliveryZone.create({
      data: {
        name,
        city: city || 'Chennai',
        code: code || name.slice(0, 2).toUpperCase() + Math.floor(Math.random() * 90 + 10),
        fallbackTimeMinutes: fallbackTimeMinutes ? parseInt(fallbackTimeMinutes) : 15,
      },
    });

    res.status(201).json({ success: true, data: zone });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};
