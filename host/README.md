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
