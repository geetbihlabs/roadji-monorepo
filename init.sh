#!/usr/bin/env bash
set -e

# ============================================================
# Roadji — Project Scaffold Script
# ============================================================

# --- Color Variables ---
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# --- Project Root ---
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

# ============================================================
# 1. WELCOME BANNER
# ============================================================
echo ""
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${CYAN}  ____  _____    _    ____ _   _    ${NC}"
echo -e "${CYAN} | __ )| ____|  / \  / ___| | | |${NC}"
echo -e "${CYAN} |  _ \|  _|   / _ \ \___ \ |_| |${NC}"
echo -e "${CYAN} | |_) | |___ / ___ \ ___) |  _  |${NC}"
echo -e "${CYAN} |____/|_____/_/   \_\____/|_| |_|${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  Roadji — India's Vehicle Rental Platform${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# ============================================================
# 2. IDEMPOTENCY — skip if already scaffolded
# ============================================================
if [ -f "$PROJECT_ROOT/packages/shared/package.json" ] && \
   [ -f "$PROJECT_ROOT/backend/package.json" ] && \
   [ -f "$PROJECT_ROOT/frontend/package.json" ]; then
  echo -e "${YELLOW}↷ Project already scaffolded — skipping file creation.${NC}"
  echo -e "${YELLOW}  To re-scaffold, delete the packages/, backend/, frontend/, host/, admin/ directories first.${NC}"
  echo ""
else
  echo -e "${GREEN}✓ Fresh scaffold — creating all directories and files...${NC}"
  echo ""
fi

# ============================================================
# 3. PREREQUISITES CHECK
# ============================================================
echo -e "${CYAN}[Prerequisites]${NC}"

# Node.js version
NODE_VERSION_MAJOR=$(node -v 2>/dev/null | cut -d'.' -f1 | tr -d 'v' || echo "0")
if [ "$NODE_VERSION_MAJOR" -lt 20 ]; then
  echo -e "  ${RED}✗ Node.js >= 20 required. Found: $(node -v 2>/dev/null || echo 'not installed')"
  echo -e "  ${YELLOW}  Visit https://nodejs.org to install the latest LTS version.${NC}"
  exit 1
else
  echo -e "  ${GREEN}✓ Node.js $(node -v)${NC}"
fi

# Package manager
if command -v pnpm &>/dev/null; then
  echo -e "  ${GREEN}✓ pnpm $(pnpm -v)${NC}"
elif command -v npm &>/dev/null; then
  echo -e "  ${YELLOW}⚠ npm detected (pnpm recommended for monorepo performance)${NC}"
elif command -v yarn &>/dev/null; then
  echo -e "  ${YELLOW}⚠ yarn detected (pnpm recommended for monorepo performance)${NC}"
else
  echo -e "  ${RED}✗ No package manager found. Install pnpm: npm install -g pnpm${NC}"
  exit 1
fi

# MongoDB warning
if command -v mongod &>/dev/null || command -v mongosh &>/dev/null; then
  echo -e "  ${GREEN}✓ MongoDB installed${NC}"
else
  echo -e "  ${YELLOW}⚠ MongoDB not detected. Install MongoDB or use MongoDB Atlas for cloud hosting.${NC}"
fi

echo ""

# ============================================================
# 4. CREATE DIRECTORIES
# ============================================================
echo -e "${CYAN}[Directories]${NC}"

DIRS=(
  "packages/shared/src/types"
  "packages/shared/src/schemas"
  "packages/shared/src/css"
  "backend/src"
  "frontend/src"
  "host/src"
  "admin/src"
)

for dir in "${DIRS[@]}"; do
  if [ ! -d "$PROJECT_ROOT/$dir" ]; then
    mkdir -p "$PROJECT_ROOT/$dir"
    echo -e "  ${GREEN}✓ $dir/${NC}"
  else
    echo -e "  ${YELLOW}↷ $dir/ (exists)${NC}"
  fi
done

echo ""

# ============================================================
# 5. SCAFFOLD SHARED PACKAGE
# ============================================================
echo -e "${CYAN}[packages/shared]${NC}"
SHARED="$PROJECT_ROOT/packages/shared"

# --- package.json ---
if [ ! -f "$SHARED/package.json" ]; then
cat > "$SHARED/package.json" << 'EOF'
{
  "name": "@roadji/shared",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "exports": {
    "./types": "./src/types/index.ts",
    "./schemas": "./src/schemas/index.ts",
    "./css/tokens.css": "./src/css/tokens.css"
  },
  "scripts": {
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.7.2",
    "@types/node": "^22.10.2"
  },
  "dependencies": {
    "zod": "^3.24.1"
  }
}
EOF
  echo -e "  ${GREEN}✓ package.json${NC}"
else
  echo -e "  ${YELLOW}↷ package.json (exists)${NC}"
fi

# --- tsconfig.json ---
if [ ! -f "$SHARED/tsconfig.json" ]; then
cat > "$SHARED/tsconfig.json" << 'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "declaration": true,
    "outDir": "dist",
    "rootDir": "src",
    "skipLibCheck": true,
    "esModuleInterop": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF
  echo -e "  ${GREEN}✓ tsconfig.json${NC}"
else
  echo -e "  ${YELLOW}↷ tsconfig.json (exists)${NC}"
fi

# --- src/css/tokens.css ---
if [ ! -f "$SHARED/src/css/tokens.css" ]; then
cat > "$SHARED/src/css/tokens.css" << 'EOF'
/* Roadji Design Tokens */
:root {
  /* Brand Green */
  --primary: #16a34a;
  --primary-foreground: #ffffff;

  /* Secondary Amber */
  --secondary: #f59e0b;
  --secondary-foreground: #000000;

  /* Accent / Destructive */
  --accent: #e11d48;
  --destructive: #dc2626;
  --destructive-foreground: #ffffff;

  /* Backgrounds */
  --background: #ffffff;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --popover: #ffffff;
  --popover-foreground: #0a0a0a;

  /* Muted */
  --muted: #f4f4f5;
  --muted-foreground: #71717a;

  /* Border & Input */
  --border: #e4e4e7;
  --input: #e4e4e7;
  --ring: #16a34a;

  /* Radius */
  --radius: 0.75rem;
  --radius-sm: 0.5rem;
  --radius-lg: 1rem;
  --radius-xl: 1.25rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
}
EOF
  echo -e "  ${GREEN}✓ src/css/tokens.css${NC}"
else
  echo -e "  ${YELLOW}↷ src/css/tokens.css (exists)${NC}"
fi

# --- src/types/index.ts ---
if [ ! -f "$SHARED/src/types/index.ts" ]; then
cat > "$SHARED/src/types/index.ts" << 'EOF'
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
EOF
  echo -e "  ${GREEN}✓ src/types/index.ts${NC}"
else
  echo -e "  ${YELLOW}↷ src/types/index.ts (exists)${NC}"
fi

# --- src/schemas/index.ts ---
if [ ! -f "$SHARED/src/schemas/index.ts" ]; then
cat > "$SHARED/src/schemas/index.ts" << 'EOF'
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
EOF
  echo -e "  ${GREEN}✓ src/schemas/index.ts${NC}"
else
  echo -e "  ${YELLOW}↷ src/schemas/index.ts (exists)${NC}"
fi

# --- README.md ---
if [ ! -f "$SHARED/README.md" ]; then
cat > "$SHARED/README.md" << 'EOF'
# @roadji/shared

Shared types, Zod schemas, and CSS design tokens for Roadji.

## Contents

- `src/types/index.ts` — TypeScript interfaces (User, Vehicle, Booking, Earning, ApiResponse)
- `src/schemas/index.ts` — Zod validation schemas (login, register, vehicle, booking)
- `src/css/tokens.css` — Roadji design token CSS variables

## Usage

```bash
# Install in any portal
pnpm add @roadji/shared

# Import types
import type { Vehicle, Booking, UserRole } from '@roadji/shared/types';
import { vehicleSchema, bookingSchema } from '@roadji/shared/schemas';
```
EOF
  echo -e "  ${GREEN}✓ README.md${NC}"
else
  echo -e "  ${YELLOW}↷ README.md (exists)${NC}"
fi

echo ""

# ============================================================
# 6. SCAFFOLD BACKEND
# ============================================================
echo -e "${CYAN}[backend]${NC}"
BACKEND="$PROJECT_ROOT/backend"

# --- package.json ---
if [ ! -f "$BACKEND/package.json" ]; then
cat > "$BACKEND/package.json" << 'EOF'
{
  "name": "@roadji/backend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "dev": "nest start --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage"
  },
  "dependencies": {
    "@nestjs/common": "^11.0.8",
    "@nestjs/core": "^11.0.8",
    "@nestjs/platform-express": "^11.0.8",
    "@nestjs/mongoose": "^11.0.0",
    "@nestjs/jwt": "^11.0.0",
    "@nestjs/passport": "^11.0.5",
    "@nestjs/config": "^4.0.0",
    "mongoose": "^8.9.4",
    "passport": "^0.7.0",
    "passport-jwt": "^4.0.1",
    "bcrypt": "^5.1.1",
    "class-transformer": "^0.5.1",
    "class-validator": "^0.14.1",
    "multer": "^1.4.5-lts.1",
    "cloudinary": "^2.5.1",
    "razorpay": "^2.9.5",
    "reflect-metadata": "^0.2.2",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@nestjs/cli": "^11.0.0",
    "@nestjs/schematics": "^11.0.0",
    "@nestjs/testing": "^11.0.8",
    "@types/express": "^5.0.0",
    "@types/multer": "^1.4.12",
    "@types/bcrypt": "^5.0.2",
    "@types/passport-jwt": "^4.0.1",
    "@types/node": "^22.10.2",
    "typescript": "^5.7.2",
    "ts-node": "^10.9.2"
  }
}
EOF
  echo -e "  ${GREEN}✓ package.json${NC}"
else
  echo -e "  ${YELLOW}↷ package.json (exists)${NC}"
fi

# --- tsconfig.json ---
if [ ! -f "$BACKEND/tsconfig.json" ]; then
cat > "$BACKEND/tsconfig.json" << 'EOF'
{
  "compilerOptions": {
    "module": "commonjs",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2021",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./",
    "incremental": true,
    "skipLibCheck": true,
    "strictNullChecks": true,
    "noImplicitAny": true,
    "strictBindCallApply": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF
  echo -e "  ${GREEN}✓ tsconfig.json${NC}"
else
  echo -e "  ${YELLOW}↷ tsconfig.json (exists)${NC}"
fi

# --- nest-cli.json ---
if [ ! -f "$BACKEND/nest-cli.json" ]; then
cat > "$BACKEND/nest-cli.json" << 'EOF'
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true
  }
}
EOF
  echo -e "  ${GREEN}✓ nest-cli.json${NC}"
else
  echo -e "  ${YELLOW}↷ nest-cli.json (exists)${NC}"
fi

# --- .env.example ---
if [ ! -f "$BACKEND/.env.example" ]; then
cat > "$BACKEND/.env.example" << 'EOF'
# MongoDB
MONGODB_URI=mongodb://localhost:27017/roadji

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Cloudinary (for vehicle image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Razorpay (payments)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# Server
PORT=3001
NODE_ENV=development
EOF
  echo -e "  ${GREEN}✓ .env.example${NC}"
else
  echo -e "  ${YELLOW}↷ .env.example (exists)${NC}"
fi

# --- README.md ---
if [ ! -f "$BACKEND/README.md" ]; then
cat > "$BACKEND/README.md" << 'EOF'
# Roadji Backend — NestJS API

## Setup

```bash
cp .env.example .env
pnpm install
pnpm run dev
```

API runs at: http://localhost:3001

## Modules

- `src/auth/` — JWT authentication, login, register, guards
- `src/users/` — User management (CRUD, roles)
- `src/vehicles/` — Vehicle listings, search, CRUD
- `src/bookings/` — Booking flow, status updates
- `src/earnings/` — Host earnings, payout tracking
- `src/uploads/` — Multer + Cloudinary file uploads

## Key Patterns

- All endpoints (except auth) require `Authorization: Bearer <token>` header
- Role guards: `@Roles('CUSTOMER' | 'HOST' | 'ADMIN')`
- Zod schemas in `@roadji/shared` for frontend-backend validation parity
- Mongoose schemas mirror shared types in `packages/shared/src/types`
EOF
  echo -e "  ${GREEN}✓ README.md${NC}"
else
  echo -e "  ${YELLOW}↷ README.md (exists)${NC}"
fi

echo ""

# ============================================================
# 7. SCAFFOLD FRONTEND
# ============================================================
echo -e "${CYAN}[frontend]${NC}"
FRONTEND="$PROJECT_ROOT/frontend"

# --- package.json ---
if [ ! -f "$FRONTEND/package.json" ]; then
cat > "$FRONTEND/package.json" << 'EOF'
{
  "name": "@roadji/frontend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p 3000",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^15.1.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@roadji/shared": "workspace:*",
    "zustand": "^5.0.2",
    "react-hook-form": "^7.54.2",
    "@hookform/resolvers": "^4.0.0",
    "zod": "^3.24.1",
    "gsap": "^3.12.7",
    "@gsap/react": "^2.1.2",
    "lenis": "^1.1.20",
    "framer-motion": "^11.15.0",
    "lucide-react": "^0.468.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.6.0",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-dropdown-menu": "^2.1.4",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-slot": "^1.1.1",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-toast": "^1.2.4",
    "@radix-ui/react-avatar": "^1.1.2",
    "@radix-ui/react-checkbox": "^1.1.3",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-separator": "^1.1.1",
    "date-fns": "^4.1.0",
    "axios": "^1.7.9"
  },
  "devDependencies": {
    "typescript": "^5.7.2",
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "tailwindcss": "^3.4.17",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20",
    "@tailwindcss/typography": "^0.5.15",
    "eslint": "^9.18.0",
    "eslint-config-next": "^15.1.4"
  }
}
EOF
  echo -e "  ${GREEN}✓ package.json${NC}"
else
  echo -e "  ${YELLOW}↷ package.json (exists)${NC}"
fi

# --- tsconfig.json ---
if [ ! -f "$FRONTEND/tsconfig.json" ]; then
cat > "$FRONTEND/tsconfig.json" << 'EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "@roadji/shared/*": ["../packages/shared/src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF
  echo -e "  ${GREEN}✓ tsconfig.json${NC}"
else
  echo -e "  ${YELLOW}↷ tsconfig.json (exists)${NC}"
fi

# --- tailwind.config.ts ---
if [ ! -f "$FRONTEND/tailwind.config.ts" ]; then
cat > "$FRONTEND/tailwind.config.ts" << 'EOF'
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: 'hsl(var(--accent))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
      },
      borderRadius: {
        sm: 'calc(var(--radius) * 0.5)',
        DEFAULT: 'var(--radius)',
        lg: 'calc(var(--radius) * 1.5)',
        xl: 'calc(var(--radius) * 2)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
EOF
  echo -e "  ${GREEN}✓ tailwind.config.ts${NC}"
else
  echo -e "  ${YELLOW}↷ tailwind.config.ts (exists)${NC}"
fi

# --- .env.example ---
if [ ! -f "$FRONTEND/.env.example" ]; then
cat > "$FRONTEND/.env.example" << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
  echo -e "  ${GREEN}✓ .env.example${NC}"
else
  echo -e "  ${YELLOW}↷ .env.example (exists)${NC}"
fi

# --- README.md ---
if [ ! -f "$FRONTEND/README.md" ]; then
cat > "$FRONTEND/README.md" << 'EOF'
# Roadji Frontend — Customer Portal

## Setup

```bash
cp .env.example .env.local
pnpm install
pnpm run dev
```

Portal runs at: http://localhost:3000

## Pages

- `/` — Home (hero with GSAP animations, featured vehicles)
- `/browse` — Browse vehicles (filter by category, location, price)
- `/vehicle/[id]` — Vehicle detail page
- `/booking/[id]` — Multi-step booking form
- `/my-bookings` — Customer's booking history
- `/wishlist` — Saved vehicles
- `/profile` — Customer profile
- `/help` — Help center

## Key Libraries

- GSAP + @gsap/react — Hero animations, scroll-triggered effects
- Lenis — Smooth scroll
- Framer Motion — UI transitions, modals, page transitions
- Zustand — Auth state, wishlist, cart
- React Hook Form + Zod — All form handling
- shadcn/ui — Base components
EOF
  echo -e "  ${GREEN}✓ README.md${NC}"
else
  echo -e "  ${YELLOW}↷ README.md (exists)${NC}"
fi

echo ""

# ============================================================
# 8. SCAFFOLD HOST
# ============================================================
echo -e "${CYAN}[host]${NC}"
HOST="$PROJECT_ROOT/host"

# --- package.json ---
if [ ! -f "$HOST/package.json" ]; then
cat > "$HOST/package.json" << 'EOF'
{
  "name": "@roadji/host",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3002",
    "build": "next build",
    "start": "next start -p 3002",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^15.1.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@roadji/shared": "workspace:*",
    "zustand": "^5.0.2",
    "react-hook-form": "^7.54.2",
    "@hookform/resolvers": "^4.0.0",
    "zod": "^3.24.1",
    "lucide-react": "^0.468.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.6.0",
    "framer-motion": "^11.15.0",
    "recharts": "^2.15.0",
    "date-fns": "^4.1.0",
    "axios": "^1.7.9"
  },
  "devDependencies": {
    "typescript": "^5.7.2",
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "tailwindcss": "^3.4.17",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20",
    "@tailwindcss/typography": "^0.5.15",
    "eslint": "^9.18.0",
    "eslint-config-next": "^15.1.4"
  }
}
EOF
  echo -e "  ${GREEN}✓ package.json${NC}"
else
  echo -e "  ${YELLOW}↷ package.json (exists)${NC}"
fi

# --- tsconfig.json ---
if [ ! -f "$HOST/tsconfig.json" ]; then
cat > "$HOST/tsconfig.json" << 'EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "@roadji/shared/*": ["../packages/shared/src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF
  echo -e "  ${GREEN}✓ tsconfig.json${NC}"
else
  echo -e "  ${YELLOW}↷ tsconfig.json (exists)${NC}"
fi

# --- tailwind.config.ts ---
if [ ! -f "$HOST/tailwind.config.ts" ]; then
cat > "$HOST/tailwind.config.ts" << 'EOF'
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: 'hsl(var(--accent))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
      },
      borderRadius: {
        sm: 'calc(var(--radius) * 0.5)',
        DEFAULT: 'var(--radius)',
        lg: 'calc(var(--radius) * 1.5)',
        xl: 'calc(var(--radius) * 2)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
EOF
  echo -e "  ${GREEN}✓ tailwind.config.ts${NC}"
else
  echo -e "  ${YELLOW}↷ tailwind.config.ts (exists)${NC}"
fi

# --- .env.example ---
if [ ! -f "$HOST/.env.example" ]; then
cat > "$HOST/.env.example" << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
  echo -e "  ${GREEN}✓ .env.example${NC}"
else
  echo -e "  ${YELLOW}↷ .env.example (exists)${NC}"
fi

# --- README.md ---
if [ ! -f "$HOST/README.md" ]; then
cat > "$HOST/README.md" << 'EOF'
# Roadji Host Dashboard

## Setup

```bash
cp .env.example .env.local
pnpm install
pnpm run dev
```

Portal runs at: http://localhost:3002

## Pages

- `/dashboard` — Overview stats, recent bookings, earnings chart
- `/vehicles` — My vehicle listings
- `/vehicles/add` — Add new vehicle
- `/vehicles/[id]/edit` — Edit vehicle
- `/bookings` — Host's booking management
- `/earnings` — Earnings tracker with payout history
- `/settings` — Profile, bank details, documents
EOF
  echo -e "  ${GREEN}✓ README.md${NC}"
else
  echo -e "  ${YELLOW}↷ README.md (exists)${NC}"
fi

echo ""

# ============================================================
# 9. SCAFFOLD ADMIN
# ============================================================
echo -e "${CYAN}[admin]${NC}"
ADMIN="$PROJECT_ROOT/admin"

# --- package.json ---
if [ ! -f "$ADMIN/package.json" ]; then
cat > "$ADMIN/package.json" << 'EOF'
{
  "name": "@roadji/admin",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3003",
    "build": "next build",
    "start": "next start -p 3003",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^15.1.4",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@roadji/shared": "workspace:*",
    "zustand": "^5.0.2",
    "react-hook-form": "^7.54.2",
    "@hookform/resolvers": "^4.0.0",
    "zod": "^3.24.1",
    "lucide-react": "^0.468.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.6.0",
    "framer-motion": "^11.15.0",
    "recharts": "^2.15.0",
    "date-fns": "^4.1.0",
    "axios": "^1.7.9"
  },
  "devDependencies": {
    "typescript": "^5.7.2",
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "tailwindcss": "^3.4.17",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20",
    "@tailwindcss/typography": "^0.5.15",
    "eslint": "^9.18.0",
    "eslint-config-next": "^15.1.4"
  }
}
EOF
  echo -e "  ${GREEN}✓ package.json${NC}"
else
  echo -e "  ${YELLOW}↷ package.json (exists)${NC}"
fi

# --- tsconfig.json ---
if [ ! -f "$ADMIN/tsconfig.json" ]; then
cat > "$ADMIN/tsconfig.json" << 'EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "@roadji/shared/*": ["../packages/shared/src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF
  echo -e "  ${GREEN}✓ tsconfig.json${NC}"
else
  echo -e "  ${YELLOW}↷ tsconfig.json (exists)${NC}"
fi

# --- tailwind.config.ts ---
if [ ! -f "$ADMIN/tailwind.config.ts" ]; then
cat > "$ADMIN/tailwind.config.ts" << 'EOF'
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: 'hsl(var(--accent))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        'admin-sidebar': '#0f172a',
        'admin-bg': '#f8fafc',
      },
      borderRadius: {
        sm: 'calc(var(--radius) * 0.5)',
        DEFAULT: 'var(--radius)',
        lg: 'calc(var(--radius) * 1.5)',
        xl: 'calc(var(--radius) * 2)',
      },
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
EOF
  echo -e "  ${GREEN}✓ tailwind.config.ts${NC}"
else
  echo -e "  ${YELLOW}↷ tailwind.config.ts (exists)${NC}"
fi

# --- .env.example ---
if [ ! -f "$ADMIN/.env.example" ]; then
cat > "$ADMIN/.env.example" << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3003
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
  echo -e "  ${GREEN}✓ .env.example${NC}"
else
  echo -e "  ${YELLOW}↷ .env.example (exists)${NC}"
fi

# --- README.md ---
if [ ! -f "$ADMIN/README.md" ]; then
cat > "$ADMIN/README.md" << 'EOF'
# Roadji Admin Panel

## Setup

```bash
cp .env.example .env.local
pnpm install
pnpm run dev
```

Portal runs at: http://localhost:3003

## Pages

- `/overview` — Dashboard with stats (total users, vehicles, bookings, revenue)
- `/users` — User management (customers, hosts, admin accounts)
- `/vehicles` — All vehicle listings across platform
- `/bookings` — All bookings platform-wide
- `/earnings` — Platform earnings and payout management
- `/settings` — Admin settings, platform configuration
EOF
  echo -e "  ${GREEN}✓ README.md${NC}"
else
  echo -e "  ${YELLOW}↷ README.md (exists)${NC}"
fi

echo ""

# ============================================================
# 10. CREATE pnpm-workspace.yaml
# ============================================================
echo -e "${CYAN}[pnpm-workspace.yaml]${NC}"
if [ ! -f "$PROJECT_ROOT/pnpm-workspace.yaml" ]; then
cat > "$PROJECT_ROOT/pnpm-workspace.yaml" << 'EOF'
packages:
  - 'packages/*'
  - 'backend'
  - 'frontend'
  - 'host'
  - 'admin'
EOF
  echo -e "  ${GREEN}✓ pnpm-workspace.yaml${NC}"
else
  echo -e "  ${YELLOW}↷ pnpm-workspace.yaml (exists)${NC}"
fi

echo ""

# ============================================================
# 11. MAKE SCRIPT EXECUTABLE
# ============================================================
chmod +x "$PROJECT_ROOT/init.sh"
echo -e "${GREEN}✓ init.sh made executable${NC}"
echo ""

# ============================================================
# 12. NEXT STEPS
# ============================================================
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}NEXT STEPS${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "  1. Copy env files and fill in real values:"
echo "     cp backend/.env.example backend/.env"
echo "     cp frontend/.env.example frontend/.env.local"
echo "     cp host/.env.example host/.env.local"
echo "     cp admin/.env.example admin/.env.local"
echo ""
echo "  2. Install dependencies:"
echo "     pnpm install"
echo ""
echo "  3. Start MongoDB (local or Atlas)"
echo ""
echo "  4. Start the backend:"
echo "     cd backend && pnpm run dev"
echo ""
echo "  5. Start portals (in separate terminals):"
echo "     cd frontend && pnpm run dev   # Customer: http://localhost:3000"
echo "     cd host      && pnpm run dev  # Host:     http://localhost:3002"
echo "     cd admin     && pnpm run dev  # Admin:    http://localhost:3003"
echo ""
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  All done! Roadji scaffold complete.${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
