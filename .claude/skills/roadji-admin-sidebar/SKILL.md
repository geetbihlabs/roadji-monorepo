---
name: roadji-admin-sidebar
description: Build the Roadji admin dark sidebar — dark navy background, nav items with active state, admin avatar footer. Trigger when asked to create the admin sidebar or admin layout.
---

# Roadji Admin Panel Sidebar

## Context

You are building the Roadji admin panel portal.

## Design

- **Background:** Dark navy (`bg-slate-900` or `#0f172a`)
- **Text:** White/gray on dark background
- **Width:** 260px fixed
- **Active state:** Lighter background (`bg-slate-800`) + left border accent

## Nav Items

| Label | Icon | Route |
|---|---|---|
| Overview | LayoutDashboard | `/overview` |
| Users | Users | `/users` |
| Vehicles | Car | `/vehicles` |
| Bookings | CalendarCheck | `/bookings` |
| Earnings | Wallet | `/earnings` |
| Settings | Settings | `/settings` |

## Output

Return `src/components/layout/admin-sidebar.tsx`.
