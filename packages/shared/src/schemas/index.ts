import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10).max(10),
  password: z.string().min(6),
  role: z.enum(['CUSTOMER', 'HOST']),
});

export const vehicleSchema = z.object({
  title: z.string().min(5),
  category: z.enum(['car', 'bike', 'scooter', 'auto']),
  brand: z.string().min(1),
  model: z.string().min(1),
  year: z.number().int().min.max(new Date().getFullYear() + 1),
  registrationNumber: z.string().min(5),
  pricePerDay: z.number().positive(),
  pricePerHour: z.number().positive().optional(),
  location: z.object({
    city: z.string(),
    area: z.string(),
    address: z.string(),
    coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  }),
  features: z.array(z.string()),
  images: z.array(z.string().url()),
});

export const bookingSchema = z.object({
  vehicleId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  pickupLocation: z.string(),
});

export const bookingUpdateSchema = z.object({
  status: z.enum(['confirmed', 'cancelled', 'ongoing', 'completed']),
});
