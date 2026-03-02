// ============================================================
// User Store - Preferences, profile, and app settings
// ============================================================

import { create } from "zustand";
import { UserPreferences, TravelStyle, BudgetTier } from "../types";

export interface UserState {
  preferences: UserPreferences;
  isOnboarded: boolean;

  // Actions
  setOnboarded: (value: boolean) => void;
  setTravelStyles: (styles: TravelStyle[]) => void;
  setBudgetRange: (tier: BudgetTier) => void;
  setFavoriteDestinations: (destinations: string[]) => void;
  setCurrency: (currency: string) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  resetPreferences: () => void;
}

const defaultPreferences: UserPreferences = {
  travelStyles: [],
  budgetRange: "mid-range",
  favoriteDestinations: [],
  currency: "USD",
  onboardingCompleted: false,
};

export const useUserStore = create<UserState>((set) => ({
  preferences: defaultPreferences,
  isOnboarded: false,

  setOnboarded: (value) =>
    set((state) => ({
      isOnboarded: value,
      preferences: { ...state.preferences, onboardingCompleted: value },
    })),

  setTravelStyles: (styles) =>
    set((state) => ({
      preferences: { ...state.preferences, travelStyles: styles },
    })),

  setBudgetRange: (tier) =>
    set((state) => ({
      preferences: { ...state.preferences, budgetRange: tier },
    })),

  setFavoriteDestinations: (destinations) =>
    set((state) => ({
      preferences: { ...state.preferences, favoriteDestinations: destinations },
    })),

  setCurrency: (currency) =>
    set((state) => ({
      preferences: { ...state.preferences, currency: currency },
    })),

  updatePreferences: (updates) =>
    set((state) => ({
      preferences: { ...state.preferences, ...updates },
    })),

  resetPreferences: () =>
    set({ preferences: defaultPreferences, isOnboarded: false }),
}));
