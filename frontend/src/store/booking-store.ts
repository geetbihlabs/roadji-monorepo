import { create } from 'zustand';

interface BookingState {
  vehicleId: string | null;
  startDate: string | null;
  endDate: string | null;
  startTime: string;
  endTime: string;
  pickupLocation: string;
  totalDays: number;
  basePrice: number;
  platformFee: number;
  totalPrice: number;
  customerInfo: { name: string; phone: string } | null;
  setBookingData: (data: Partial<BookingState>) => void;
  reset: () => void;
}

const initial = {
  vehicleId: null,
  startDate: null,
  endDate: null,
  startTime: '10:00',
  endTime: '10:00',
  pickupLocation: '',
  totalDays: 1,
  basePrice: 0,
  platformFee: 0,
  totalPrice: 0,
  customerInfo: null,
};

export const useBookingStore = create<BookingState>((set) => ({
  ...initial,

  setBookingData: (data) => set((state) => {
    const updated = { ...state, ...data };
    if (updated.startDate && updated.endDate) {
      const start = new Date(updated.startDate);
      const end = new Date(updated.endDate);
      const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
      const basePrice = days * (data as any).pricePerDay || state.basePrice;
      const platformFee = Math.round(basePrice * 0.10);
      return { ...updated, totalDays: days, basePrice, platformFee, totalPrice: basePrice + platformFee };
    }
    return updated;
  }),

  reset: () => set(initial),
}));