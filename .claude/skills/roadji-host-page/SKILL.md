---
name: roadji-host-page
description: Scaffold a new Roadji host dashboard page — Next.js App Router with host sidebar layout. Trigger when asked to create a new host page or add a route to the host portal.
---

# Roadji Host Page Scaffold

## Input

- **Page name:** e.g., "Dashboard", "Earnings", "Add Vehicle"
- **Route:** e.g., `/dashboard`, `/earnings`, `/vehicles/add`
- **Key features:** List of what the page should contain

## What to Generate

```typescript
// app/[route]/page.tsx
'use client';

import { HostSidebar } from '@/components/layout/host-sidebar';

export default function [PageName]Page() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="[route]" />
      <main className="flex-1 ml-64 p-8">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### Layout

- Flex container: sidebar + main content
- Sidebar fixed width (260px)
- Main content `ml-64` to offset sidebar
- Responsive: sidebar hidden on mobile

## Output

Drop into `host/src/app/[route]/`.
