// ============================================================
// Travel Planner App - Core Type Definitions
// ============================================================

// ---- User & Preferences ----

export type TravelStyle =
  | "adventure"
  | "cultural"
  | "relaxation"
  | "foodie"
  | "luxury"
  | "backpacking"
  | "business";
export type BudgetTier = "budget" | "mid-range" | "luxury";
export type TripType = "solo" | "couple" | "family" | "group" | "business";

export interface UserPreferences {
  travelStyles: TravelStyle[];
  budgetRange: BudgetTier;
  favoriteDestinations: string[];
  currency: string;
  onboardingCompleted: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  preferences: UserPreferences;
  createdAt: string;
}

// ---- Trip ----

export interface Trip {
  id: string;
  destination: string;
  country: string;
  countryCode: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  budgetTier: BudgetTier;
  tripType: TripType;
  travelStyles: TravelStyle[];
  itinerary: DayItinerary[];
  budgetBreakdown?: BudgetBreakdown;
  outfitSuggestions?: OutfitSuggestion[];
  expenses: Expense[];
  bookmarks: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DayItinerary {
  day: number;
  date: string;
  title: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  timeSlot: string;
  duration: string;
  estimatedCost: number;
  currency: string;
  location?: string;
  imageUrl?: string;
  isBookmarked: boolean;
  rating?: number;
}

export type ActivityCategory =
  | "adventure"
  | "food"
  | "culture"
  | "relaxation"
  | "nightlife"
  | "shopping"
  | "transport"
  | "accommodation";

// ---- Budget ----

export interface BudgetBreakdown {
  totalEstimated: number;
  currency: string;
  categories: BudgetCategory[];
  dailyAverage: number;
  tiers: {
    budget: BudgetTierDetail;
    midRange: BudgetTierDetail;
    luxury: BudgetTierDetail;
  };
}

export interface BudgetCategory {
  name: string;
  icon: string;
  estimated: number;
  actual: number;
  percentage: number;
}

export interface BudgetTierDetail {
  dailyFood: number;
  transportation: number;
  accommodation: number;
  activities: number;
  total: number;
}

// ---- Outfit / What to Wear ----

export interface OutfitSuggestion {
  id: string;
  occasion: string;
  items: string[];
  tips: string[];
  weatherNote: string;
  culturalNote: string;
  imageUrl?: string;
}

// ---- Weather ----

export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  description: string;
  icon: string;
  windSpeed: number;
  forecast: WeatherForecast[];
}

export interface WeatherForecast {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
}

// ---- Expense Tracking ----

export interface Expense {
  id: string;
  tripId: string;
  category: ActivityCategory;
  description: string;
  amount: number;
  currency: string;
  date: string;
  createdAt: string;
}

// ---- AI Chat ----

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  suggestions?: string[];
}

// ---- Trending / Explore ----

export interface TrendingDestination {
  id: string;
  name: string;
  country: string;
  imageUrl: string;
  description: string;
  rating: number;
  averageBudget: number;
  currency: string;
  bestSeason: string;
  tags: string[];
}

// ---- Navigation ----

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: undefined;
  CreateTrip: undefined;
  TripDetails: { tripId: string };
  AIChat: { tripId?: string };
  ExpenseTracker: { tripId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Chat: undefined;
  Profile: undefined;
};

// ---- API Responses ----

export interface AIResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface CurrencyRate {
  code: string;
  name: string;
  rate: number;
}
