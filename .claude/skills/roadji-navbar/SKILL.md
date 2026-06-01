---
name: roadji-navbar
description: Build the Roadji customer portal navbar — glassmorphism, logo, nav links, auth buttons/avatar menu, mobile hamburger, Framer Motion scroll shrink. Trigger when asked to create or update the customer navbar.
---

# Roadji Customer Navbar

## Context

You are building the Roadji customer portal. Create the responsive navbar component.

## Design

- **Background:** Glassmorphism — `backdrop-blur-md bg-white/80 border-b border-white/20`
- **Height:** 72px (desktop), 64px (mobile)
- **Scroll behavior:** On scroll down, navbar shrinks to 56px, smooth transition
- **Logo:** "Roadji" text with green accent, font-sora, links to `/`
- **Nav links:** Home, Browse, My Bookings, Help — desktop only
- **Auth section:** Desktop: Login + Sign Up or Avatar dropdown menu. Mobile: hamburger → drawer.

## Implementation

1. `useState` for mobile menu open/close
2. `useEffect` + `window.scrollY` to detect scroll direction
3. Framer Motion for mobile drawer slide-in (`x: -100%` → `x: 0`)
4. Avatar dropdown: user name, profile link, my bookings, logout
5. Use `useAuthStore` from `@/store/auth-store`
6. Lucide icons: Menu, X, User, LogOut, MapPin, Calendar
7. Use `next/link` for all navigation

## Output

Return `src/components/layout/navbar.tsx` with all components (MobileDrawer, AvatarMenu) in one file.
