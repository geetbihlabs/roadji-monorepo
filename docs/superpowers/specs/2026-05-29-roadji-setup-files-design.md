# Roadji Setup Files — Design Specification

## Context

Roadji is a vehicle rental platform (Next.js + NestJS + MongoDB) with 3 portals, 21 pages, and a full tech stack (Tailwind, shadcn, GSAP, Framer Motion, Lenis, Aceternity UI, Magic UI). Before coding begins, the project needs foundational setup files so future agents can work independently, Claude Code has the right context and guardrails, and the scaffold is reproducible.

**What prompted this:** We realized there's no CLAUDE.md, no init script, no agent instructions, and no project skills. A future agent or a fresh session would lack all context.

---

## Design

### Files to Create

```
~/.claude/CLAUDE.md                          # Global rules (tech stack, auth patterns, file policy)
Roadji/CLAUDE.md                            # Project context (overview, phase, tasks — top of every session)
Roadji/init.sh                              # Template-based scaffold script
Roadji/docs/ROADJI_INSTRUCTIONS.md          # Comprehensive agent guide
Roadji/.claude/skills/                      # Custom Roadji skills
```

---

## File 1: `~/.claude/CLAUDE.md` — Global Rules

**Purpose:** Rules that apply to every Claude Code session on this machine, regardless of project.

**Contents:**

- **Tech Stack Defaults** — When asked to build a web app, always default to: Next.js (App Router), NestJS, MongoDB (Mongoose), Tailwind CSS + shadcn/ui, GSAP + Lenis + Framer Motion. Never suggest alternative stacks unless the user explicitly asks.
- **Auth Patterns** — Always use JWT auth with role-based guards (CUSTOMER, HOST, ADMIN). Always use Zod for validation schemas. Never skip auth or use hardcoded credentials.
- **File Creation Policy** — Before creating files: explain what each file does. If creating 3 or more files at once, pause and confirm. Prefer editing existing files to creating new ones.
- **No Alias Attribution** — Keep commit messages concise and focused on changes. Do not add "Co-Authored-By: Claude" or any Claude attribution to commit messages.
- **Database Operations** — Always show the FULL script/command before running any MongoDB or database operation. Display the complete query or script and wait for explicit confirmation.

---

## File 2: `Roadji/CLAUDE.md` — Project Context

**Purpose:** Always loaded at the top of every Roadji session. Gives Claude immediate context without needing to explore.

**Contents (in order):**

1. **Project Overview** — Roadji: vehicle rental platform in India. 3 portals: Customer (9 pages), Host (6 pages), Admin (6 pages). Stack: Next.js + NestJS + MongoDB.
2. **Current Phase** — Phase 0: Setup files being created. See `docs/roadji-plan.md` for full implementation plan.
3. **Pending Tasks** — List of what's remaining from the implementation plan.
4. **Tech Stack Summary** — Quick reference: frontend (Next.js 16, Tailwind, shadcn, GSAP, Lenis, Framer Motion, Aceternity UI, Magic UI), backend (NestJS, Mongoose, JWT, Razorpay, Cloudinary).
5. **Directory Structure** — Brief tree showing `backend/`, `frontend/`, `host/`, `admin/`, `packages/shared/`, `docs/`, `.claude/skills/`.
6. **Design Files** — Link to extracted prototype: `/tmp/design_extract/roadji/`.
7. **Plan & Specs** — Link to `docs/roadji-plan.md` and `docs/superpowers/specs/`.
8. **Custom Skills** — List available custom skills in `.claude/skills/`.
9. **Agent Instructions** — Link to `docs/ROADJI_INSTRUCTIONS.md`.

---

## File 3: `Roadji/init.sh` — Template-Based Scaffold Script

**Purpose:** Interactive shell script that scaffolds all 4 project directories and outputs template config files. User reviews templates before running `npm install`.

**Behavior:**

1. **Welcome banner** explaining what it does.
2. **Check prerequisites** — Node.js >= 20, npm/pnpm, MongoDB running (or connection string ready).
3. **Scaffold 5 directories:**

   ```
   backend/              # NestJS API
   frontend/            # Customer portal
   host/               # Host dashboard
   admin/              # Admin panel
   packages/shared/    # Shared types + Zod schemas + CSS tokens
   ```

4. **For each directory:**
   - Create `package.json` with exact versions, scripts, dependencies
   - Create `tsconfig.json` tuned for the project type
   - Create `tailwind.config.ts` with Roadji design tokens
   - Create `.env.example` with all required env vars (no real values)
   - Create `README.md` with setup instructions
5. **Output:** After scaffolding, display all template files and ask for confirmation before running `npm install`.
6. **Create shared `packages/shared/`** first, then others, since portals depend on it.
7. **Skip:** Don't run `npm install` automatically — user reviews first.

**Output structure per portal:**
- `package.json` — exact deps with versions
- `tsconfig.json` — TypeScript config
- `tailwind.config.ts` — Tailwind + shadcn tokens
- `.env.example` — All env var keys, no real values
- `README.md` — Per-portal setup instructions

**Env vars needed across portals:**
```
# Backend
MONGODB_URI=mongodb://localhost:27017/roadji
JWT_SECRET=
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
PORT=3001

# Frontend / Host / Admin
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Auth (shared)
JWT_SECRET=
```

---

## File 4: `Roadji/docs/ROADJI_INSTRUCTIONS.md` — Comprehensive Agent Guide

**Purpose:** Future agents (or fresh Claude sessions) can work on Roadji without any prior context. This is the single source of truth.

**Sections:**

### 1. Project Overview
- What Roadji is, the three portals, the business model (vehicle rentals in India, Agartala/Tripura focus)
- Current development phase and what's been built

### 2. Architecture
- Monorepo structure: `backend/`, `frontend/`, `host/`, `admin/`, `packages/shared/`
- API gateway pattern: all portals talk to `backend/`
- Auth flow: JWT issued by backend, stored in localStorage/cookies per portal
- Database: MongoDB with 4 main collections: users, vehicles, bookings, earnings

### 3. Tech Stack Reference
- Complete dependency table: package, version, purpose
- Key libraries and their use cases
- Font setup (Sora + DM Sans via next/font + fontsource)

### 4. Design System
- CSS token reference (all --primary, --green, --amber, --radius, --shadow values)
- Component library: shadcn/ui components used
- Animation approach: GSAP for hero/scroll, Framer Motion for UI, Lenis for smooth scroll
- Aceternity UI and Magic UI components used

### 5. API Reference
- Base URL: `http://localhost:3001` (dev) / env var in prod
- Authentication: Bearer token in Authorization header
- Role-based access: CUSTOMER, HOST, ADMIN guards
- All endpoints with request/response shapes

### 6. Data Models
- User, Vehicle, Booking, Earning schemas
- Status enums for each entity
- Relationships between collections

### 7. Frontend Conventions
- Component file structure: `components/ui/` (shadcn), `components/` (custom)
- Page structure per portal
- State management: Zustand for auth + wishlist + cart
- Form handling: React Hook Form + Zod
- Animation patterns: when to use GSAP vs Framer Motion vs CSS

### 8. Backend Conventions
- NestJS module structure
- Mongoose schema patterns
- DTO validation with class-validator
- Guard usage per endpoint
- File upload flow (Multer → Cloudinary)

### 9. Workflow
- How to add a new page
- How to add a new API endpoint
- How to add a new component
- How to test the booking flow end-to-end
- Deployment steps per portal

### 10. Key Files & Locations
- Design prototype: `/tmp/design_extract/roadji/`
- Plan: `docs/roadji-plan.md`
- Specs: `docs/superpowers/specs/`
- Custom skills: `.claude/skills/`
- Global CLAUDE.md: `~/.claude/CLAUDE.md`

### 11. Troubleshooting
- Common issues and fixes
- MongoDB connection problems
- Port conflicts between portals
- Tailwind/shadcn config issues

---

## File 5: `Roadji/.claude/skills/` — Custom Roadji Skills

**Purpose:** Accelerate common development tasks. Each skill is a prompt template that tells a subagent exactly how to build a Roadji component or page.

**Initial skills to create:**

### `roadji-vehicle-card`
Builds a `VehicleCard` component matching the design spec. Inputs: vehicle data shape, onClick, onBook handlers. Outputs: complete React component with Framer Motion animations, shadcn Card base, wishlist toggle, host info, price display.

### `roadji-booking-form`
Builds the multi-step booking form (C4). Inputs: vehicleId, price. Outputs: 3-step form (date selection → customer info → payment) using React Hook Form + Zod, Zustand cart integration, Razorpay flow.

### `roadji-navbar`
Builds the responsive customer navbar. Inputs: auth state (logged-in vs logged-out). Outputs: glassmorphism navbar with Logo, nav links, auth buttons/avatar menu, mobile hamburger drawer, Framer Motion scroll shrink animation.

### `roadji-host-sidebar`
Builds the host dashboard sidebar. Inputs: current route, onNavigate. Outputs: white sidebar with nav items (Dashboard, My Vehicles, Bookings, Earnings, Settings), active state highlighting, host avatar footer.

### `roadji-admin-sidebar`
Builds the admin dark sidebar. Inputs: current route, onNavigate. Outputs: dark navy sidebar with admin nav items, active state, admin avatar footer.

### `roadji-customer-page`
Scaffolds a new customer portal page. Inputs: page name, route, key features. Outputs: Next.js App Router page with navbar, mobile nav, page content area, Tailwind styling.

### `roadji-host-page`
Scaffolds a new host portal page. Inputs: page name, route. Outputs: Next.js App Router page with host sidebar layout, page content.

### `roadji-admin-page`
Scaffolds a new admin portal page. Inputs: page name, route. Outputs: Next.js App Router page with admin dark sidebar layout, page content.

### `roadji-api-endpoint`
Builds a NestJS API endpoint. Inputs: module (vehicles, bookings, users, etc.), CRUD type, auth guard. Outputs: Mongoose service method, controller endpoint, DTO with class-validator decorators, Zod schema for frontend sharing.

---

## Implementation Notes

- The `init.sh` script should be idempotent — running it twice shouldn't break anything.
- The custom skills use the same prompt structure: brief, scoped task → expected output format → constraints from the design spec.
- `ROADJI_INSTRUCTIONS.md` should be the first thing a new agent reads after `CLAUDE.md`.
- All env var values in `.env.example` should have placeholder comments explaining what goes there.
- The `init.sh` should print a clear "NEXT STEPS" section at the end listing what to do after scaffolding (e.g., "1. Fill in .env files, 2. Run npm install in each directory, 3. Start MongoDB, 4. Run init-db script").

---

## Verification

- `init.sh` runs without errors on a fresh macOS/Linux machine with Node 20+
- After scaffolding, each portal has a working `npm run dev` that starts without errors
- `ROADJI_INSTRUCTIONS.md` is complete enough that a new Claude Code session reading only that file + the plan can make meaningful contributions
- Custom skills produce components that match the design prototype visual output
- All env vars are documented with example values or placeholders
