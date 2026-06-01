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
