import { create } from 'zustand';

interface WishlistState {
  items: string[];
  add: (vehicleId: string) => void;
  remove: (vehicleId: string) => void;
  toggle: (vehicleId: string) => void;
  isWishlisted: (vehicleId: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],

  add: (vehicleId: string) =>
    set((state) => ({
      items: state.items.includes(vehicleId) ? state.items : [...state.items, vehicleId],
    })),

  remove: (vehicleId: string) =>
    set((state) => ({
      items: state.items.filter((id) => id !== vehicleId),
    })),

  toggle: (vehicleId: string) => {
    const { items, add, remove } = get();
    if (items.includes(vehicleId)) {
      remove(vehicleId);
    } else {
      add(vehicleId);
    }
  },

  isWishlisted: (vehicleId: string) => get().items.includes(vehicleId),

  clear: () => set({ items: [] }),
}));
