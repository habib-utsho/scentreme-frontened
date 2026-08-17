import { create } from "zustand";

// Client-only UI state that no other part of the app needs to read
// server data for - a legitimate use of Zustand alongside TanStack Query,
// which owns all server-derived state (see hooks/use-auth.ts).
interface UiState {
  isMobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMobileNavOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  toggleMobileNav: () => set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
}));
