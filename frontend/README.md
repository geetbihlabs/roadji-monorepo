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
