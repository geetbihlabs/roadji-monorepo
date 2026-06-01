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
│   ├── ROADJI_INSTRUCTIONS.md   # Agent guide — read this first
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
