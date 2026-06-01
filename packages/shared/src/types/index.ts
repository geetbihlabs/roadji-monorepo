// Roadji Shared Types

export type UserRole = 'CUSTOMER' | 'HOST' | 'ADMIN';

export type VehicleStatus = 'active' | 'inactive' | 'maintenance';
export type BookingStatus = 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface User {
  _id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
}

export interface Vehicle {
  _id: string;
  hostId: string;
  title: string;
  category: 'car' | 'bike' | 'scooter' | 'auto';
  brand: string;
  model: string;
  year: number;
  registrationNumber: string;
  images: string[];
  pricePerDay: number;
  pricePerHour?: number;
  location: {
    city: string;
    area: string;
    address: string;
    coordinates?: { lat: number; lng: number };
  };
  features: string[];
  status: VehicleStatus;
  rating?: number;
  totalBookings: number;
  createdAt: Date;
}

export interface Booking {
  _id: string;
  vehicleId: string;
  customerId: string;
  hostId: string;
  startDate: Date;
  endDate: Date;
  startTime: string;
  endTime: string;
  pickupLocation: string;
  dropLocation?: string;
  totalDays: number;
  basePrice: number;
  platformFee: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
}

export interface Earning {
  _id: string;
  hostId: string;
  bookingId: string;
  grossAmount: number;
  platformFee: number;
  taxAmount: number;
  netAmount: number;
  status: 'pending' | 'credited' | 'withdrawn';
  createdAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: { field: string; message: string }[];
}
