import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    name: z.ZodString;
    phone: z.ZodString;
    role: z.ZodEnum<["CUSTOMER", "VENDOR", "DRIVER"]>;
    storeName: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    vehicleType: z.ZodOptional<z.ZodString>;
    vehicleNumber: z.ZodOptional<z.ZodString>;
    licenseNumber: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    name: string;
    phone: string;
    role: "CUSTOMER" | "VENDOR" | "DRIVER";
    storeName?: string | undefined;
    address?: string | undefined;
    vehicleType?: string | undefined;
    vehicleNumber?: string | undefined;
    licenseNumber?: string | undefined;
}, {
    email: string;
    password: string;
    name: string;
    phone: string;
    role: "CUSTOMER" | "VENDOR" | "DRIVER";
    storeName?: string | undefined;
    address?: string | undefined;
    vehicleType?: string | undefined;
    vehicleNumber?: string | undefined;
    licenseNumber?: string | undefined;
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const productCreateSchema: z.ZodObject<{
    categoryId: z.ZodUnion<[z.ZodString, z.ZodString]>;
    name: z.ZodString;
    description: z.ZodString;
    price: z.ZodNumber;
    discount: z.ZodDefault<z.ZodNumber>;
    stock: z.ZodDefault<z.ZodNumber>;
    unit: z.ZodDefault<z.ZodString>;
    images: z.ZodArray<z.ZodString, "many">;
    isAvailable: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    categoryId: string;
    description: string;
    price: number;
    discount: number;
    stock: number;
    unit: string;
    images: string[];
    isAvailable: boolean;
}, {
    name: string;
    categoryId: string;
    description: string;
    price: number;
    images: string[];
    discount?: number | undefined;
    stock?: number | undefined;
    unit?: string | undefined;
    isAvailable?: boolean | undefined;
}>;
export declare const productUpdateSchema: z.ZodObject<{
    categoryId: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodString]>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    price: z.ZodOptional<z.ZodNumber>;
    discount: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    stock: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    unit: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    isAvailable: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    categoryId?: string | undefined;
    description?: string | undefined;
    price?: number | undefined;
    discount?: number | undefined;
    stock?: number | undefined;
    unit?: string | undefined;
    images?: string[] | undefined;
    isAvailable?: boolean | undefined;
}, {
    name?: string | undefined;
    categoryId?: string | undefined;
    description?: string | undefined;
    price?: number | undefined;
    discount?: number | undefined;
    stock?: number | undefined;
    unit?: string | undefined;
    images?: string[] | undefined;
    isAvailable?: boolean | undefined;
}>;
export declare const cartItemSchema: z.ZodObject<{
    productId: z.ZodString;
    quantity: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    productId: string;
    quantity: number;
}, {
    productId: string;
    quantity: number;
}>;
export declare const checkoutSchema: z.ZodObject<{
    deliveryAddress: z.ZodString;
    customerPhone: z.ZodString;
    paymentMethod: z.ZodDefault<z.ZodEnum<["COD", "ONLINE"]>>;
    notes: z.ZodOptional<z.ZodString>;
    zoneId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    deliveryAddress: string;
    customerPhone: string;
    paymentMethod: "ONLINE" | "COD";
    notes?: string | undefined;
    zoneId?: string | undefined;
}, {
    deliveryAddress: string;
    customerPhone: string;
    paymentMethod?: "ONLINE" | "COD" | undefined;
    notes?: string | undefined;
    zoneId?: string | undefined;
}>;
export declare const orderStatusUpdateSchema: z.ZodObject<{
    status: z.ZodEnum<["ORDER_PLACED", "VENDOR_ACCEPTED", "PREPARING", "READY_FOR_PICKUP", "DRIVER_ASSIGNED", "PICKED_UP", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "ORDER_PLACED" | "VENDOR_ACCEPTED" | "PREPARING" | "READY_FOR_PICKUP" | "DRIVER_ASSIGNED" | "PICKED_UP" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
    notes?: string | undefined;
}, {
    status: "ORDER_PLACED" | "VENDOR_ACCEPTED" | "PREPARING" | "READY_FOR_PICKUP" | "DRIVER_ASSIGNED" | "PICKED_UP" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
    notes?: string | undefined;
}>;
export declare const deliveryStatusUpdateSchema: z.ZodObject<{
    status: z.ZodEnum<["DRIVER_ASSIGNED", "DRIVER_ACCEPTED", "GOING_TO_VENDOR", "ARRIVED_AT_VENDOR", "PICKED_UP", "GOING_TO_CUSTOMER", "DELIVERED", "CANCELLED"]>;
}, "strip", z.ZodTypeAny, {
    status: "DRIVER_ASSIGNED" | "PICKED_UP" | "DELIVERED" | "CANCELLED" | "DRIVER_ACCEPTED" | "GOING_TO_VENDOR" | "ARRIVED_AT_VENDOR" | "GOING_TO_CUSTOMER";
}, {
    status: "DRIVER_ASSIGNED" | "PICKED_UP" | "DELIVERED" | "CANCELLED" | "DRIVER_ACCEPTED" | "GOING_TO_VENDOR" | "ARRIVED_AT_VENDOR" | "GOING_TO_CUSTOMER";
}>;
export declare const driverStatusSchema: z.ZodObject<{
    status: z.ZodEnum<["OFFLINE", "ONLINE", "BUSY"]>;
    currentLat: z.ZodOptional<z.ZodNumber>;
    currentLng: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    status: "OFFLINE" | "ONLINE" | "BUSY";
    currentLat?: number | undefined;
    currentLng?: number | undefined;
}, {
    status: "OFFLINE" | "ONLINE" | "BUSY";
    currentLat?: number | undefined;
    currentLng?: number | undefined;
}>;
