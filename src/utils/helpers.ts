// ============================================================
// Utility Helpers
// ============================================================

import { ActivityCategory } from "../types";
import { CATEGORY_CONFIG } from "./constants";

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

/**
 * Format a date string to a readable format
 */
export const formatDate = (
  dateStr: string,
  format: "short" | "long" | "month-day" = "short",
): string => {
  const date = new Date(dateStr);
  switch (format) {
    case "long":
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    case "month-day":
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    case "short":
    default:
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
  }
};

/**
 * Calculate the number of days between two dates
 */
export const daysBetween = (start: string, end: string): number => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Format currency
 */
export const formatCurrency = (
  amount: number,
  currency: string = "USD",
): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Get category configuration
 */
export const getCategoryConfig = (category: ActivityCategory) => {
  return CATEGORY_CONFIG[category] || CATEGORY_CONFIG.culture;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + "...";
};

/**
 * Delay helper for animations
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Calculate total expenses by category
 */
export const calculateExpensesByCategory = (
  expenses: { category: ActivityCategory; amount: number }[],
): Record<string, number> => {
  return expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    },
    {} as Record<string, number>,
  );
};

/**
 * Get greeting based on time of day
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

/**
 * Validate date range
 */
export const isValidDateRange = (start: string, end: string): boolean => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return startDate < endDate && startDate >= new Date();
};

/**
 * Temperature conversion
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round((celsius * 9) / 5 + 32);
};
