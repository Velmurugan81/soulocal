import { PrismaClient, Role, DriverStatus, OrderStatus, DeliveryStatus, PaymentMethod, PaymentStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for SOULocal...');

  // Clean existing tables safely
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.product.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.driverProfile.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.customerProfile.deleteMany();
  await prisma.deliveryZone.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);
  const adminPasswordHash = await bcrypt.hash('admin123', 10);

  // 1. Create Delivery Zones in Chennai
  console.log('📍 Creating Delivery Zones...');
  const annaNagarZone = await prisma.deliveryZone.create({
    data: {
      id: 'zone-anna-nagar',
      name: 'Anna Nagar',
      city: 'Chennai',
      code: 'AN01',
      fallbackTimeMinutes: 15,
    },
  });

  const tNagarZone = await prisma.deliveryZone.create({
    data: {
      id: 'zone-t-nagar',
      name: 'T Nagar',
      city: 'Chennai',
      code: 'TN02',
      fallbackTimeMinutes: 15,
    },
  });

  const adyarZone = await prisma.deliveryZone.create({
    data: {
      id: 'zone-adyar',
      name: 'Adyar',
      city: 'Chennai',
      code: 'AD03',
      fallbackTimeMinutes: 15,
    },
  });

  const velacheryZone = await prisma.deliveryZone.create({
    data: {
      id: 'zone-velachery',
      name: 'Velachery',
      city: 'Chennai',
      code: 'VL04',
      fallbackTimeMinutes: 15,
    },
  });

  const centralZone = await prisma.deliveryZone.create({
    data: {
      id: 'zone-chennai-central',
      name: 'Chennai Central',
      city: 'Chennai',
      code: 'CC05',
      fallbackTimeMinutes: 15,
    },
  });

  // 2. Create Admin User
  console.log('👑 Creating Admin User...');
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@soulocal.com',
      passwordHash: adminPasswordHash,
      name: 'SOULocal Platform Admin',
      role: Role.ADMIN,
      phone: '+919876543210',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    },
  });

  // 3. Create Product Categories
  console.log('🏷️ Creating Product Categories...');
  const categoriesData = [
    {
      name: 'Dairy & Eggs',
      slug: 'dairy-eggs',
      description: 'Farm-fresh milk, butter, cheese, ghee, and organic eggs.',
      image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Bakery & Snacks',
      slug: 'bakery-snacks',
      description: 'Artisanal breads, cookies, cakes, chips, and savory snacks.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Rice & Staples',
      slug: 'rice-staples',
      description: 'Premium Ponni rice, Basmati, dals, flour, spices, and pulses.',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Fresh Vegetables',
      slug: 'vegetables',
      description: 'Organically grown, handpicked daily local vegetables.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Fresh Fruits',
      slug: 'fruits',
      description: 'Juicy seasonal fruits directly from orchards.',
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Beverages',
      slug: 'beverages',
      description: 'Cold pressed juices, herbal teas, coffee, and tender coconut.',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400',
    },
  ];

  const categoriesMap: Record<string, any> = {};
  for (const cat of categoriesData) {
    const created = await prisma.productCategory.create({ data: cat });
    categoriesMap[cat.slug] = created;
  }

  // 4. Create Vendors
  console.log('🏪 Creating Vendors...');
  const vendorUsersData = [
    {
      email: 'freshmart@soulocal.com',
      name: 'Rajesh Kumar',
      phone: '+919811122233',
      storeName: 'Local Fresh Mart',
      slug: 'local-fresh-mart',
      description: 'Your neighborhood hub for fresh dairy, fruits & daily essentials.',
      address: '24, 2nd Avenue, Anna Nagar, Chennai',
      lat: 13.085,
      lng: 80.21,
      zoneId: annaNagarZone.id,
      logo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=200',
      banner: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    },
    {
      email: 'superstore@soulocal.com',
      name: 'Priya Sundaram',
      phone: '+919822233344',
      storeName: 'Chennai Super Store',
      slug: 'chennai-super-store',
      description: 'Hyperlocal megastore providing premium groceries, staples & bakery items.',
      address: '15, Usman Road, T Nagar, Chennai',
      lat: 13.0418,
      lng: 80.2341,
      zoneId: tNagarZone.id,
      logo: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=200',
      banner: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=800',
    },
    {
      email: 'dailyneeds@soulocal.com',
      name: 'Venkatesh R',
      phone: '+919833344455',
      storeName: 'Daily Needs Express',
      slug: 'daily-needs-express',
      description: 'Fast 15-minute delivery for urgent kitchen ingredients and snacks.',
      address: '88, LB Road, Adyar, Chennai',
      lat: 13.0012,
      lng: 80.2565,
      zoneId: adyarZone.id,
      logo: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&q=80&w=200',
      banner: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    },
    {
      email: 'freshbasket@soulocal.com',
      name: 'Ananya Ramesh',
      phone: '+919844455566',
      storeName: 'Fresh Basket Organics',
      slug: 'fresh-basket-organics',
      description: '100% certified organic farm vegetables, hydroponic greens & cold juices.',
      address: '42, 100 Feet Road, Velachery, Chennai',
      lat: 12.9756,
      lng: 80.2212,
      zoneId: velacheryZone.id,
      logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200',
      banner: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const vendorsList: any[] = [];
  for (const v of vendorUsersData) {
    const user = await prisma.user.create({
      data: {
        email: v.email,
        passwordHash,
        name: v.name,
        phone: v.phone,
        role: Role.VENDOR,
        avatarUrl: v.logo,
      },
    });

    const vendor = await prisma.vendor.create({
      data: {
        userId: user.id,
        storeName: v.storeName,
        slug: v.slug,
        description: v.description,
        logo: v.logo,
        banner: v.banner,
        address: v.address,
        lat: v.lat,
        lng: v.lng,
        zoneId: v.zoneId,
        rating: 4.8 + Math.random() * 0.2,
        isApproved: true,
        isActive: true,
      },
    });
    vendorsList.push(vendor);
  }

  // 5. Create Products & Inventory
  console.log('📦 Creating Products & Inventory...');
  const productsSeed = [
    // Local Fresh Mart Products
    {
      vendorIndex: 0,
      categorySlug: 'dairy-eggs',
      name: 'Aavin Premium Whole Milk',
      description: 'Pasteurized fresh cow milk, 500ml pouch.',
      price: 32,
      discount: 0,
      stock: 120,
      unit: '500 ml',
      images: JSON.stringify(['https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 0,
      categorySlug: 'dairy-eggs',
      name: 'Farm Fresh Organic Eggs (Pack of 6)',
      description: 'High-protein, cruelty-free brown eggs.',
      price: 55,
      discount: 5,
      stock: 80,
      unit: 'pack',
      images: JSON.stringify(['https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 0,
      categorySlug: 'fruits',
      name: 'Fresh Alphonso Mangoes (1 kg)',
      description: 'Naturally ripened sweet Ratnagiri Alphonso mangoes.',
      price: 240,
      discount: 10,
      stock: 45,
      unit: 'kg',
      images: JSON.stringify(['https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 0,
      categorySlug: 'vegetables',
      name: 'Country Tomatoes (1 kg)',
      description: 'Tangy and juicy organic country tomatoes.',
      price: 38,
      discount: 0,
      stock: 90,
      unit: 'kg',
      images: JSON.stringify(['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400']),
    },

    // Chennai Super Store Products
    {
      vendorIndex: 1,
      categorySlug: 'rice-staples',
      name: 'Heritage Ponni Boiled Rice (5 kg)',
      description: 'Aromatic, light and soft boiled rice staple from Tanjore.',
      price: 320,
      discount: 8,
      stock: 60,
      unit: 'bag',
      images: JSON.stringify(['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 1,
      categorySlug: 'rice-staples',
      name: 'Organic Toor Dal (1 kg)',
      description: 'Unpolished protein-rich yellow pigeon peas.',
      price: 165,
      discount: 5,
      stock: 75,
      unit: 'kg',
      images: JSON.stringify(['https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 1,
      categorySlug: 'bakery-snacks',
      name: 'Madras Filter Coffee Biscuit (200g)',
      description: 'Crispy crunchy butter biscuits infused with real chicory roast.',
      price: 60,
      discount: 0,
      stock: 150,
      unit: 'pack',
      images: JSON.stringify(['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400']),
    },

    // Daily Needs Express
    {
      vendorIndex: 2,
      categorySlug: 'bakery-snacks',
      name: 'Multigrain Brown Bread (400g)',
      description: 'Whole wheat artisan brown bread enriched with flax seeds.',
      price: 48,
      discount: 0,
      stock: 40,
      unit: 'loaf',
      images: JSON.stringify(['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 2,
      categorySlug: 'beverages',
      name: 'Tender Coconut Water (Pack of 2)',
      description: 'Naturally hydrating sweet coconut water, freshly harvested.',
      price: 90,
      discount: 10,
      stock: 65,
      unit: 'pack',
      images: JSON.stringify(['https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&q=80&w=400']),
    },

    // Fresh Basket Organics
    {
      vendorIndex: 3,
      categorySlug: 'vegetables',
      name: 'Hydroponic English Spinach (250g)',
      description: 'Clean, pesticide-free crispy spinach leaves.',
      price: 45,
      discount: 0,
      stock: 35,
      unit: 'pack',
      images: JSON.stringify(['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400']),
    },
    {
      vendorIndex: 3,
      categorySlug: 'fruits',
      name: 'Organic Cavendish Bananas (1 dozen)',
      description: 'Naturally sweetened potassium rich yellow bananas.',
      price: 65,
      discount: 5,
      stock: 80,
      unit: 'dozen',
      images: JSON.stringify(['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=400']),
    },
  ];

  const createdProducts: any[] = [];
  for (const p of productsSeed) {
    const vendor = vendorsList[p.vendorIndex];
    const category = categoriesMap[p.categorySlug];
    const finalPrice = Math.round(p.price * (1 - p.discount / 100));

    const product = await prisma.product.create({
      data: {
        vendorId: vendor.id,
        categoryId: category.id,
        name: p.name,
        description: p.description,
        price: p.price,
        discount: p.discount,
        finalPrice,
        stock: p.stock,
        unit: p.unit,
        images: p.images,
        isAvailable: true,
      },
    });

    await prisma.inventory.create({
      data: {
        productId: product.id,
        quantity: p.stock,
        lowStockThreshold: 10,
      },
    });

    createdProducts.push(product);
  }

  // 6. Create Demo Drivers
  console.log('🚚 Creating Demo Drivers...');
  const driversSeed = [
    {
      email: 'driver.karthik@soulocal.com',
      name: 'Karthik Subramanian',
      phone: '+919911100001',
      vehicleType: 'Electric Scooter (TVS iQube)',
      vehicleNumber: 'TN-07-BW-1234',
      licenseNumber: 'TN07202100881',
      status: DriverStatus.ONLINE,
      zoneId: annaNagarZone.id,
      lat: 13.084,
      lng: 80.212,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    },
    {
      email: 'driver.suresh@soulocal.com',
      name: 'Suresh Kumar',
      phone: '+919911100002',
      vehicleType: 'Motorcycle (Hero Splendor)',
      vehicleNumber: 'TN-09-CX-5678',
      licenseNumber: 'TN09201900442',
      status: DriverStatus.BUSY,
      zoneId: tNagarZone.id,
      lat: 13.042,
      lng: 80.235,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    },
    {
      email: 'driver.vijay@soulocal.com',
      name: 'Vijay Prakash',
      phone: '+919911100003',
      vehicleType: 'Ather 450X Electric',
      vehicleNumber: 'TN-10-AZ-9988',
      licenseNumber: 'TN10202200115',
      status: DriverStatus.ONLINE,
      zoneId: adyarZone.id,
      lat: 13.002,
      lng: 80.257,
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    },
    {
      email: 'driver.dinesh@soulocal.com',
      name: 'Dinesh Babu',
      phone: '+919911100004',
      vehicleType: 'Delivery Van (Tata Ace)',
      vehicleNumber: 'TN-22-BY-4433',
      licenseNumber: 'TN22201800993',
      status: DriverStatus.ONLINE,
      zoneId: velacheryZone.id,
      lat: 12.976,
      lng: 80.222,
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200',
    },
    {
      email: 'driver.ramesh@soulocal.com',
      name: 'Ramesh Naidu',
      phone: '+919911100005',
      vehicleType: 'Scooter (Honda Activa 6G)',
      vehicleNumber: 'TN-01-EK-7711',
      licenseNumber: 'TN01202000552',
      status: DriverStatus.OFFLINE,
      zoneId: centralZone.id,
      lat: 13.082,
      lng: 80.271,
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    },
  ];

  const createdDrivers: any[] = [];
  for (const d of driversSeed) {
    const user = await prisma.user.create({
      data: {
        email: d.email,
        passwordHash,
        name: d.name,
        phone: d.phone,
        role: Role.DRIVER,
        avatarUrl: d.avatar,
      },
    });

    const driver = await prisma.driverProfile.create({
      data: {
        userId: user.id,
        vehicleType: d.vehicleType,
        vehicleNumber: d.vehicleNumber,
        licenseNumber: d.licenseNumber,
        status: d.status,
        zoneId: d.zoneId,
        currentLat: d.lat,
        currentLng: d.lng,
        totalDeliveries: Math.floor(Math.random() * 80) + 20,
        rating: 4.85,
        isApproved: true,
      },
    });
    createdDrivers.push(driver);
  }

  // 7. Create Demo Customers
  console.log('👤 Creating Demo Customers...');
  const customersSeed = [
    { email: 'customer.deepak@soulocal.com', name: 'Deepak V', phone: '+919711100001', address: 'Block 4, 3rd Main Road, Anna Nagar, Chennai' },
    { email: 'customer.meena@soulocal.com', name: 'Meena Sundar', phone: '+919711100002', address: '12, North Boag Road, T Nagar, Chennai' },
    { email: 'customer.arun@soulocal.com', name: 'Arun Kumar', phone: '+919711100003', address: '45, Gandhi Nagar, Adyar, Chennai' },
    { email: 'customer.swetha@soulocal.com', name: 'Swetha Nathan', phone: '+919711100004', address: '102, Baby Nagar, Velachery, Chennai' },
    { email: 'customer.siddharth@soulocal.com', name: 'Siddharth R', phone: '+919711100005', address: '7, Poonamallee High Rd, Chennai Central, Chennai' },
  ];

  const createdCustomers: any[] = [];
  for (const c of customersSeed) {
    const user = await prisma.user.create({
      data: {
        email: c.email,
        passwordHash,
        name: c.name,
        phone: c.phone,
        role: Role.CUSTOMER,
      },
    });

    const profile = await prisma.customerProfile.create({
      data: {
        userId: user.id,
        defaultAddress: c.address,
        lat: 13.0827 + (Math.random() - 0.5) * 0.05,
        lng: 80.2707 + (Math.random() - 0.5) * 0.05,
      },
    });
    createdCustomers.push(profile);
  }

  // 8. Create Demo Orders & Deliveries
  console.log('🧾 Creating Sample Orders & Active Deliveries...');
  
  // Active Order 1: OUT_FOR_DELIVERY (Anna Nagar)
  const order1Vendor = vendorsList[0]; // Local Fresh Mart
  const order1Customer = createdCustomers[0]; // Deepak
  const order1Driver = createdDrivers[0]; // Karthik

  const p1 = createdProducts[0]; // Milk
  const p2 = createdProducts[2]; // Mangoes

  const order1Subtotal = p1.finalPrice * 2 + p2.finalPrice * 1;
  const order1Total = order1Subtotal + 30;

  const activeOrder1 = await prisma.order.create({
    data: {
      orderNumber: 'SL-2026-8801',
      customerId: order1Customer.id,
      vendorId: order1Vendor.id,
      driverId: order1Driver.id,
      status: OrderStatus.OUT_FOR_DELIVERY,
      subtotal: order1Subtotal,
      deliveryFee: 30.0,
      discount: 0,
      total: order1Total,
      paymentMethod: PaymentMethod.COD,
      paymentStatus: PaymentStatus.PENDING,
      deliveryAddress: order1Customer.defaultAddress || 'Anna Nagar, Chennai',
      deliveryZoneId: annaNagarZone.id,
      customerPhone: '+919711100001',
      notes: 'Please ring doorbell upon arrival.',
      estimatedDeliveryTime: new Date(Date.now() + 15 * 60 * 1000),
      items: {
        create: [
          { productId: p1.id, productName: p1.name, unitPrice: p1.finalPrice, quantity: 2, totalPrice: p1.finalPrice * 2 },
          { productId: p2.id, productName: p2.name, unitPrice: p2.finalPrice, quantity: 1, totalPrice: p2.finalPrice * 1 },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.ORDER_PLACED, changedBy: 'CUSTOMER', notes: 'Order submitted' },
          { status: OrderStatus.VENDOR_ACCEPTED, changedBy: 'VENDOR', notes: 'Store accepted order' },
          { status: OrderStatus.PREPARING, changedBy: 'VENDOR', notes: 'Packing items' },
          { status: OrderStatus.READY_FOR_PICKUP, changedBy: 'VENDOR', notes: 'Package on dispatch counter' },
          { status: OrderStatus.DRIVER_ASSIGNED, changedBy: 'SYSTEM', notes: 'Assigned to driver Karthik' },
          { status: OrderStatus.OUT_FOR_DELIVERY, changedBy: 'DRIVER', notes: 'En route to customer address' },
        ],
      },
      delivery: {
        create: {
          driverId: order1Driver.id,
          status: DeliveryStatus.GOING_TO_CUSTOMER,
          pickupLat: order1Vendor.lat,
          pickupLng: order1Vendor.lng,
          dropoffLat: order1Customer.lat || 13.085,
          dropoffLng: order1Customer.lng || 80.21,
          zoneId: annaNagarZone.id,
          distanceKm: 2.8,
          durationMinutes: 12,
          acceptedAt: new Date(Date.now() - 20 * 60 * 1000),
          pickedUpAt: new Date(Date.now() - 8 * 60 * 1000),
        },
      },
    },
  });

  // Historical Delivered Order
  const p3 = createdProducts[4]; // Ponni Rice
  const p4 = createdProducts[6]; // Biscuit
  const order2Subtotal = p3.finalPrice * 1 + p4.finalPrice * 2;
  const order2Total = order2Subtotal + 30;

  await prisma.order.create({
    data: {
      orderNumber: 'SL-2026-8802',
      customerId: createdCustomers[1].id,
      vendorId: vendorsList[1].id,
      driverId: createdDrivers[1].id,
      status: OrderStatus.DELIVERED,
      subtotal: order2Subtotal,
      deliveryFee: 30.0,
      discount: 0,
      total: order2Total,
      paymentMethod: PaymentMethod.COD,
      paymentStatus: PaymentStatus.PAID,
      deliveryAddress: createdCustomers[1].defaultAddress || 'T Nagar, Chennai',
      deliveryZoneId: tNagarZone.id,
      customerPhone: '+919711100002',
      createdAt: new Date(Date.now() - 2 * 3600 * 1000),
      items: {
        create: [
          { productId: p3.id, productName: p3.name, unitPrice: p3.finalPrice, quantity: 1, totalPrice: p3.finalPrice },
          { productId: p4.id, productName: p4.name, unitPrice: p4.finalPrice, quantity: 2, totalPrice: p4.finalPrice * 2 },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.ORDER_PLACED, changedBy: 'CUSTOMER' },
          { status: OrderStatus.DELIVERED, changedBy: 'DRIVER', notes: 'Handed to customer' },
        ],
      },
    },
  });

  // 9. Create Sample Notifications
  console.log('🔔 Creating Initial Notifications...');
  await prisma.notification.createMany({
    data: [
      {
        userId: adminUser.id,
        title: 'System Operational',
        message: 'SOULocal hyperlocal platform initialized in Chennai zone cluster.',
        type: 'SYSTEM',
      },
      {
        userId: order1Customer.userId,
        title: 'Out For Delivery! 🚚',
        message: 'Driver Karthik is en route with your fresh groceries from Local Fresh Mart.',
        type: 'DELIVERY',
      },
    ],
  });

  console.log('✅ Seeding completed successfully!');
  console.log('----------------------------------------------------');
  console.log('🔑 DEMO CREDENTIALS FOR ALL ROLES:');
  console.log('----------------------------------------------------');
  console.log('👑 Admin:    admin@soulocal.com / admin123');
  console.log('🏪 Vendor:   freshmart@soulocal.com / password123');
  console.log('🚚 Driver:   driver.karthik@soulocal.com / password123');
  console.log('👤 Customer: customer.deepak@soulocal.com / password123');
  console.log('----------------------------------------------------');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
