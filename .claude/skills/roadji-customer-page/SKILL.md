---
name: roadji-customer-page
description: Scaffold a new Roadji customer portal page — Next.js App Router with navbar, mobile nav, page content area, Tailwind styling. Trigger when asked to create a new customer page or add a route to the frontend.
---

# Roadji Customer Page Scaffold

## Input

When invoking this skill, provide:
- **Page name:** e.g., "Wishlist", "Help Center"
- **Route:** e.g., `/wishlist`, `/help`
- **Key features:** List of what the page should contain

## What to Generate

```typescript
// app/[route]/page.tsx
'use client';

import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function [PageName]Page() {
  return (
    <main className="min-h-screen bg-background font-dm">
      <Navbar />
      <div className="pt-20">
        {/* Page content */}
      </div>
      <Footer />
    </main>
  );
}
```

### File Structure to Generate

- `src/app/[route]/page.tsx` — main page
- `src/app/[route]/loading.tsx` — loading skeleton
- Any shared sub-components needed

## Output

Drop files into `frontend/src/app/[route]/`.
