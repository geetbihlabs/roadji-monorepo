---
name: roadji-api-endpoint
description: Build a Roadji NestJS API endpoint — Mongoose service method, controller, DTO with class-validator, Zod schema for frontend. Trigger when asked to add an API endpoint, create a NestJS module, or add a backend route.
---

# Roadji API Endpoint Builder

## Input

When invoking this skill, provide:
- **Module:** `vehicles` | `bookings` | `users` | `earnings` | `uploads` | `auth`
- **CRUD type:** `create` | `read` | `update` | `delete` | `list` | `custom`
- **Auth guard:** `CUSTOMER` | `HOST` | `ADMIN` | `None` (public)
- **Path:** e.g., `/api/vehicles`, `/api/vehicles/:id`

## Output Structure

### 1. DTO

`src/[module]/dto/[action]-[name].dto.ts`

```typescript
import { IsString, IsNumber, IsEnum, IsOptional, IsArray } from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsEnum(['car', 'bike', 'scooter', 'auto'])
  category: string;

  @IsNumber()
  @Min(0)
  pricePerDay: number;
}
```

### 2. Service

`src/[module]/[module].service.ts` — add method:

```typescript
async create(createDto: CreateVehicleDto, hostId: string): Promise<Vehicle> {
  const vehicle = new this.vehicleModel({ ...createDto, hostId, status: 'active' });
  return vehicle.save();
}
```

### 3. Controller

`src/[module]/[module].controller.ts` — add endpoint:

```typescript
@Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('HOST')
async create(@Body() createDto: CreateVehicleDto, @CurrentUser() user: Payload) {
  return this.[module]Service.create(createDto, user.sub);
}
```

### 4. Zod Schema

Update `packages/shared/src/schemas/index.ts` with matching Zod schema:

```typescript
export const createVehicleSchema = z.object({
  title: z.string().min(5),
  category: z.enum(['car', 'bike', 'scooter', 'auto']),
  pricePerDay: z.number().positive(),
});
```

## Conventions

1. DTOs use `class-validator` (backend)
2. Zod schemas mirror DTOs (frontend/backend parity)
3. Always add proper TypeScript return types
4. Use `@CurrentUser()` decorator from auth guard
5. Index fields that are queried
6. Update `packages/shared/src/types/index.ts` if adding new entity types
