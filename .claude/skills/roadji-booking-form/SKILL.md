---
name: roadji-booking-form
description: Build the Roadji multi-step booking form — date selection, customer info, payment. Uses React Hook Form + Zod, Zustand cart, Razorpay flow. Trigger when asked to create a booking form, checkout flow, or payment component.
---

# Roadji Booking Form

## Context

You are building the Roadji vehicle rental platform. The booking form is a 3-step flow on `/booking/[id]`.

## What to Build

A multi-step booking form.

### Steps

**Step 1 — Date & Time Selection**
- Date range picker (start date, end date)
- Time pickers (start time, end time)
- Display computed total days and base price
- Validate: end date must be after start date

**Step 2 — Customer Info**
- Full name, phone number (10-digit Indian mobile), pickup location
- Optional: drop location
- Terms & conditions checkbox

**Step 3 — Payment**
- Booking summary card (vehicle, dates, price breakdown)
- Platform fee display (10% of base price)
- Total price (bold, large)
- "Pay with Razorpay" button → Razorpay checkout
- Success → redirect to `/my-bookings`

### Price Calculation

```typescript
const basePrice = vehicle.pricePerDay * totalDays;
const platformFee = basePrice * 0.10;
const totalPrice = basePrice + platformFee;
```

### Implementation Details

1. Use `useForm` from `react-hook-form` with `zodResolver`
2. Steps managed by local state (step 1, 2, 3)
3. Store temporary booking data in `useBookingStore` (Zustand)
4. Razorpay: `POST /api/bookings` returns razorpayOrderId, open modal, verify on callback
5. Progress indicator at top (Step 1 of 3, Step 2 of 3)
6. Back/Next navigation between steps
7. Use Roadji toast for success/error messages

### Output

Return complete component files:
- `booking-form.tsx` — main multi-step form container
- `step-date-picker.tsx` — step 1
- `step-customer-info.tsx` — step 2
- `step-payment.tsx` — step 3
- `booking-summary.tsx` — summary card used in step 3
