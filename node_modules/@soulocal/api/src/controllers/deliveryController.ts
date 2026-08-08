import { Response } from 'express';
import { PrismaClient, OrderStatus, DeliveryStatus, DriverStatus, PaymentStatus } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';

const prisma = new PrismaClient();

// Driver status toggle (OFFLINE, ONLINE, BUSY)
export const toggleDriverStatus = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { status, currentLat, currentLng } = req.body;

    const driver = await prisma.driverProfile.findUnique({ where: { userId } });
    if (!driver) {
      return res.status(404).json({ success: false, error: 'Driver profile not found' });
    }

    const updated = await prisma.driverProfile.update({
      where: { id: driver.id },
      data: {
        status: status as DriverStatus,
        currentLat: currentLat ?? driver.currentLat,
        currentLng: currentLng ?? driver.currentLng,
      },
    });

    res.json({ success: true, message: `Driver status set to ${status}`, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Driver: Get available deliveries in driver's zone
export const getAvailableDeliveries = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const driver = await prisma.driverProfile.findUnique({ where: { userId } });

    if (!driver) {
      return res.status(404).json({ success: false, error: 'Driver profile not found' });
    }

    const orders = await prisma.order.findMany({
      where: {
        status: OrderStatus.READY_FOR_PICKUP,
        driverId: null,
      },
      include: {
        vendor: { select: { id: true, storeName: true, address: true, lat: true, lng: true } },
        customer: { include: { user: { select: { name: true, phone: true } } } },
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: orders });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Driver: Get active & past deliveries
export const getMyDeliveries = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const driver = await prisma.driverProfile.findUnique({ where: { userId } });

    if (!driver) {
      return res.status(404).json({ success: false, error: 'Driver profile not found' });
    }

    const deliveries = await prisma.delivery.findMany({
      where: { driverId: driver.id },
      include: {
        order: {
          include: {
            vendor: { select: { id: true, storeName: true, address: true, phone: true } },
            customer: { include: { user: { select: { name: true, phone: true } } } },
            items: true,
          },
        },
      },
      orderBy: { assignedAt: 'desc' },
    });

    res.json({ success: true, data: deliveries });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Driver: Accept delivery
export const acceptDelivery = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { id: orderId } = req.params;

    const driver = await prisma.driverProfile.findUnique({ where: { userId } });
    if (!driver) return res.status(404).json({ success: false, error: 'Driver profile not found' });

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { vendor: true, customer: true },
    });

    if (!order) return res.status(404).json({ success: false, error: 'Order not found' });

    if (order.driverId && order.driverId !== driver.id) {
      return res.status(400).json({ success: false, error: 'Order already accepted by another driver.' });
    }

    await prisma.$transaction([
      prisma.order.update({
        where: { id: orderId },
        data: {
          driverId: driver.id,
          status: OrderStatus.DRIVER_ASSIGNED,
        },
      }),
      prisma.driverProfile.update({
        where: { id: driver.id },
        data: { status: DriverStatus.BUSY },
      }),
      prisma.delivery.upsert({
        where: { orderId },
        create: {
          orderId,
          driverId: driver.id,
          status: DeliveryStatus.DRIVER_ACCEPTED,
          pickupLat: order.vendor.lat,
          pickupLng: order.vendor.lng,
          dropoffLat: order.customer.lat || 13.0827,
          dropoffLng: order.customer.lng || 80.2707,
          acceptedAt: new Date(),
        },
        update: {
          driverId: driver.id,
          status: DeliveryStatus.DRIVER_ACCEPTED,
          acceptedAt: new Date(),
        },
      }),
      prisma.orderStatusHistory.create({
        data: {
          orderId,
          status: OrderStatus.DRIVER_ASSIGNED,
          changedBy: `DRIVER (${req.user!.name})`,
          notes: 'Driver accepted delivery assignment',
        },
      }),
      prisma.notification.create({
        data: {
          userId: order.customer.userId,
          title: 'Driver Accepted Your Order! 🚴',
          message: `Driver ${req.user!.name} is heading to ${order.vendor.storeName} to pick up your order.`,
          type: 'DELIVERY',
        },
      }),
    ]);

    res.json({ success: true, message: 'Delivery accepted successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Driver: Update Delivery Lifecycle State Machine
export const updateDeliveryStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id: deliveryId } = req.params;
    const { status } = req.body as { status: DeliveryStatus };

    const userId = req.user!.id;
    const driver = await prisma.driverProfile.findUnique({ where: { userId } });

    if (!driver) return res.status(404).json({ success: false, error: 'Driver profile not found' });

    const delivery = await prisma.delivery.findUnique({
      where: { id: deliveryId },
      include: { order: { include: { customer: true, vendor: true } } },
    });

    if (!delivery || delivery.driverId !== driver.id) {
      return res.status(403).json({ success: false, error: 'Delivery not found or unauthorized' });
    }

    // State machine validation
    const currentStatus = delivery.status;
    let mappedOrderStatus: OrderStatus = delivery.order.status;
    let deliveryUpdateData: any = { status };

    if (status === DeliveryStatus.PICKED_UP) {
      if (currentStatus !== DeliveryStatus.DRIVER_ACCEPTED && currentStatus !== DeliveryStatus.GOING_TO_VENDOR && currentStatus !== DeliveryStatus.ARRIVED_AT_VENDOR) {
        return res.status(400).json({ success: false, error: 'Cannot mark PICKED_UP before arriving at vendor.' });
      }
      mappedOrderStatus = OrderStatus.PICKED_UP;
      deliveryUpdateData.pickedUpAt = new Date();
    } else if (status === DeliveryStatus.GOING_TO_CUSTOMER) {
      mappedOrderStatus = OrderStatus.OUT_FOR_DELIVERY;
    } else if (status === DeliveryStatus.DELIVERED) {
      if (currentStatus !== DeliveryStatus.PICKED_UP && currentStatus !== DeliveryStatus.GOING_TO_CUSTOMER) {
        return res.status(400).json({ success: false, error: 'Cannot mark DELIVERED before pickup from vendor.' });
      }
      mappedOrderStatus = OrderStatus.DELIVERED;
      deliveryUpdateData.deliveredAt = new Date();
    }

    await prisma.$transaction(async (tx) => {
      await tx.delivery.update({
        where: { id: deliveryId },
        data: deliveryUpdateData,
      });

      await tx.order.update({
        where: { id: delivery.orderId },
        data: {
          status: mappedOrderStatus,
          paymentStatus: status === DeliveryStatus.DELIVERED ? PaymentStatus.PAID : delivery.order.paymentStatus,
        },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId: delivery.orderId,
          status: mappedOrderStatus,
          changedBy: `DRIVER (${req.user!.name})`,
          notes: `Delivery updated to ${status}`,
        },
      });

      // If delivered, mark driver status ONLINE and update total deliveries count
      if (status === DeliveryStatus.DELIVERED) {
        await tx.driverProfile.update({
          where: { id: driver.id },
          data: {
            status: DriverStatus.ONLINE,
            totalDeliveries: { increment: 1 },
          },
        });
      }

      // Notify customer
      await tx.notification.create({
        data: {
          userId: delivery.order.customer.userId,
          title: `Delivery Update: ${status.replace(/_/g, ' ')}`,
          message: status === DeliveryStatus.DELIVERED
            ? `Your order #${delivery.order.orderNumber} has been delivered! Enjoy your products.`
            : `Your driver is currently ${status.replace(/_/g, ' ').toLowerCase()}.`,
          type: 'DELIVERY',
        },
      });
    });

    res.json({ success: true, message: `Delivery updated to ${status}` });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
