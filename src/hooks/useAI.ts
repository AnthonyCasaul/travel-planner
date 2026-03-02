// ============================================================
// useAI Hook - AI service interactions
// ============================================================

import { useState, useCallback } from "react";
import {
  generateItinerary,
  generateBudget,
  generateOutfitSuggestions,
  chatWithAI,
} from "../services/aiService";
import { getWeather } from "../services/weatherService";
import { useTripStore } from "../store/tripStore";
import { useChatStore } from "../store/chatStore";
import {
  DayItinerary,
  BudgetBreakdown,
  OutfitSuggestion,
  WeatherData,
  BudgetTier,
  TripType,
} from "../types";
import { daysBetween } from "../utils/helpers";

interface UseAIReturn {
  // State
  isLoadingItinerary: boolean;
  isLoadingBudget: boolean;
  isLoadingOutfits: boolean;
  isLoadingWeather: boolean;
  isLoadingChat: boolean;
  error: string | null;

  // Actions
  fetchItinerary: (
    destination: string,
    startDate: string,
    endDate: string,
    budgetTier: BudgetTier,
    tripType: TripType,
    styles: string[],
  ) => Promise<DayItinerary[] | null>;

  fetchBudget: (
    destination: string,
    startDate: string,
    endDate: string,
    budgetTier: BudgetTier,
    tripType: TripType,
  ) => Promise<BudgetBreakdown | null>;

  fetchOutfits: (
    destination: string,
    tripType: TripType,
    styles: string[],
  ) => Promise<OutfitSuggestion[] | null>;

  fetchWeather: (city: string) => Promise<WeatherData | null>;

  sendChatMessage: (message: string) => Promise<void>;

  clearError: () => void;
}

export const useAI = (): UseAIReturn => {
  const [isLoadingItinerary, setLoadingItinerary] = useState(false);
  const [isLoadingBudget, setLoadingBudget] = useState(false);
  const [isLoadingOutfits, setLoadingOutfits] = useState(false);
  const [isLoadingWeather, setLoadingWeather] = useState(false);
  const [isLoadingChat, setLoadingChat] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatStore = useChatStore();

  const fetchItinerary = useCallback(
    async (
      destination: string,
      startDate: string,
      endDate: string,
      budgetTier: BudgetTier,
      tripType: TripType,
      styles: string[],
    ) => {
      setLoadingItinerary(true);
      setError(null);
      try {
        const result = await generateItinerary(
          destination,
          startDate,
          endDate,
          budgetTier,
          tripType,
          styles,
        );
        if (result.success) {
          return result.data;
        }
        setError(result.error || "Failed to generate itinerary");
        return null;
      } catch (e: any) {
        setError(e.message || "An error occurred");
        return null;
      } finally {
        setLoadingItinerary(false);
      }
    },
    [],
  );

  const fetchBudget = useCallback(
    async (
      destination: string,
      startDate: string,
      endDate: string,
      budgetTier: BudgetTier,
      tripType: TripType,
    ) => {
      setLoadingBudget(true);
      setError(null);
      try {
        const days = daysBetween(startDate, endDate);
        const result = await generateBudget(
          destination,
          days,
          budgetTier,
          tripType,
        );
        if (result.success) {
          return result.data;
        }
        setError(result.error || "Failed to generate budget");
        return null;
      } catch (e: any) {
        setError(e.message || "An error occurred");
        return null;
      } finally {
        setLoadingBudget(false);
      }
    },
    [],
  );

  const fetchOutfits = useCallback(
    async (destination: string, tripType: TripType, styles: string[]) => {
      setLoadingOutfits(true);
      setError(null);
      try {
        const weatherResult = await getWeather(destination);
        const weatherDesc = weatherResult.success
          ? `${weatherResult.data.temperature}°C, ${weatherResult.data.description}`
          : "moderate climate";

        const result = await generateOutfitSuggestions(
          destination,
          weatherDesc,
          tripType,
          styles,
        );
        if (result.success) {
          return result.data;
        }
        setError(result.error || "Failed to generate outfit suggestions");
        return null;
      } catch (e: any) {
        setError(e.message || "An error occurred");
        return null;
      } finally {
        setLoadingOutfits(false);
      }
    },
    [],
  );

  const fetchWeather = useCallback(async (city: string) => {
    setLoadingWeather(true);
    setError(null);
    try {
      const result = await getWeather(city);
      if (result.success) {
        return result.data;
      }
      return null;
    } catch (e: any) {
      setError(e.message || "An error occurred");
      return null;
    } finally {
      setLoadingWeather(false);
    }
  }, []);

  const sendChatMessage = useCallback(
    async (message: string) => {
      setLoadingChat(true);
      chatStore.addMessage("user", message);
      chatStore.setTyping(true);

      try {
        const messages = chatStore.messages.map((m) => ({
          role: m.role,
          content: m.content,
        }));
        messages.push({ role: "user", content: message });

        const result = await chatWithAI(messages);
        if (result.success) {
          chatStore.addMessage("assistant", result.data);
        } else {
          chatStore.addMessage(
            "assistant",
            "Sorry, I encountered an error. Please try again.",
          );
        }
      } catch (e) {
        chatStore.addMessage(
          "assistant",
          "Sorry, something went wrong. Please try again later.",
        );
      } finally {
        chatStore.setTyping(false);
        setLoadingChat(false);
      }
    },
    [chatStore],
  );

  const clearError = useCallback(() => setError(null), []);

  return {
    isLoadingItinerary,
    isLoadingBudget,
    isLoadingOutfits,
    isLoadingWeather,
    isLoadingChat,
    error,
    fetchItinerary,
    fetchBudget,
    fetchOutfits,
    fetchWeather,
    sendChatMessage,
    clearError,
  };
};
