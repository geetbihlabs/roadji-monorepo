# Roadji Agent Instructions

> This is the single source of truth for all development on Roadji. Read this first, then check `CLAUDE.md` for project context.

---

## 1. Project Overview

### What is Roadji?

Roadji is a vehicle rental platform targeting the Indian market, with a focus on Agartala, Tripura. It connects vehicle owners (Hosts) with customers who need short-term rentals. The platform operates across three separate portals.

### Three Portals

| Portal | Directory | Port | Users | Pages |
|---|---|---|---|---|
| Customer Portal | `frontend/` | 3000 | End customers browsing/renting | 9 |
| Host Dashboard | `host/` | 3002 | Vehicle owners listing/managing | 6 |
| Admin Panel | `admin/` | 3003 | Platform administrators | 6 |

### Current Development Phase

**Phase 0 (current):** Setup files — CLAUDE.md, init.sh, ROADJI_INSTRUCTIONS.md, custom skills.

**Upcoming phases:** Backend API → Customer Portal → Host Dashboard → Admin Panel → Integration.

---

## 2. Architecture

### Monorepo Structure

```
Roadji/
├── backend/           # NestJS REST API (port 3001)
├── frontend/          # Next.js customer portal (port 3000)
├── host/              # Next.js host dashboard (port 3002)
├── admin/             # Next.js admin panel (port 3003)
├── packages/
│   └── shared/        # @roadji/shared: types, Zod schemas, CSS tokens
├── docs/              # Documentation
└── .claude/skills/    # Custom Roadji skills
```

### API Gateway Pattern

All portals communicate exclusively with the backend API:
- Customer → `http://localhost:3001/api/...`
- Host → `http://localhost:3001/api/...`
- Admin → `http://localhost:3001/api/...`

### Auth Flow

1. User registers/logs in via `POST /api/auth/login` or `POST /api/auth/register`
2. Backend returns `{ accessToken, user }`
3. Frontend stores token in `localStorage` (or cookies for SSR)
4. All subsequent requests include `Authorization: Bearer <token>`
5. Role guards (`@Roles('CUSTOMER' | 'HOST' | 'ADMIN')`) enforce access

### Database Collections

| Collection | Key Fields |
|---|---|
| `users` | email, password (bcrypt), name, phone, role, avatar |
| `vehicles` | hostId, title, category, pricePerDay, location, images, status |
| `bookings` | vehicleId, customerId, hostId, dates, pricing, status, payment |
| `earnings` | hostId, bookingId, grossAmount, platformFee, netAmount, status |

---

## 3. Tech Stack Reference

### Frontend Dependencies

| Package | Version | Purpose |
|---|---|---|
| `next` | ^15.1.4 | React framework (App Router) |
| `react` / `react-dom` | ^19.0.0 | UI library |
| `typescript` | ^5.7.2 | Type safety |
| `tailwindcss` | ^3.4.17 | Styling |
| `zod` | ^3.24.1 | Runtime validation |
| `react-hook-form` | ^7.54.2 | Form management |
| `zustand` | ^5.0.2 | State management |
| `gsap` | ^3.12.7 | Hero/scroll animations |
| `lenis` | ^1.1.20 | Smooth scroll |
| `framer-motion` | ^11.15.0 | UI motion |
| `lucide-react` | ^0.468.0 | Icons |
| `axios` | ^1.7.9 | HTTP client |
| `date-fns` | ^4.1.0 | Date formatting |
| `recharts` | ^2.15.0 | Charts (host/admin) |
| `shadcn/ui` (via @radix-ui/*) | latest | Base UI components |

### Backend Dependencies

| Package | Version | Purpose |
|---|---|---|
| `@nestjs/common` | ^11.0.8 | NestJS framework |
| `@nestjs/mongoose` | ^11.0.0 | MongoDB ODM |
| `@nestjs/jwt` | ^11.0.0 | JWT utilities |
| `mongoose` | ^8.9.4 | MongoDB driver |
| `passport-jwt` | ^4.0.1 | JWT strategy |
| `bcrypt` | ^5.1.1 | Password hashing |
| `class-validator` | ^0.14.1 | DTO validation |
| `cloudinary` | ^2.5.1 | Image hosting |
| `razorpay` | ^2.9.5 | Payment gateway |

### Fonts

- **Headings:** Sora (Google Fonts, `font-sora`)
- **Body:** DM Sans (Google Fonts, `font-dm-sans`)
- Loaded via `next/font/google` in each portal's `app/layout.tsx`

---

## 4. Design System

### CSS Design Tokens

Tokens are defined in `packages/shared/src/css/tokens.css`.

#### Color Tokens

| Token | Value | Tailwind Usage |
|---|---|---|
| `--primary` | `#16a34a` (green) | `bg-primary`, `text-primary` |
| `--secondary` | `#f59e0b` (amber) | `bg-secondary`, `text-secondary` |
| `--destructive` | `#dc2626` (red) | `bg-destructive` |
| `--accent` | `#e11d48` (rose) | `bg-accent` |
| `--muted` | `#f4f4f5` (gray) | `bg-muted`, `text-muted-foreground` |

#### Radius Tokens

| Token | Value |
|---|---|
| `--radius-sm` | `0.5rem` |
| `--radius` | `0.75rem` (default) |
| `--radius-lg` | `1rem` |
| `--radius-xl` | `1.25rem` |

#### Shadow Tokens

Use Tailwind: `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`

### Component Library

Base components from shadcn/ui: Button, Card, Input, Label, Dialog, DropdownMenu, Select, Tabs, Toast, Avatar, Checkbox, Separator.

Custom components: VehicleCard, BookingForm, Navbar, HostSidebar, AdminSidebar.

### Animation Strategy

| Use Case | Library |
|---|---|
| Hero entrance animations | GSAP (timeline, stagger) |
| Scroll-triggered section reveals | GSAP ScrollTrigger |
| Smooth scrolling | Lenis |
| Page transitions | Framer Motion (AnimatePresence) |
| Modal/Dropdown animations | Framer Motion |
| Hover micro-interactions | Tailwind + Framer Motion variants |

---

## 5. API Reference

**Base URL:** `http://localhost:3001` (local dev) / `NEXT_PUBLIC_API_URL` env var (prod)

**Auth:** `Authorization: Bearer <token>` on all protected endpoints

### Auth Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| POST | `/api/auth/register` | None | Register (CUSTOMER or HOST) |
| POST | `/api/auth/login` | None | Login, returns JWT |
| GET | `/api/auth/profile` | Any authenticated | Get current user |
| PATCH | `/api/auth/profile` | Any authenticated | Update profile |

### Vehicle Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/vehicles` | None | List vehicles (filters: category, city, priceRange) |
| GET | `/api/vehicles/:id` | None | Get vehicle detail |
| POST | `/api/vehicles` | HOST | Create vehicle listing |
| PATCH | `/api/vehicles/:id` | HOST (owner only) | Update vehicle |
| DELETE | `/api/vehicles/:id` | HOST (owner only) | Delete vehicle |
| GET | `/api/vehicles/host/my` | HOST | Get host's vehicles |

### Booking Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| POST | `/api/bookings` | CUSTOMER | Create booking |
| GET | `/api/bookings` | CUSTOMER | Get customer's bookings |
| GET | `/api/bookings/host` | HOST | Get host's bookings |
| PATCH | `/api/bookings/:id/status` | HOST/ADMIN | Update booking status |
| POST | `/api/bookings/:id/cancel` | CUSTOMER | Cancel booking |

### User Endpoints (Admin)

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/users` | ADMIN | List all users |
| GET | `/api/users/:id` | ADMIN | Get user detail |
| PATCH | `/api/users/:id` | ADMIN | Update user role/status |
| DELETE | `/api/users/:id` | ADMIN | Deactivate user |

### Earnings Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/earnings/host` | HOST | Get host earnings |
| GET | `/api/earnings/summary` | HOST | Earnings summary with chart data |
| GET | `/api/earnings/admin` | ADMIN | Platform-wide earnings |

### Request/Response Shape

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: { field: string; message: string }[];
}
```

Errors return HTTP 400 (validation), 401 (unauthorized), 403 (forbidden), 404 (not found), 500 (server error).

---

## 6. Data Models

### User Schema

```typescript
interface User {
  _id: string;
  email: string;
  password: string;           // bcrypt hashed
  name: string;
  phone: string;             // 10-digit Indian mobile
  role: 'CUSTOMER' | 'HOST' | 'ADMIN';
  avatar?: string;            // Cloudinary URL
  isVerified: boolean;        // phone OTP verified
  createdAt: Date;
  updatedAt: Date;
}
```

### Vehicle Schema

```typescript
interface Vehicle {
  _id: string;
  hostId: string;             // ref: User._id
  title: string;              // "Maruti Swift Dzire"
  category: 'car' | 'bike' | 'scooter' | 'auto';
  brand: string;
  model: string;
  year: number;
  registrationNumber: string; // unique
  images: string[];           // Cloudinary URLs, first is cover
  pricePerDay: number;        // in INR
  pricePerHour?: number;
  location: {
    city: string;             // "Agartala"
    area: string;             // "Battal"
    address: string;
    coordinates?: { lat: number; lng: number };
  };
  features: string[];          // ["AC", "Music System", "Power Steering"]
  status: 'active' | 'inactive' | 'maintenance';
  rating?: number;             // 0-5
  totalBookings: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Booking Schema

```typescript
interface Booking {
  _id: string;
  vehicleId: string;
  customerId: string;
  hostId: string;             // denormalized
  startDate: Date;
  endDate: Date;
  startTime: string;          // "10:00"
  endTime: string;
  pickupLocation: string;
  dropLocation?: string;
  totalDays: number;
  basePrice: number;
  platformFee: number;         // 10% of basePrice
  totalPrice: number;         // basePrice + platformFee
  status: 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Earning Schema

```typescript
interface Earning {
  _id: string;
  hostId: string;
  bookingId: string;
  grossAmount: number;
  platformFee: number;        // 10% of grossAmount
  taxAmount: number;           // 0 for now
  netAmount: number;           // grossAmount - platformFee
  status: 'pending' | 'credited' | 'withdrawn';
  createdAt: Date;
}
```

---

## 7. Frontend Conventions

### Component File Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── ui/                 # shadcn/base components (DO NOT EDIT)
│   ├── layout/             # Navbar, Footer, Sidebar
│   ├── vehicle/            # VehicleCard, VehicleGrid, Filters
│   └── booking/            # BookingForm, BookingSummary
├── lib/
│   ├── api.ts              # Axios instance with interceptors
│   ├── auth.ts             # Auth utilities
│   └── utils.ts            # cn(), formatCurrency, etc.
├── store/                  # Zustand stores
│   ├── auth-store.ts       # user, token, login, logout
│   ├── wishlist-store.ts   # wishlist operations
│   └── booking-store.ts     # active booking state
└── types/
    └── index.ts
```

### State Management (Zustand)

```typescript
// stores/auth-store.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterInput) => Promise<void>;
}

// stores/wishlist-store.ts
interface WishlistState {
  items: string[];  // vehicle IDs
  add: (vehicleId: string) => void;
  remove: (vehicleId: string) => void;
  toggle: (vehicleId: string) => void;
  isWishlisted: (vehicleId: string) => boolean;
}
```

### Form Handling (React Hook Form + Zod)

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { vehicleSchema } from '@roadji/shared/schemas';

type VehicleFormData = z.infer<typeof vehicleSchema>;

const { register, handleSubmit, formState: { errors } } = useForm<VehicleFormData>({
  resolver: zodResolver(vehicleSchema),
});
```

### Animation Patterns

GSAP for hero (page-level):
```typescript
'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  const tl = gsap.timeline();
  tl.from('.hero-title', { y: 80, opacity: 0, duration: 1, ease: 'power3.out' })
    .from('.hero-subtitle', { y: 60, opacity: 0, duration: 0.8 }, '-=0.5');
}, []);
```

Framer Motion for UI (component-level):
```typescript
import { motion, AnimatePresence } from 'framer-motion';

<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    />
  )}
</AnimatePresence>
```

---

## 8. Backend Conventions

### NestJS Module Structure

```
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── strategies/jwt.strategy.ts
│   ├── guards/jwt-auth.guard.ts
│   ├── guards/roles.guard.ts
│   ├── decorators/roles.decorator.ts
│   └── dto/login.dto.ts, register.dto.ts
├── users/, vehicles/, bookings/, earnings/, uploads/
```

### Mongoose Schema Pattern

```typescript
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Vehicle {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, enum: ['car', 'bike', 'scooter', 'auto'] })
  category: string;

  @Prop({ type: Number, required: true })
  pricePerDay: number;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ category: 1, status: 1 });
VehicleSchema.index({ hostId: 1 });
VehicleSchema.index({ 'location.city': 1 });
```

### DTO with class-validator

```typescript
import { IsString, IsNumber, IsEnum, IsArray } from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsEnum(['car', 'bike', 'scooter', 'auto'])
  category: string;

  @IsNumber()
  @Min(0)
  pricePerDay: number;

  @IsArray()
  @IsString({ each: true })
  features: string[];
}
```

### Guard Usage

```typescript
@Get()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('HOST')
async getMyVehicles(@CurrentUser() user: Payload) {
  return this.vehiclesService.findByHost(user.sub);
}
```

---

## 9. Workflow

### How to Add a New Page (Customer Portal)

1. Create `src/app/[route]/page.tsx` using Next.js App Router
2. Add Navbar at the top
3. Build page content using Tailwind + shadcn components
4. Add animations via Framer Motion or GSAP

### How to Add a New API Endpoint

1. Create DTO in `src/[module]/dto/` with class-validator decorators
2. Add service method in `src/[module]/[module].service.ts`
3. Add controller endpoint in `src/[module]/[module].controller.ts`
4. Add Zod schema in `packages/shared/src/schemas/index.ts` for frontend parity
5. Add guard if needed (`@UseGuards(JwtAuthGuard, RolesGuard)`)

### How to Add a New Component

1. Place in `src/components/[feature]/` directory
2. Use shadcn base components from `src/components/ui/`
3. Apply Roadji design tokens via Tailwind classes
4. Add Framer Motion animations for entrance/exit

### How to Test the Booking Flow End-to-End

1. Start all 4 services: backend, frontend, host, admin
2. Register a HOST account → add a vehicle
3. Register a CUSTOMER account → browse vehicles → select one
4. Complete 3-step booking form → verify Razorpay flow
5. Host confirms booking → marks complete
6. Customer sees status updates → rates vehicle on completion

### Deployment

| Portal | Build | Deploy |
|---|---|---|
| Backend | `pnpm run build` | Vercel Functions (Fluid Compute) |
| Frontend | `pnpm run build` | Vercel |
| Host | `pnpm run build` | Vercel |
| Admin | `pnpm run build` | Vercel |

---

## 10. Key Files & Locations

| What | Where |
|---|---|
| Design prototype | `/tmp/design_extract/roadji/` |
| Full roadmap | `docs/roadji-plan.md` |
| Design specs | `docs/superpowers/specs/` |
| Implementation plans | `docs/superpowers/plans/` |
| Agent guide (this file) | `docs/ROADJI_INSTRUCTIONS.md` |
| Custom skills | `.claude/skills/` |
| Design tokens | `packages/shared/src/css/tokens.css` |
| Shared types | `packages/shared/src/types/index.ts` |
| Shared Zod schemas | `packages/shared/src/schemas/index.ts` |
| Global rules | `~/.claude/CLAUDE.md` |
| Project context | `CLAUDE.md` |
| Scaffold script | `init.sh` |

---

## 11. Troubleshooting

### MongoDB Connection Problems

```bash
# Check if MongoDB is running
pgrep -a mongod

# Test connection
mongosh "mongodb://localhost:27017/roadji" --eval "db.runCommand({ ping: 1 })"
```

### Port Conflicts

```bash
# Check what's using a port
lsof -i :3000
lsof -i :3001
lsof -i :3002
lsof -i :3003

# Kill a process on a port
kill $(lsof -t -i :3000)
```

### Tailwind/shadcn Config Issues

- Ensure `tailwind.config.ts` references the correct CSS variable format
- Run `pnpm dlx shadcn@latest init` to reinitialize shadcn
- Clear Next.js cache: `rm -rf .next node_modules/.cache`
- Rebuild: `pnpm run build`

### JWT Token Issues

- Token expires after 7 days (configurable via `JWT_EXPIRES_IN`)
- On token expiry: clear localStorage, redirect to login
- Verify `JWT_SECRET` matches between backend and frontend

### GSAP ScrollTrigger Not Working

- Ensure `gsap.registerPlugin(ScrollTrigger)` is called
- Ensure GSAP runs only on client (`'use client'` directive)
- Check that the scroll container has a defined height

---

*Last updated: 2026-05-29 (Phase 0 — Setup Files)*