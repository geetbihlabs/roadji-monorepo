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
