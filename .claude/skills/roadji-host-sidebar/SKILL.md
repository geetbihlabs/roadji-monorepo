---
name: roadji-host-sidebar
description: Build the Roadji host dashboard sidebar — white background, Dashboard/My Vehicles/Bookings/Earnings/Settings nav items, active state highlighting, host avatar footer. Trigger when asked to create the host sidebar or host layout.
---

# Roadji Host Dashboard Sidebar

## Context

You are building the Roadji host dashboard portal.

## Design

- **Background:** White (`bg-white`)
- **Width:** 260px fixed
- **Border:** Right border `border-r border-zinc-200`
- **Active state:** `bg-green-50` + green left border (`border-l-2 border-green-600`) + green text

## Nav Items

| Label | Icon | Route |
|---|---|---|
| Dashboard | LayoutDashboard | `/dashboard` |
| My Vehicles | Car | `/vehicles` |
| Bookings | CalendarCheck | `/bookings` |
| Earnings | Wallet | `/earnings` |
| Settings | Settings | `/settings` |

## Implementation

1. Props: `currentRoute: string`
2. Compare `currentRoute` with nav item paths to determine active state
3. Use Framer Motion for mobile collapse
4. Use `useAuthStore` for host user info
5. Avatar: first letter of name if no avatar image
6. Bottom section sticky with border top

## Output

Return `src/components/layout/host-sidebar.tsx`.
