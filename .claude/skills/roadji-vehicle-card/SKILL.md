---
name: roadji-vehicle-card
description: Build a Roadji VehicleCard component — hover animations, wishlist toggle, host info, price display. Trigger when asked to create a vehicle listing card, vehicle grid item, or browse page vehicle component.
---

# Roadji VehicleCard Component

## Context

You are building a Roadji vehicle rental platform. The VehicleCard is the core UI element — used on the browse page, homepage featured section, and wishlist page.

## What to Build

A React component that displays a vehicle listing.

### Inputs

```typescript
interface VehicleCardProps {
  vehicle: Vehicle;
  onBook?: (vehicleId: string) => void;
  onWishlistToggle?: (vehicleId: string) => void;
  isWishlisted?: boolean;
  variant?: 'grid' | 'list';
}
```

The `Vehicle` type is in `@roadji/shared/types`.

### Design

- **Container:** shadcn Card base, `overflow-hidden`, rounded-xl, shadow-md
- **Image:** Top section, `aspect-video`, next/image with Cloudinary URL, object-cover. Category badge overlay (top-left). Wishlist heart button (top-right, absolute).
- **Content:** Padding 4. Title (font-sora, font-semibold, text-lg). Subtitle: brand + model + year (text-muted-foreground, text-sm). Location with MapPin icon. Price (`₹${price.toLocaleString('en-IN')}/day`). Rating with star icon if rating exists.
- **Hover state:** scale(1.02), shadow-xl, transition 200ms. Framer Motion `whileHover`.
- **Wishlist toggle:** Heart icon (Lucide), filled when wishlisted (text-accent), outline when not. Framer Motion scale bounce.

### Code Structure

```
src/components/vehicle/
├── vehicle-card.tsx      # Main component
├── vehicle-grid.tsx      # Grid container
└── vehicle-skeleton.tsx  # Loading skeleton
```

### Implementation Details

1. Use `next/image` for vehicle images
2. Format price: `₹${price.toLocaleString('en-IN')}/day`
3. Status badge: `active` (green), `maintenance` (amber), `inactive` (gray)
4. Category badge colors: car (blue), bike (green), scooter (amber), auto (purple)
5. Framer Motion for hover scale and wishlist heart bounce
6. Use `useWishlistStore` from `@/store/wishlist-store`
7. Link wraps card → navigates to `/vehicle/${vehicle._id}`

### Output

Return complete, production-ready `vehicle-card.tsx`. Include all imports, proper TypeScript types, Framer Motion animations. Drop into `src/components/vehicle/` and import as `<VehicleCard vehicle={...} />`.
