export type UserRole = 'CUSTOMER' | 'VENDOR' | 'DRIVER' | 'ADMIN';
export type DriverStatus = 'OFFLINE' | 'ONLINE' | 'BUSY';
export type OrderStatus = 'ORDER_PLACED' | 'VENDOR_ACCEPTED' | 'PREPARING' | 'READY_FOR_PICKUP' | 'DRIVER_ASSIGNED' | 'PICKED_UP' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';
export type DeliveryStatus = 'DRIVER_ASSIGNED' | 'DRIVER_ACCEPTED' | 'GOING_TO_VENDOR' | 'ARRIVED_AT_VENDOR' | 'PICKED_UP' | 'GOING_TO_CUSTOMER' | 'DELIVERED' | 'CANCELLED';
export type PaymentMethod = 'COD' | 'ONLINE';
export type PaymentStatus = 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
export interface UserDTO {
    id: string;
    email: string;
    phone?: string | null;
    name: string;
    role: UserRole;
    avatarUrl?: string | null;
    isActive: boolean;
    createdAt: string;
}
export interface CustomerProfileDTO {
    id: string;
    userId: string;
    defaultAddress?: string | null;
    lat?: number | null;
    lng?: number | null;
}
export interface DeliveryZoneDTO {
    id: string;
    name: string;
    city: string;
    code: string;
    fallbackTimeMinutes: number;
}
export interface VendorDTO {
    id: string;
    userId: string;
    storeName: string;
    slug: string;
    description?: string | null;
    logo?: string | null;
    banner?: string | null;
    address: string;
    lat: number;
    lng: number;
    zoneId?: string | null;
    rating: number;
    isApproved: boolean;
    isActive: boolean;
}
export interface ProductCategoryDTO {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    image?: string | null;
}
export interface ProductDTO {
    id: string;
    vendorId: string;
    vendorName?: string;
    categoryId: string;
    categoryName?: string;
    name: string;
    description: string;
    price: number;
    discount: number;
    finalPrice: number;
    stock: number;
    unit: string;
    images: string[];
    isAvailable: boolean;
    createdAt: string;
}
export interface CartItemDTO {
    id: string;
    userId: string;
    productId: string;
    product: ProductDTO;
    quantity: number;
}
export interface DriverProfileDTO {
    id: string;
    userId: string;
    driverName?: string;
    driverPhone?: string;
    vehicleType: string;
    vehicleNumber: string;
    licenseNumber: string;
    status: DriverStatus;
    zoneId?: string | null;
    zoneName?: string | null;
    currentLat: number;
    currentLng: number;
    totalDeliveries: number;
    rating: number;
    isApproved: boolean;
}
export interface OrderItemDTO {
    id: string;
    orderId: string;
    productId: string;
    productName: string;
    unitPrice: number;
    quantity: number;
    totalPrice: number;
}
export interface OrderStatusHistoryDTO {
    id: string;
    orderId: string;
    status: OrderStatus;
    changedBy: string;
    timestamp: string;
    notes?: string | null;
}
export interface DeliveryDTO {
    id: string;
    orderId: string;
    driverId?: string | null;
    driverName?: string | null;
    driverPhone?: string | null;
    vehicleNumber?: string | null;
    status: DeliveryStatus;
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    zoneId?: string | null;
    distanceKm: number;
    durationMinutes: number;
    assignedAt: string;
    acceptedAt?: string | null;
    pickedUpAt?: string | null;
    deliveredAt?: string | null;
}
export interface OrderDTO {
    id: string;
    orderNumber: string;
    customerId: string;
    customerName?: string;
    vendorId: string;
    vendorName?: string;
    vendorAddress?: string;
    driverId?: string | null;
    driverName?: string | null;
    status: OrderStatus;
    subtotal: number;
    deliveryFee: number;
    discount: number;
    total: number;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    deliveryAddress: string;
    customerPhone: string;
    notes?: string | null;
    estimatedDeliveryTime?: string | null;
    createdAt: string;
    items: OrderItemDTO[];
    statusHistory?: OrderStatusHistoryDTO[];
    delivery?: DeliveryDTO | null;
}
export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
    error?: string;
}
export interface DashboardStats {
    totalCustomers?: number;
    totalVendors?: number;
    totalDrivers?: number;
    totalProducts?: number;
    activeProducts?: number;
    outOfStockProducts?: number;
    todayOrders?: number;
    pendingOrders?: number;
    activeDeliveries?: number;
    completedOrders?: number;
    cancelledOrders?: number;
    todayRevenue?: number;
    totalRevenue?: number;
    salesByDay?: Array<{
        date: string;
        sales: number;
        count: number;
    }>;
}
