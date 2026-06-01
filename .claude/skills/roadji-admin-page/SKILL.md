---
name: roadji-admin-page
description: Scaffold a new Roadji admin panel page — Next.js App Router with admin dark sidebar layout. Trigger when asked to create a new admin page or add a route to the admin portal.
---

# Roadji Admin Page Scaffold

## Input

- **Page name:** e.g., "Overview", "Users", "Vehicles"
- **Route:** e.g., `/overview`, `/users`, `/vehicles`
- **Key features:** List of what the page should contain

## What to Generate

```typescript
// app/[route]/page.tsx
'use client';

import { AdminSidebar } from '@/components/layout/admin-sidebar';

export default function [PageName]Page() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="[route]" />
      <main className="flex-1 ml-64 p-8">
        {/* Page content */}
      </main>
    </div>
  );
}
```

## Output

Drop into `admin/src/app/[route]/`.
