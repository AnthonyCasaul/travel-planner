// ============================================================
// Trip Store - Zustand state management for trips
// ============================================================

import { create } from "zustand";
import { Trip, Expense, DayItinerary, Activity } from "../types";
import { generateId } from "../utils/helpers";

export interface TripState {
  trips: Trip[];
  currentTripId: string | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  addTrip: (
    trip: Omit<
      Trip,
      "id" | "createdAt" | "updatedAt" | "expenses" | "bookmarks"
    >,
  ) => string;
  updateTrip: (id: string, updates: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;
  setCurrentTrip: (id: string | null) => void;
  getCurrentTrip: () => Trip | undefined;

  // Itinerary
  setItinerary: (tripId: string, itinerary: DayItinerary[]) => void;
  toggleBookmark: (tripId: string, activityId: string) => void;

  // Expenses
  addExpense: (expense: Omit<Expense, "id" | "createdAt">) => void;
  removeExpense: (tripId: string, expenseId: string) => void;
  getTripExpenses: (tripId: string) => Expense[];

  // Loading
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTripStore = create<TripState>((set, get) => ({
  trips: [],
  currentTripId: null,
  isLoading: false,
  error: null,

  addTrip: (tripData) => {
    const id = generateId();
    const now = new Date().toISOString();
    const newTrip: Trip = {
      ...tripData,
      id,
      expenses: [],
      bookmarks: [],
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ trips: [...state.trips, newTrip] }));
    return id;
  },

  updateTrip: (id, updates) => {
    set((state) => ({
      trips: state.trips.map((t) =>
        t.id === id
          ? { ...t, ...updates, updatedAt: new Date().toISOString() }
          : t,
      ),
    }));
  },

  deleteTrip: (id) => {
    set((state) => ({
      trips: state.trips.filter((t) => t.id !== id),
      currentTripId: state.currentTripId === id ? null : state.currentTripId,
    }));
  },

  setCurrentTrip: (id) => set({ currentTripId: id }),

  getCurrentTrip: () => {
    const { trips, currentTripId } = get();
    return trips.find((t) => t.id === currentTripId);
  },

  setItinerary: (tripId, itinerary) => {
    set((state) => ({
      trips: state.trips.map((t) =>
        t.id === tripId
          ? { ...t, itinerary, updatedAt: new Date().toISOString() }
          : t,
      ),
    }));
  },

  toggleBookmark: (tripId, activityId) => {
    set((state) => ({
      trips: state.trips.map((t) => {
        if (t.id !== tripId) return t;
        const bookmarks = t.bookmarks.includes(activityId)
          ? t.bookmarks.filter((b: string) => b !== activityId)
          : [...t.bookmarks, activityId];
        const itinerary = t.itinerary.map((day: DayItinerary) => ({
          ...day,
          activities: day.activities.map((a: Activity) =>
            a.id === activityId ? { ...a, isBookmarked: !a.isBookmarked } : a,
          ),
        }));
        return {
          ...t,
          bookmarks,
          itinerary,
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  },

  addExpense: (expenseData) => {
    const expense: Expense = {
      ...expenseData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({
      trips: state.trips.map((t) =>
        t.id === expenseData.tripId
          ? {
              ...t,
              expenses: [...t.expenses, expense],
              updatedAt: new Date().toISOString(),
            }
          : t,
      ),
    }));
  },

  removeExpense: (tripId, expenseId) => {
    set((state) => ({
      trips: state.trips.map((t) =>
        t.id === tripId
          ? {
              ...t,
              expenses: t.expenses.filter((e: Expense) => e.id !== expenseId),
              updatedAt: new Date().toISOString(),
            }
          : t,
      ),
    }));
  },

  getTripExpenses: (tripId) => {
    const trip = get().trips.find((t) => t.id === tripId);
    return trip?.expenses || [];
  },

  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
