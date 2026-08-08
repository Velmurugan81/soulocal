import { PrismaClient, OrderStatus, DeliveryStatus, DriverStatus } from '@prisma/client';

const prisma = new PrismaClient();

export async function assignDriverToOrder(orderId: string): Promise<boolean> {
  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        vendor: true,
        delivery: true,
      },
    });

    if (!order) return false;

    // Check target zone (order deliveryZoneId or vendor zoneId)
    const targetZoneId = order.deliveryZoneId || order.vendor.zoneId;

    // 1. Look for ONLINE drivers in the same zone
    let availableDrivers = await prisma.driverProfile.findMany({
      where: {
        status: DriverStatus.ONLINE,
        isApproved: true,
        zoneId: targetZoneId || undefined,
      },
      include: {
        user: true,
      },
    });

    // 2. If no drivers in primary zone, fallback to any ONLINE driver
    if (availableDrivers.length === 0) {
      availableDrivers = await prisma.driverProfile.findMany({
        where: {
          status: DriverStatus.ONLINE,
          isApproved: true,
        },
        include: {
          user: true,
        },
      });
    }

    if (availableDrivers.length === 0) {
      console.log(`⚠️ No ONLINE drivers available for order ${order.orderNumber}. Marked WAITING_FOR_DRIVER.`);
      return false;
    }

    // Pick first available driver
    const chosenDriver = availableDrivers[0];

    // Assign driver to order and update status
    await prisma.$transaction([
      prisma.order.update({
        where: { id: orderId },
        data: {
          driverId: chosenDriver.id,
          status: OrderStatus.DRIVER_ASSIGNED,
        },
      }),
      prisma.driverProfile.update({
        where: { id: chosenDriver.id },
        data: { status: DriverStatus.BUSY },
      }),
      prisma.delivery.upsert({
        where: { orderId: orderId },
        create: {
          orderId: orderId,
          driverId: chosenDriver.id,
          status: DeliveryStatus.DRIVER_ASSIGNED,
          pickupLat: order.vendor.lat,
          pickupLng: order.vendor.lng,
          dropoffLat: 13.0827,
          dropoffLng: 80.2707,
          zoneId: targetZoneId || undefined,
        },
        update: {
          driverId: chosenDriver.id,
          status: DeliveryStatus.DRIVER_ASSIGNED,
        },
      }),
      prisma.orderStatusHistory.create({
        data: {
          orderId: orderId,
          status: OrderStatus.DRIVER_ASSIGNED,
          changedBy: 'SYSTEM_ASSIGNMENT_ENGINE',
          notes: `Auto-assigned driver ${chosenDriver.user.name} (${chosenDriver.vehicleType})`,
        },
      }),
      prisma.notification.create({
        data: {
          userId: chosenDriver.userId,
          title: 'New Delivery Assigned! 📦',
          message: `Order #${order.orderNumber} from ${order.vendor.storeName} is ready for pickup.`,
          type: 'DELIVERY',
        },
      }),
    ]);

    console.log(`✅ Successfully assigned driver ${chosenDriver.user.name} to order ${order.orderNumber}`);
    return true;
  } catch (error) {
    console.error('❌ Driver assignment failed:', error);
    return false;
  }
}
