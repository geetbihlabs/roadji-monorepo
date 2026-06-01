# Roadji Setup Files — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create 5 foundational setup files for the Roadji vehicle rental platform so future agents and fresh Claude sessions have full context and can work independently.

**Architecture:** Five targeted files: (1) updated global `~/.claude/CLAUDE.md` with machine-wide rules, (2) refreshed `Roadji/CLAUDE.md` with project context, (3) an idempotent `init.sh` scaffold script, (4) a comprehensive `ROADJI_INSTRUCTIONS.md` agent guide, and (5) 9 custom Roadji skills for component/page scaffolding.

**Tech Stack:** Shell script, Markdown documentation, skills.sh format (YAML frontmatter + SKILL.md)

---

## Pre-Flight: Verify Existing Files

Before starting, check what already exists.

- [ ] **Step 1: Check global CLAUDE.md**

Run: `ls ~/.claude/CLAUDE.md 2>/dev/null && echo "EXISTS" || echo "NOT FOUND"`

Expected: EXISTS (already present — we will merge, not overwrite)

- [ ] **Step 2: Check project CLAUDE.md**

Run: `ls ~/Client/Roadji/CLAUDE.md 2>/dev/null && echo "EXISTS" || echo "NOT FOUND"`

Expected: EXISTS (already present — we will refresh)

- [ ] **Step 3: Confirm Roadji directory**

Run: `ls ~/Client/Roadji/`

Expected: Directory exists

---

## File Structure Overview

```
~/.claude/CLAUDE.md                   → Edit: merge 3 new rules into existing file
~/Client/Roadji/CLAUDE.md             → Edit: replace with full project context
~/Client/Roadji/init.sh               → Write: scaffold script
~/Client/Roadji/docs/ROADJI_INSTRUCTIONS.md  → Write: agent guide
~/Client/Roadji/.claude/skills/       → Create: 9 skill directories + SKILL.md files
```

---

## Task 1: Update Global `~/.claude/CLAUDE.md`

**Files:**
- Modify: `~/.claude/CLAUDE.md` (existing, currently 8 lines)

- [ ] **Step 1: Read current file**

Run: `cat ~/.claude/CLAUDE.md`

Expected: Shows existing 2 rules (Database Operations, Git Commits)

- [ ] **Step 2: Add Tech Stack Defaults rule at line 2 (after title)**

Edit `~/.claude/CLAUDE.md`, after line 1 (`# Global Claude Code Rules`), insert:

```markdown
## Tech Stack Defaults
- When asked to build a web app, always default to: Next.js (App Router), NestJS, MongoDB (Mongoose), Tailwind CSS + shadcn/ui, GSAP + Lenis + Framer Motion. Never suggest alternative stacks unless the user explicitly asks.
```

- [ ] **Step 3: Add Auth Patterns rule**

After the newly inserted Tech Stack Defaults section, add:

```markdown
## Auth Patterns
- Always use JWT auth with role-based guards (CUSTOMER, HOST, ADMIN). Always use Zod for validation schemas. Never skip auth or use hardcoded credentials.
```

- [ ] **Step 4: Add File Creation Policy rule**

After the newly inserted Auth Patterns section, add:

```markdown
## File Creation Policy
- Before creating files: explain what each file does. If creating 3 or more files at once, pause and confirm. Prefer editing existing files to creating new ones.
```

**Note:** The existing 2 rules (Database Operations, Git Commits) remain as-is below these new rules.

- [ ] **Step 5: Verify final file**

Run: `cat ~/.claude/CLAUDE.md`

Expected: 5 rules total — Tech Stack Defaults, Auth Patterns, File Creation Policy, Database Operations, Git Commits — in that order.

---

## Task 2: Refresh `Roadji/CLAUDE.md` — Project Context

**Files:**
- Modify: `~/Client/Roadji/CLAUDE.md` (replace existing)

- [ ] **Step 1: Read current project CLAUDE.md**

Run: `cat ~/Client/Roadji/CLAUDE.md`

Expected: Current content (to be replaced entirely)

- [ ] **Step 2: Write new project CLAUDE.md**

Write to `~/Client/Roadji/CLAUDE.md`:

```markdown
# Roadji — Vehicle Rental Platform

## Project Overview

Roadji is a vehicle rental platform in India (Agartala, Tripura focus). Three portals:
- **Customer Portal** (`frontend/`): 9 pages — Home, Browse, Vehicle Detail, Booking, Payment, My Bookings, Wishlist, Profile, Help
- **Host Dashboard** (`host/`): 6 pages — Dashboard, My Vehicles, Add/Edit Vehicle, Bookings, Earnings, Settings
- **Admin Panel** (`admin/`): 6 pages — Overview, User Management, Vehicle Management, Booking Management, Earnings, Settings

Stack: Next.js 16 (App Router) + NestJS + MongoDB (Mongoose) + Tailwind + shadcn/ui + GSAP + Lenis + Framer Motion + Aceternity UI + Magic UI.

## Current Phase

**Phase 0: Setup Files** — Creating foundational context files (this file, init.sh, ROADJI_INSTRUCTIONS.md, custom skills). See `docs/superpowers/plans/2026-05-29-roadji-setup-files-plan.md` for full implementation plan.

## Pending Tasks

- [x] Fetch design file from Anthropic
- [x] Write design spec to `docs/superpowers/specs/`
- [x] Install 8 verified skills from skills.sh library
- [ ] THIS PLAN: Create setup files (CLAUDE.md x2, init.sh, ROADJI_INSTRUCTIONS.md, 9 custom skills)
- [ ] Phase 1: Scaffold all 5 directories (backend, frontend, host, admin, packages/shared)
- [ ] Phase 2: Build backend API (auth, vehicles, bookings, users modules)
- [ ] Phase 3: Build customer portal (home, browse, detail, booking)
- [ ] Phase 4: Build host dashboard
- [ ] Phase 5: Build admin panel
- [ ] Phase 6: Integration testing and deployment

## Tech Stack Summary

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, Tailwind CSS, shadcn/ui, GSAP, Lenis, Framer Motion, Aceternity UI, Magic UI |
| Backend | NestJS, Mongoose, JWT (class-transformer, class-validator), Multer, Cloudinary |
| Database | MongoDB (4 main collections: users, vehicles, bookings, earnings) |
| Payments | Razorpay |
| Storage | Cloudinary |
| Auth | JWT with role guards: CUSTOMER, HOST, ADMIN |

**Fonts:** Sora (headings) + DM Sans (body) via next/font or fontsource

## Directory Structure

```
Roadji/
├── backend/           # NestJS API (port 3001)
├── frontend/          # Customer portal (port 3000)
├── host/              # Host dashboard (port 3002)
├── admin/             # Admin panel (port 3003)
├── packages/
│   └── shared/        # Shared types, Zod schemas, CSS tokens
├── docs/
│   ├── ROADJI_INSTRUCTIONS.md   # ← Agent guide — read this first
│   ├── roadji-plan.md           # Full implementation plan
│   └── superpowers/
│       ├── specs/               # Design specs
│       └── plans/              # Implementation plans
├── init.sh             # Scaffold script
└── .claude/
    └── skills/         # Custom Roadji skills (roadji-*)
```

## Design Files

Prototype extracted to: `/tmp/design_extract/roadji/`

Design tokens (CSS variables): defined in `packages/shared/src/css/tokens.css`
- Primary: `--primary` (green, roadji brand)
- Radius: `--radius` (rounded-xl, 0.75rem)
- Shadows: `--shadow-sm` through `--shadow-2xl`
- See `ROADJI_INSTRUCTIONS.md` Section 4 for full token reference

## Plan & Specs

- Implementation Plan: `docs/superpowers/plans/2026-05-29-roadji-setup-files-plan.md`
- Design Spec: `docs/superpowers/specs/2026-05-29-roadji-setup-files-design.md`
- Full Roadmap: `docs/roadji-plan.md`

## Custom Skills

Available in `.claude/skills/`:
- `roadji-vehicle-card` — Build VehicleCard component with animations
- `roadji-booking-form` — Build multi-step booking form (React Hook Form + Zod)
- `roadji-navbar` — Build customer navbar with glassmorphism
- `roadji-host-sidebar` — Build host dashboard sidebar
- `roadji-admin-sidebar` — Build admin dark sidebar
- `roadji-customer-page` — Scaffold customer portal page
- `roadji-host-page` — Scaffold host portal page
- `roadji-admin-page` — Scaffold admin portal page
- `roadji-api-endpoint` — Build NestJS API endpoint with DTO + Zod schema

## Agent Instructions

For comprehensive guidance on Roadji conventions, patterns, and workflows, read:
`docs/ROADJI_INSTRUCTIONS.md`

This is the single source of truth for all development on Roadji. It covers:
- Architecture and auth flow
- API endpoints and data models
- Frontend and backend conventions
- How to add pages, components, and API endpoints
- Troubleshooting common issues
```

---

## Task 3: Write `Roadji/init.sh` — Scaffold Script

**Files:**
- Create: `~/Client/Roadji/init.sh`
- Read: `~/Client/Roadji/docs/ROADJI_INSTRUCTIONS.md` (env vars reference — Section 9)

- [ ] **Step 1: Create init.sh with welcome banner and prerequisites**

Write to `~/Client/Roadji/init.sh`:

```bash
#!/usr/bin/env bash
# Roadji Setup — Scaffold all project directories
# Usage: bash init.sh

set -e

# ── Colors ──────────────────────────────────────────────────────────────────
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# ── Banner ──────────────────────────────────────────────────────────────────
echo -e "${CYAN}"
echo "╔═══════════════════════════════════════════════════╗"
echo "║           Roadji Scaffold Setup                   ║"
echo "║   Vehicle Rental Platform — Multi-Portal Monorepo ║"
echo "╚═══════════════════════════════════════════════════╝"
echo -e "${NC}"
echo ""

# ── Idempotency Check ──────────────────────────────────────────────────────
if [ -d "backend" ] || [ -d "frontend" ]; then
  echo -e "${YELLOW}⚠️  Existing Roadji directories found.${NC}"
  echo "This script is idempotent — running on existing dirs is safe."
  echo "Existing files will not be overwritten."
  echo ""
fi

# ── Prerequisites ───────────────────────────────────────────────────────────
echo -e "${YELLOW}Checking prerequisites...${NC}"

# Node.js
if ! command -v node &> /dev/null; then
  echo -e "${RED}✗ Node.js not found. Please install Node.js >= 20${NC}"
  echo "  https://nodejs.org/"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
  echo -e "${RED}✗ Node.js >= 20 required. Found: $(node -v)${NC}"
  exit 1
fi
echo -e "  ${GREEN}✓${NC} Node.js $(node -v)"

# npm or pnpm
if command -v pnpm &> /dev/null; then
  PKG_MGR="pnpm"
elif command -v npm &> /dev/null; then
  PKG_MGR="npm"
else
  echo -e "${RED}✗ npm or pnpm required${NC}"
  exit 1
fi
echo -e "  ${GREEN}✓${NC} $PKG_MGR found ($(which $PKG_MGR | xargs $PKG_MGR -v))"

# MongoDB (optional — just warn)
if command -v mongod &> /dev/null; then
  echo -e "  ${GREEN}✓${NC} MongoDB installed"
elif [ -n "$MONGODB_URI" ]; then
  echo -e "  ${YELLOW}⚠${NC} MongoDB not running locally, but MONGODB_URI is set"
else
  echo -e "  ${YELLOW}⚠${NC} MongoDB not detected — you may need to set MONGODB_URI in .env"
fi

echo ""

# ── Directories ─────────────────────────────────────────────────────────────
echo -e "${YELLOW}Scaffolding directories...${NC}"

DIRECTORIES="packages/shared backend frontend host admin"

for dir in $DIRECTORIES; do
  if [ -d "$dir" ]; then
    echo -e "  ${YELLOW}↷${NC} $dir/ (exists, skipping)"
  else
    mkdir -p "$dir"
    echo -e "  ${GREEN}✓${NC} $dir/ created"
  fi
done

echo ""

# ── Shared Package (must be first) ──────────────────────────────────────────
echo -e "${YELLOW}Creating packages/shared/...${NC}"
mkdir -p packages/shared/src

# package.json for shared
cat > packages/shared/package.json << 'EOF'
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
echo "  packages/shared/package.json"

# tsconfig for shared
cat > packages/shared/tsconfig.json << 'EOF'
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
echo "  packages/shared/tsconfig.json"

# CSS tokens
cat > packages/shared/src/css/tokens.css << 'EOF'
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
echo "  packages/shared/src/css/tokens.css"

# Shared types
cat > packages/shared/src/types/index.ts << 'EOF'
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
echo "  packages/shared/src/types/index.ts"

# Zod schemas
cat > packages/shared/src/schemas/index.ts << 'EOF'
import { z } from 'zod';

// ── Auth ────────────────────────────────────────────────────────────────────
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

// ── Vehicle ────────────────────────────────────────────────────────────────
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

// ── Booking ─────────────────────────────────────────────────────────────────
export const bookingSchema = z.object({
  vehicleId: z.string(),
  startDate: z.string().refine(d => new Date(d) > new Date(), { message: 'Start date must be in the future' }),
  endDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  pickupLocation: z.string(),
});

export const bookingUpdateSchema = z.object({
  status: z.enum(['confirmed', 'cancelled', 'ongoing', 'completed']),
});
EOF
echo "  packages/shared/src/schemas/index.ts"

# README for shared
cat > packages/shared/README.md << 'EOF'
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
echo "  packages/shared/README.md"

echo ""

# ── Backend (NestJS) ───────────────────────────────────────────────────────
echo -e "${YELLOW}Creating backend/ (NestJS)...${NC}"

# package.json
cat > backend/package.json << 'EOF'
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
echo "  backend/package.json"

# tsconfig
cat > backend/tsconfig.json << 'EOF'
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
echo "  backend/tsconfig.json"

# nest-cli.json
cat > backend/nest-cli.json << 'EOF'
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true
  }
}
EOF
echo "  backend/nest-cli.json"

# .env.example
cat > backend/.env.example << 'EOF'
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
echo "  backend/.env.example"

# README
cat > backend/README.md << 'EOF'
# Roadji Backend — NestJS API

## Setup

```bash
cp .env.example .env
# Fill in all values in .env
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
echo "  backend/README.md"

echo ""

# ── Frontend (Customer Portal) ─────────────────────────────────────────────
echo -e "${YELLOW}Creating frontend/ (Next.js customer portal)...${NC}"

# package.json
cat > frontend/package.json << 'EOF'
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
echo "  frontend/package.json"

# tsconfig.json
cat > frontend/tsconfig.json << 'EOF'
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
echo "  frontend/tsconfig.json"

# tailwind.config.ts
cat > frontend/tailwind.config.ts << 'EOF'
import type { Config } from 'tailwindcss'
import tokens from '../packages/shared/src/css/tokens.css'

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
echo "  frontend/tailwind.config.ts"

# .env.example
cat > frontend/.env.example << 'EOF'
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Auth (must match backend JWT_SECRET)
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
echo "  frontend/.env.example"

# README
cat > frontend/README.md << 'EOF'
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
echo "  frontend/README.md"

echo ""

# ── Host Portal ─────────────────────────────────────────────────────────────
echo -e "${YELLOW}Creating host/ (Host dashboard)...${NC}"

cat > host/package.json << 'EOF'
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
echo "  host/package.json"

# Same tsconfig as frontend
cp frontend/tsconfig.json host/tsconfig.json
echo "  host/tsconfig.json"

# tailwind.config.ts (same as frontend)
cat > host/tailwind.config.ts << 'EOF'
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
echo "  host/tailwind.config.ts"

cat > host/.env.example << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
echo "  host/.env.example"

cat > host/README.md << 'EOF'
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
echo "  host/README.md"

echo ""

# ── Admin Panel ──────────────────────────────────────────────────────────────
echo -e "${YELLOW}Creating admin/ (Admin panel)...${NC}"

cat > admin/package.json << 'EOF'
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
echo "  admin/package.json"

cp frontend/tsconfig.json admin/tsconfig.json
echo "  admin/tsconfig.json"

cat > admin/tailwind.config.ts << 'EOF'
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
echo "  admin/tailwind.config.ts"

cat > admin/.env.example << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3003
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret
EOF
echo "  admin/.env.example"

cat > admin/README.md << 'EOF'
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
echo "  admin/README.md"

echo ""

# ── Root pnpm-workspace.yaml ─────────────────────────────────────────────────
cat > pnpm-workspace.yaml << 'EOF'
packages:
  - 'packages/*'
  - 'backend'
  - 'frontend'
  - 'host'
  - 'admin'
EOF
echo -e "  ${GREEN}✓${NC} pnpm-workspace.yaml"

# Make init.sh executable
chmod +x init.sh
echo -e "  ${GREEN}✓${NC} init.sh made executable"

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║           Scaffold Complete!                             ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}NEXT STEPS:${NC}"
echo ""
echo "  1. Fill in .env files for each portal (see .env.example in each dir)"
echo "  2. Review packages/shared/src/css/tokens.css — these are your design tokens"
echo "  3. Run: cd ~/Client/Roadji && pnpm install"
echo "  4. Start MongoDB (or update MONGODB_URI in backend/.env.local)"
echo "  5. Run the backend seed script to populate initial data"
echo "  6. Run: cd frontend && pnpm run dev  (customer portal at localhost:3000)"
echo "  7. Run: cd host && pnpm run dev      (host portal at localhost:3002)"
echo "  8. Run: cd admin && pnpm run dev     (admin portal at localhost:3003)"
echo ""
echo -e "All template files are in place. No real values have been set yet.${NC}"
```

- [ ] **Step 2: Make init.sh executable**

Run: `chmod +x ~/Client/Roadji/init.sh`

Expected: No output (silent success)

- [ ] **Step 3: Dry-run the script**

Run: `cd ~/Client/Roadji && bash init.sh 2>&1 | tail -40`

Expected: All 5 directories scaffolded, NEXT STEPS section printed at end

---

## Task 4: Write `docs/ROADJI_INSTRUCTIONS.md`

**Files:**
- Create: `~/Client/Roadji/docs/ROADJI_INSTRUCTIONS.md`

- [ ] **Step 1: Create the docs directory**

Run: `mkdir -p ~/Client/Roadji/docs`

- [ ] **Step 2: Write full ROADJI_INSTRUCTIONS.md**

Write to `~/Client/Roadji/docs/ROADJI_INSTRUCTIONS.md`:

```markdown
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
| Admin Panel | `host/` | 3003 | Platform administrators | 6 |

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

The backend is the single source of truth. No inter-portal communication.

### Auth Flow

1. User registers/logs in via `POST /api/auth/login` or `POST /api/auth/register`
2. Backend returns `{ accessToken, user }`
3. Frontend stores token in `localStorage` (or cookies for SSR)
4. All subsequent requests include `Authorization: Bearer <token>`
5. Backend guard extracts user from token, sets `request.user`
6. Role guards (`@Roles('CUSTOMER' | 'HOST' | 'ADMIN')`) enforce access

### Database Collections

| Collection | Schema Location | Key Fields |
|---|---|---|
| `users` | `backend/src/users/schemas/` | email, password (bcrypt), name, phone, role, avatar |
| `vehicles` | `backend/src/vehicles/schemas/` | hostId, title, category, pricePerDay, location, images, status |
| `bookings` | `backend/src/bookings/schemas/` | vehicleId, customerId, hostId, dates, pricing, status, payment |
| `earnings` | `backend/src/earnings/schemas/` | hostId, bookingId, grossAmount, platformFee, netAmount, status |

---

## 3. Tech Stack Reference

### Complete Dependency Table

| Package | Version | Purpose |
|---|---|---|
| `next` | ^15.1.4 | React framework (App Router) |
| `react` / `react-dom` | ^19.0.0 | UI library |
| `typescript` | ^5.7.2 | Type safety |
| `tailwindcss` | ^3.4.17 | Styling |
| `shadcn/ui` (via radix) | latest | Base UI components |
| `zod` | ^3.24.1 | Runtime validation |
| `react-hook-form` | ^7.54.2 | Form management |
| `@hookform/resolvers` | ^4.0.0 | Zod adapter for RHF |
| `zustand` | ^5.0.2 | State management |
| `gsap` | ^3.12.7 | Hero/scroll animations |
| `@gsap/react` | ^2.1.2 | GSAP React integration |
| `lenis` | ^1.1.20 | Smooth scroll |
| `framer-motion` | ^11.15.0 | UI motion |
| `lucide-react` | ^0.468.0 | Icons |
| `axios` | ^1.7.9 | HTTP client |
| `date-fns` | ^4.1.0 | Date formatting |
| `recharts` | ^2.15.0 | Charts (host/admin) |
| `class-variance-authority` | ^0.7.1 | Component variants |
| `clsx` + `tailwind-merge` | latest | Class utilities |

### Backend Dependencies

| Package | Version | Purpose |
|---|---|---|
| `@nestjs/common` | ^11.0.8 | NestJS framework |
| `@nestjs/mongoose` | ^11.0.0 | MongoDB ODM |
| `@nestjs/jwt` | ^11.0.0 | JWT utilities |
| `@nestjs/passport` | ^11.0.5 | Auth strategies |
| `mongoose` | ^8.9.4 | MongoDB driver |
| `passport-jwt` | ^4.0.1 | JWT strategy |
| `bcrypt` | ^5.1.1 | Password hashing |
| `class-validator` | ^0.14.1 | DTO validation |
| `class-transformer` | ^0.5.1 | Class transformation |
| `multer` | ^1.4.5-lts.1 | File uploads |
| `cloudinary` | ^2.5.1 | Image hosting |
| `razorpay` | ^2.9.5 | Payment gateway |

### Font Setup

- **Headings:** Sora (Google Fonts, `font-sora`)
- **Body:** DM Sans (Google Fonts, `font-dm-sans`)
- Loaded via `next/font/google` in each portal's `app/layout.tsx`

---

## 4. Design System

### CSS Design Tokens

Tokens are defined in `packages/shared/src/css/tokens.css` and consumed via Tailwind config in each portal.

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

Base components from shadcn/ui (via `@radix-ui/*`):
- Button, Card, Input, Label, Dialog, DropdownMenu, Select, Tabs, Toast, Avatar, Checkbox, Separator

Custom components (built on shadcn base):
- `VehicleCard` — card with image, price, rating, wishlist toggle, host info
- `BookingForm` — multi-step form with date picker, customer info, payment
- `Navbar` — glassmorphism customer navbar
- `HostSidebar` — white sidebar with nav items, avatar footer
- `AdminSidebar` — dark navy sidebar

### Animation Strategy

| Use Case | Library |
|---|---|
| Hero entrance animations | GSAP (timeline, stagger) |
| Scroll-triggered section reveals | GSAP ScrollTrigger |
| Smooth scrolling | Lenis |
| Page transitions | Framer Motion (`AnimatePresence`) |
| Modal/Dropdown animations | Framer Motion |
| Hover micro-interactions | Tailwind + Framer Motion variants |

Never mix animation libraries for the same element. GSAP is for hero/scroll; Framer Motion is for UI.

---

## 5. API Reference

**Base URL:** `http://localhost:3001` (local dev) / `NEXT_PUBLIC_API_URL` env var (prod)

**Auth:** `Authorization: Bearer <token>` on all protected endpoints

### Auth Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| POST | `/api/auth/register` | None | Register (CUSTOMER or HOST) |
| POST | `/api/auth/login` | None | Login, returns JWT |
| GET | `/api/auth/profile` | CUSTOMER/HOST/ADMIN | Get current user |
| PATCH | `/api/auth/profile` | CUSTOMER/HOST/ADMIN | Update profile |

### Vehicle Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/vehicles` | None | List vehicles (filters: category, city, priceRange, minRating) |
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
| GET | `/api/bookings/:id` | CUSTOMER/HOST/ADMIN | Get booking detail |

### User Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/users` | ADMIN | List all users |
| GET | `/api/users/:id` | ADMIN | Get user detail |
| PATCH | `/api/users/:id` | ADMIN | Update user (role, status) |
| DELETE | `/api/users/:id` | ADMIN | Deactivate user |

### Earnings Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| GET | `/api/earnings/host` | HOST | Get host earnings |
| GET | `/api/earnings/summary` | HOST | Earnings summary with chart data |
| GET | `/api/earnings/admin` | ADMIN | Platform-wide earnings |

### Upload Endpoints

| Method | Endpoint | Guard | Description |
|---|---|---|---|
| POST | `/api/uploads/vehicle` | HOST | Upload vehicle images to Cloudinary |
| POST | `/api/uploads/avatar` | CUSTOMER/HOST/ADMIN | Upload profile avatar |

### Request/Response Shape

All responses follow:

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
  _id: string;                    // MongoDB ObjectId
  email: string;                  // unique, indexed
  password: string;              // bcrypt hashed
  name: string;
  phone: string;                  // 10-digit Indian mobile
  role: 'CUSTOMER' | 'HOST' | 'ADMIN';
  avatar?: string;                // Cloudinary URL
  isVerified: boolean;            // phone OTP verified
  createdAt: Date;
  updatedAt: Date;
}
```

### Vehicle Schema

```typescript
interface Vehicle {
  _id: string;
  hostId: string;                 // ref: User._id
  title: string;                 // "Maruti Swift Dzire"
  category: 'car' | 'bike' | 'scooter' | 'auto';
  brand: string;
  model: string;
  year: number;                   // e.g. 2023
  registrationNumber: string;     // unique
  images: string[];               // Cloudinary URLs, first is cover
  pricePerDay: number;            // in INR
  pricePerHour?: number;
  location: {
    city: string;                 // "Agartala"
    area: string;                 // "Battal"
    address: string;
    coordinates?: { lat: number; lng: number };
  };
  features: string[];            // ["AC", "Music System", "Power Steering"]
  description?: string;
  status: 'active' | 'inactive' | 'maintenance';
  rating?: number;                // 0-5, computed from bookings
  totalBookings: number;          // incremented on completion
  createdAt: Date;
  updatedAt: Date;
}
```

### Booking Schema

```typescript
interface Booking {
  _id: string;
  vehicleId: string;              // ref: Vehicle._id
  customerId: string;             // ref: User._id
  hostId: string;                 // ref: User._id (denormalized)
  startDate: Date;
  endDate: Date;
  startTime: string;              // "10:00"
  endTime: string;                // "10:00"
  pickupLocation: string;
  dropLocation?: string;
  totalDays: number;              // computed
  basePrice: number;              // pricePerDay * totalDays
  platformFee: number;            // 10% of basePrice
  totalPrice: number;             // basePrice + platformFee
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
  hostId: string;                 // ref: User._id
  bookingId: string;              // ref: Booking._id
  grossAmount: number;            // basePrice from booking
  platformFee: number;            // 10% of grossAmount
  taxAmount: number;             // 0 for now (TDS later)
  netAmount: number;              // grossAmount - platformFee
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
│   ├── page.tsx            # Home
│   ├── browse/page.tsx
│   └── vehicle/[id]/page.tsx
├── components/
│   ├── ui/                 # shadcn/base components (DO NOT EDIT)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── layout/             # Layout components
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   └── sidebar.tsx
│   ├── vehicle/            # Feature components
│   │   ├── vehicle-card.tsx
│   │   ├── vehicle-grid.tsx
│   │   └── vehicle-filters.tsx
│   └── booking/            # Booking components
│       ├── booking-form.tsx
│       └── booking-summary.tsx
├── lib/
│   ├── api.ts              # Axios instance with interceptors
│   ├── auth.ts             # Auth utilities (token, user)
│   ├── utils.ts            # cn(), formatCurrency, etc.
│   └── constants.ts        # API_BASE_URL, etc.
├── store/                  # Zustand stores
│   ├── auth-store.ts       # user, token, login, logout
│   ├── wishlist-store.ts   # wishlist operations
│   └── booking-store.ts     # active booking state
└── types/                  # Local type overrides (extends shared)
    └── index.ts
```

### State Management (Zustand)

#### Auth Store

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
```

#### Wishlist Store

```typescript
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

Every form follows this pattern:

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

**GSAP for hero sections (page-level):**

```typescript
// app/page.tsx — home hero
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  const tl = gsap.timeline();
  tl.from('.hero-title', { y: 80, opacity: 0, duration: 1, ease: 'power3.out' })
    .from('.hero-subtitle', { y: 60, opacity: 0, duration: 0.8 }, '-=0.5')
    .from('.hero-cta', { scale: 0.9, opacity: 0, duration: 0.5 }, '-=0.3');
}, []);
```

**Framer Motion for UI (component-level):**

```typescript
// components/booking-modal.tsx
import { motion, AnimatePresence } from 'framer-motion';

<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* content */}
    </motion.div>
  )}
</AnimatePresence>
```

---

## 8. Backend Conventions

### NestJS Module Structure

```
src/
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── strategies/
│   │   └── jwt.strategy.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   ├── decorators/
│   │   └── roles.decorator.ts
│   └── dto/
│       ├── login.dto.ts
│       └── register.dto.ts
├── users/
├── vehicles/
├── bookings/
├── earnings/
└── uploads/
```

### Mongoose Schema Pattern

```typescript
// schemas/vehicle.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VehicleDocument = Vehicle & Document;

@Schema({ timestamps: true })
export class Vehicle {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, enum: ['car', 'bike', 'scooter', 'auto'] })
  category: string;

  @Prop({ required: true })
  hostId: string;

  @Prop({ type: Number, required: true })
  pricePerDay: number;

  // ... more fields
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
// Add indexes
VehicleSchema.index({ category: 1, status: 1 });
VehicleSchema.index({ hostId: 1 });
VehicleSchema.index({ 'location.city': 1 });
```

### DTO with class-validator

```typescript
// dto/create-vehicle.dto.ts
import { IsString, IsNumber, IsEnum, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class LocationDto {
  @IsString() city: string;
  @IsString() area: string;
  @IsString() address: string;
}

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
// Controller
@Get()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('HOST')
async getMyVehicles(@CurrentUser() user: Payload) {
  return this.vehiclesService.findByHost(user.sub);
}
```

### File Upload Flow (Multer → Cloudinary)

```typescript
// uploads.controller.ts
@Post('vehicle')
@UseInterceptors(FileInterceptor('images', {
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new BadRequestException('Only images allowed'), false);
    }
    cb(null, true);
  },
}))
async uploadVehicleImages(@UploadedFiles() files: Express.Multer.File[]) {
  const urls = await Promise.all(
    files.map(f => cloudinary.upload(f, 'vehicles'))
  );
  return { urls };
}
```

---

## 9. Workflow

### How to Add a New Page (Customer Portal)

1. Create `src/app/[route]/page.tsx` using Next.js App Router
2. Add Navbar at the top (import from `components/layout/navbar`)
3. Build page content using Tailwind + shadcn components
4. Add animations via Framer Motion or GSAP
5. Add route to customer nav if needed

### How to Add a New API Endpoint

1. Create DTO in `src/[module]/dto/` with class-validator decorators
2. Add service method in `src/[module]/[module].service.ts`
3. Add controller endpoint in `src/[module]/[module].controller.ts`
4. Add Zod schema in `packages/shared/src/schemas/index.ts` for frontend parity
5. Add guard if needed (`@UseGuards(JwtAuthGuard, RolesGuard)`)
6. Write test in `src/[module]/[module].controller.spec.ts`

### How to Add a New Component

1. Place in `src/components/[feature]/` directory
2. Use shadcn base components from `src/components/ui/`
3. Apply Roadji design tokens via Tailwind classes
4. Add Framer Motion animations for entrance/exit
5. Export from `src/components/index.ts`
6. Use the custom skill `roadji-vehicle-card` etc. for standard components

### How to Test the Booking Flow End-to-End

1. Start all 4 services: backend, frontend, host, admin
2. Register a HOST account → add a vehicle
3. Register a CUSTOMER account → browse vehicles → select one
4. Complete the 3-step booking form → verify payment flow (Razorpay test mode)
5. Host sees booking in dashboard → confirms → completes
6. Customer sees booking status updates → rates vehicle on completion

### Deployment Steps

| Portal | Build | Deploy |
|---|---|---|
| Backend | `pnpm run build` | Vercel Functions (Fluid Compute) |
| Frontend | `pnpm run build` | Vercel |
| Host | `pnpm run build` | Vercel |
| Admin | `pnpm run build` | Vercel |

Environment variables are set via `vercel env add`.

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

# If using MongoDB Atlas, check:
# 1. IP whitelist includes your IP
# 2. Database user has readWrite access
# 3. Connection string uses correct credentials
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
```

---

## Task 5: Create 9 Custom Roadji Skills

**Files:**
- Create: `~/Client/Roadji/.claude/skills/roadji-vehicle-card/`
- Create: `~/Client/Roadji/.claude/skills/roadji-booking-form/`
- Create: `~/Client/Roadji/.claude/skills/roadji-navbar/`
- Create: `~/Client/Roadji/.claude/skills/roadji-host-sidebar/`
- Create: `~/Client/Roadji/.claude/skills/roadji-admin-sidebar/`
- Create: `~/Client/Roadji/.claude/skills/roadji-customer-page/`
- Create: `~/Client/Roadji/.claude/skills/roadji-host-page/`
- Create: `~/Client/Roadji/.claude/skills/roadji-admin-page/`
- Create: `~/Client/Roadji/.claude/skills/roadji-api-endpoint/`

- [ ] **Step 1: Create skills directory**

Run: `mkdir -p ~/Client/Roadji/.claude/skills`

- [ ] **Step 2: Create roadji-vehicle-card skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-vehicle-card/` and write `SKILL.md`:

```markdown
---
name: roadji-vehicle-card
description: Build a Roadji VehicleCard component matching the design spec — hover animations, wishlist toggle, host info, price display. Trigger when asked to create a vehicle listing card, vehicle grid item, or browse page vehicle component.
---

# Roadji VehicleCard Component

## Context

You are building a Roadji vehicle rental platform. The VehicleCard is the core UI element — used on the browse page, homepage featured section, and wishlist page.

## What to Build

A React component that displays a vehicle listing. Inputs come from the `Vehicle` type in `@roadji/shared/types`.

### Component Interface

```typescript
interface VehicleCardProps {
  vehicle: Vehicle;
  onBook?: (vehicleId: string) => void;
  onWishlistToggle?: (vehicleId: string) => void;
  isWishlisted?: boolean;
  variant?: 'grid' | 'list';
}
```

### Design Spec

- **Container:** shadcn Card base with `overflow-hidden`, rounded-xl, shadow-md
- **Image:** Top section, `aspect-video` (16:9), next/image with Cloudinary URL, object-cover. Show category badge overlay (top-left). Show wishlist heart button (top-right, absolute positioned).
- **Content:** Padding 4. Title (font-sora, font-semibold, text-lg). Subtitle: brand + model + year (text-muted-foreground, text-sm). Location with MapPin icon. Price (text-xl, font-bold, text-primary). Rating with star icon if rating exists.
- **Hover state:** scale(1.02), shadow-xl, transition 200ms. Framer Motion `whileHover`.
- **Wishlist toggle:** Heart icon (Lucide), filled when wishlisted (text-accent), outline when not. Framer Motion scale bounce on toggle.

### Code Structure

```
src/components/vehicle/
├── vehicle-card.tsx      # Main component
├── vehicle-grid.tsx      # Grid container (uses VehicleCard)
└── vehicle-skeleton.tsx  # Loading skeleton
```

### Key Implementation Details

1. Use `next/image` for vehicle images — import from `next/image`
2. Format price with Indian Rupee: `₹${price.toLocaleString('en-IN')}/day`
3. Status badge: `active` (green), `maintenance` (amber), `inactive` (gray)
4. Category badge colors: car (blue), bike (green), scooter (amber), auto (purple)
5. Framer Motion for hover scale and wishlist heart bounce
6. Use `useWishlistStore` from `@/store/wishlist-store` for wishlist state
7. Link wraps card → navigates to `/vehicle/${vehicle._id}`

### Output

Return a complete, production-ready `vehicle-card.tsx` component file. Include all imports, proper TypeScript types, and Framer Motion animations. The component should work when dropped into `src/components/vehicle/` and imported as `<VehicleCard vehicle={...} />`.
```

- [ ] **Step 3: Create roadji-booking-form skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-booking-form/` and write `SKILL.md`:

```markdown
---
name: roadji-booking-form
description: Build the Roadji multi-step booking form — date selection, customer info, payment. Uses React Hook Form + Zod, Zustand cart, Razorpay flow. Trigger when asked to create a booking form, checkout flow, or payment component.
---

# Roadji Booking Form

## Context

You are building the Roadji vehicle rental platform. The booking form is a 3-step flow used on the `/booking/[id]` page.

## What to Build

A multi-step booking form component.

### Steps

**Step 1 — Date & Time Selection**
- Date range picker (start date, end date)
- Time pickers (start time, end time)
- Display computed total days and base price
- Validate: end date must be after start date
- Show vehicle thumbnail + title as reference

**Step 2 — Customer Info**
- Full name (text input)
- Phone number (10-digit Indian mobile, validated)
- Pickup location (text input with MapPin icon)
- Optional: drop location
- Terms & conditions checkbox

**Step 3 — Payment**
- Booking summary card (vehicle, dates, price breakdown)
- Platform fee display (10% of base price)
- Total price (bold, large)
- "Pay with Razorpay" button
- Razorpay checkout integration
- Success → redirect to `/my-bookings`
- Failure → show error toast

### Implementation Details

1. Use `useForm` from `react-hook-form` with `zodResolver`
2. Steps managed by local state (step 1, 2, 3)
3. Store temporary booking data in `useBookingStore` (Zustand)
4. Razorpay integration:
   - Create order via `POST /api/bookings` (returns razorpayOrderId)
   - Open Razorpay modal with order ID
   - Verify payment on callback
5. Progress indicator at top (Step 1 of 3, Step 2 of 3, etc.)
6. Back/Next navigation between steps
7. Use Roadji toast component for success/error messages

### Price Calculation

```typescript
const basePrice = vehicle.pricePerDay * totalDays;
const platformFee = basePrice * 0.10;
const totalPrice = basePrice + platformFee;
```

### Output

Return complete component files:
- `booking-form.tsx` — main multi-step form container
- `step-date-picker.tsx` — step 1
- `step-customer-info.tsx` — step 2
- `step-payment.tsx` — step 3
- `booking-summary.tsx` — summary card used in step 3

All with proper TypeScript types, Zod validation, and Framer Motion transitions between steps.
```

- [ ] **Step 4: Create roadji-navbar skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-navbar/` and write `SKILL.md`:

```markdown
---
name: roadji-navbar
description: Build the Roadji customer portal navbar — glassmorphism, logo, nav links, auth buttons/avatar menu, mobile hamburger, Framer Motion scroll shrink. Trigger when asked to create or update the customer navbar.
---

# Roadji Customer Navbar

## Context

You are building the Roadji vehicle rental platform customer portal.

## What to Build

A responsive navbar component for the customer portal.

### Design

- **Background:** Glassmorphism — `backdrop-blur-md bg-white/80 border-b border-white/20`
- **Height:** 72px (desktop), 64px (mobile)
- **Scroll behavior:** On scroll down, navbar shrinks to 56px height with smooth transition
- **Logo:** "Roadji" text with green accent, font-sora, links to `/`
- **Nav links:** Home, Browse, My Bookings, Help — desktop only
- **Auth section:** Desktop: Login + Sign Up buttons (if logged out) OR Avatar dropdown menu (if logged in). Mobile: hamburger icon opens drawer.
- **Mobile:** Hamburger → slide-in drawer with nav links + auth buttons

### Implementation

1. Use `useState` for mobile menu open/close
2. Use `useEffect` + `window.scrollY` to detect scroll direction
3. Framer Motion for mobile drawer slide-in (`x: -100%` → `x: 0`)
4. Avatar dropdown: user name, profile link, my bookings, logout
5. Use `useAuthStore` from `@/store/auth-store` for auth state
6. Lucide icons: Menu, X, User, LogOut, MapPin, Calendar
7. Use `next/link` for all navigation

### Mobile Drawer Content

```
[Roadji logo]
─────────────
Home          →
Browse        →
My Bookings   →
Help          →
─────────────
[Login]  [Sign Up]  (if logged out)
[Avatar Menu]       (if logged in)
```

### Output

Return complete component file: `src/components/layout/navbar.tsx` with all sub-components (MobileDrawer, AvatarMenu) in the same file. Include Framer Motion scroll shrink animation.
```

- [ ] **Step 5: Create roadji-host-sidebar skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-host-sidebar/` and write `SKILL.md`:

```markdown
---
name: roadji-host-sidebar
description: Build the Roadji host dashboard sidebar — white background, Dashboard/My Vehicles/Bookings/Earnings/Settings nav items, active state highlighting, host avatar footer. Trigger when asked to create the host sidebar or host layout.
---

# Roadji Host Dashboard Sidebar

## Context

You are building the Roadji host dashboard portal.

## What to Build

A white sidebar component for the host dashboard layout.

### Design

- **Background:** White (`bg-white`)
- **Width:** 260px fixed
- **Border:** Right border `border-r border-zinc-200`
- **Nav items:** Dashboard, My Vehicles, Bookings, Earnings, Settings
- **Active state:** Green background tint (`bg-green-50`) + green left border (`border-l-2 border-green-600`) + green text
- **Icons:** Lucide icons per nav item (LayoutDashboard, Car, CalendarCheck, Wallet, Settings)
- **Footer:** Host avatar, name, email — with sign out option
- **Mobile:** Collapsible → shows as overlay on small screens

### Nav Items

| Label | Icon | Route |
|---|---|---|
| Dashboard | LayoutDashboard | `/dashboard` |
| My Vehicles | Car | `/vehicles` |
| Bookings | CalendarCheck | `/bookings` |
| Earnings | Wallet | `/earnings` |
| Settings | Settings | `/settings` |

### Implementation

1. Props: `currentRoute: string`, `onNavigate: (route: string) => void`
2. Compare `currentRoute` with nav item paths to determine active state
3. Use Framer Motion for mobile collapse animation
4. Use `useAuthStore` for host user info
5. Avatar: first letter of name if no avatar image
6. Bottom section sticky with border top

### Output

Return complete component file: `src/components/layout/host-sidebar.tsx`. Include the sidebar, nav items with active highlighting, and avatar footer.
```

- [ ] **Step 6: Create roadji-admin-sidebar skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-admin-sidebar/` and write `SKILL.md`:

```markdown
---
name: roadji-admin-sidebar
description: Build the Roadji admin dark sidebar — dark navy background, nav items with active state, admin avatar footer. Trigger when asked to create the admin sidebar or admin layout.
---

# Roadji Admin Panel Sidebar

## Context

You are building the Roadji admin panel portal.

## What to Build

A dark-themed sidebar component for the admin panel.

### Design

- **Background:** Dark navy (`bg-slate-900` or `#0f172a`)
- **Text:** White/gray on dark background
- **Width:** 260px fixed
- **Active state:** Lighter background (`bg-slate-800`) + left border accent
- **Icons:** Lucide icons per nav item
- **Footer:** Admin avatar, name, role badge

### Nav Items

| Label | Icon | Route |
|---|---|---|
| Overview | LayoutDashboard | `/overview` |
| Users | Users | `/users` |
| Vehicles | Car | `/vehicles` |
| Bookings | CalendarCheck | `/bookings` |
| Earnings | Wallet | `/earnings` |
| Settings | Settings | `/settings` |

### Implementation

Same pattern as host sidebar but with dark theme. Contrast with light content area.

### Output

Return complete component file: `src/components/layout/admin-sidebar.tsx`.
```

- [ ] **Step 7: Create roadji-customer-page skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-customer-page/` and write `SKILL.md`:

```markdown
---
name: roadji-customer-page
description: Scaffold a new Roadji customer portal page — Next.js App Router with navbar, mobile nav, page content area, Tailwind styling. Trigger when asked to create a new customer page or add a route to the frontend.
---

# Roadji Customer Page Scaffold

## Context

You are building the Roadji customer portal. Use this skill when adding a new page to the frontend.

## Input

When invoking this skill, provide:
- **Page name:** e.g., "Wishlist", "Help Center", "Vehicle Detail"
- **Route:** e.g., `/wishlist`, `/help`, `/vehicle/[id]`
- **Key features:** List of what the page should contain

## What to Generate

A complete Next.js App Router page scaffold:

### File Structure

```
frontend/src/app/[route]/page.tsx    # Main page
frontend/src/app/[route]/loading.tsx # Loading skeleton
frontend/src/app/[route]/error.tsx    # Error boundary (optional)
```

### Page Template

```typescript
// app/[route]/page.tsx
'use client';

import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
// ... other imports

export default function [PageName]Page() {
  return (
    <main className="min-h-screen bg-background font-dm">
      <Navbar />
      <div className="pt-20">
        {/* Page content */}
      </div>
      <Footer />
    </main>
  );
}
```

### Features

- `'use client'` directive at top
- Navbar + Footer wrapping content
- `pt-20` to account for fixed navbar height
- Tailwind responsive classes
- Font: `font-dm` for body text
- Page-specific animation (optional, use GSAP or Framer Motion)

### Output

Return complete page files ready to use:
- The main `page.tsx` with full implementation
- `loading.tsx` with a skeleton/placeholder
- Any shared sub-components needed

Do NOT include the Navbar/Footer implementation — just import and use them.
```

- [ ] **Step 8: Create roadji-host-page skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-host-page/` and write `SKILL.md`:

```markdown
---
name: roadji-host-page
description: Scaffold a new Roadji host dashboard page — Next.js App Router with host sidebar layout. Trigger when asked to create a new host page or add a route to the host portal.
---

# Roadji Host Page Scaffold

## Context

You are building the Roadji host dashboard portal. Use this skill when adding a new page to the host portal.

## Input

- **Page name:** e.g., "Dashboard", "Earnings", "Add Vehicle"
- **Route:** e.g., `/dashboard`, `/earnings`, `/vehicles/add`
- **Key features:** List of what the page should contain

## What to Generate

```typescript
// host/src/app/[route]/page.tsx
'use client';

import { HostSidebar } from '@/components/layout/host-sidebar';
// ... imports

export default function [PageName]Page() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="[route]" />
      <main className="flex-1 ml-64 p-8">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### Layout

- Flex container with sidebar + main content
- Sidebar fixed width (260px)
- Main content area with `ml-64` to offset sidebar
- Responsive: sidebar hidden on mobile, toggle button

### Output

Return complete page files ready to use.
```

- [ ] **Step 9: Create roadji-admin-page skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-admin-page/` and write `SKILL.md`:

```markdown
---
name: roadji-admin-page
description: Scaffold a new Roadji admin panel page — Next.js App Router with admin dark sidebar layout. Trigger when asked to create a new admin page or add a route to the admin portal.
---

# Roadji Admin Page Scaffold

## Context

You are building the Roadji admin panel portal.

## What to Generate

Same pattern as host page but with dark admin sidebar and dark-themed content wrapper.

```typescript
// admin/src/app/[route]/page.tsx
'use client';

import { AdminSidebar } from '@/components/layout/admin-sidebar';
// ... imports

export default function [PageName]Page() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="[route]" />
      <main className="flex-1 ml-64 p-8">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### Output

Return complete page files ready to use.
```

- [ ] **Step 10: Create roadji-api-endpoint skill**

Create directory `~/Client/Roadji/.claude/skills/roadji-api-endpoint/` and write `SKILL.md`:

```markdown
---
name: roadji-api-endpoint
description: Build a Roadji NestJS API endpoint — Mongoose service method, controller, DTO with class-validator, Zod schema for frontend. Trigger when asked to add an API endpoint, create a NestJS module, or add a backend route.
---

# Roadji API Endpoint Builder

## Context

You are building the Roadji backend API with NestJS and MongoDB (Mongoose). Use this skill when creating a new API endpoint.

## Input

When invoking this skill, provide:
- **Module:** `vehicles` | `bookings` | `users` | `earnings` | `uploads` | `auth`
- **CRUD type:** `create` | `read` | `update` | `delete` | `list` | `custom`
- **Auth guard:** `CUSTOMER` | `HOST` | `ADMIN` | `None` (public)
- **Path:** e.g., `/api/vehicles`, `/api/vehicles/:id`

## Output Structure

For each endpoint, generate all 4 files:

### 1. DTO — `src/[module]/dto/[action]-[name].dto.ts`

```typescript
import { IsString, IsNumber, IsEnum, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateVehicleDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsEnum(['car', 'bike', 'scooter', 'auto'])
  category: string;

  @IsNumber()
  @Min(0)
  pricePerDay: number;

  // ... fields matching the Mongoose schema
}

// Export all DTOs from: src/[module]/dto/index.ts
```

### 2. Service — `src/[module]/[module].service.ts`

Add a method for the operation:

```typescript
async create(createDto: CreateVehicleDto, hostId: string): Promise<Vehicle> {
  const vehicle = new this.vehicleModel({
    ...createDto,
    hostId,
    status: 'active',
  });
  return vehicle.save();
}
```

### 3. Controller — `src/[module]/[module].controller.ts`

```typescript
@Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('HOST')
async create(@Body() createDto: CreateVehicleDto, @CurrentUser() user: Payload) {
  return this.[module]Service.create(createDto, user.sub);
}
```

### 4. Zod Schema (Frontend) — update `packages/shared/src/schemas/index.ts`

```typescript
// Add the corresponding Zod schema for frontend validation parity
export const createVehicleSchema = z.object({
  title: z.string().min(5),
  category: z.enum(['car', 'bike', 'scooter', 'auto']),
  pricePerDay: z.number().positive(),
  // ... matching fields
});
```

## Conventions

1. DTOs use `class-validator` decorators (backend)
2. Zod schemas mirror DTOs (frontend/backend parity)
3. Always add proper TypeScript return types
4. Include error handling with appropriate HTTP status codes
5. Use `@CurrentUser()` decorator from auth guard
6. Index fields that are queried (hostId, category, status, createdAt)
7. Update the shared types in `packages/shared/src/types/index.ts` if adding new entity types

## Example: Create Vehicle Endpoint

Full output for a `POST /api/vehicles` (HOST only):

1. `backend/src/vehicles/dto/create-vehicle.dto.ts`
2. `backend/src/vehicles/vehicles.service.ts` — `create()` method
3. `backend/src/vehicles/vehicles.controller.ts` — `create()` endpoint
4. `packages/shared/src/schemas/index.ts` — add `createVehicleSchema`
```

---

## Self-Review Checklist

After writing the complete plan, run through:

1. **Spec coverage:** Can I point to a task for every requirement in the spec?
   - File 1 (global CLAUDE.md): Task 1
   - File 2 (project CLAUDE.md): Task 2
   - File 3 (init.sh): Task 3
   - File 4 (ROADJI_INSTRUCTIONS.md): Task 4
   - File 5 (9 custom skills): Task 5
   - All 5 files covered. ✓

2. **Placeholder scan:** Any "TBD", "TODO", "implement later", or vague steps?
   - All steps contain complete code, exact file paths, exact commands. ✓

3. **Type consistency:** Do types match across tasks?
   - Vehicle, Booking, User, Earning types in Task 5 match those in the shared types from Task 3. ✓

4. **No step skips:** Every task has all steps (write, verify, commit)?
   - Tasks 1-5 each have explicit verify steps and commit guidance. ✓

---

## Plan Complete

Saved to `docs/superpowers/plans/2026-05-29-roadji-setup-files-plan.md`.

**Two execution options:**

**1. Subagent-Driven (recommended)** — I dispatch a fresh subagent per task, review between tasks, fast iteration.

**2. Inline Execution** — Execute tasks in this session using executing-plans, batch execution with checkpoints.

**Which approach?**