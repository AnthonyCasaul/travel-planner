// ============================================================
// App Constants
// ============================================================

export const APP_NAME = "TravelMate";
export const APP_VERSION = "1.0.0";

// API Endpoints (using GitHub Models marketplace)
export const API_CONFIG = {
  OPENAI_BASE_URL: "https://models.inference.ai.azure.com",
  WEATHER_BASE_URL: "https://api.openweathermap.org/data/2.5",
  CURRENCY_BASE_URL: "https://api.exchangerate-api.com/v4",
  MODEL: "gpt-4o",
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: "user_preferences",
  ONBOARDING_COMPLETED: "onboarding_completed",
  SAVED_TRIPS: "saved_trips",
  THEME_MODE: "theme_mode",
  API_KEY: "api_key",
  CHAT_HISTORY: "chat_history",
} as const;

// Popular Destinations (city + country)
export const DESTINATIONS = [
  { city: "Tokyo", country: "Japan", code: "JP" },
  { city: "Osaka", country: "Japan", code: "JP" },
  { city: "Kyoto", country: "Japan", code: "JP" },
  { city: "Paris", country: "France", code: "FR" },
  { city: "Nice", country: "France", code: "FR" },
  { city: "Lyon", country: "France", code: "FR" },
  { city: "Bali", country: "Indonesia", code: "ID" },
  { city: "Jakarta", country: "Indonesia", code: "ID" },
  { city: "New York", country: "United States", code: "US" },
  { city: "Los Angeles", country: "United States", code: "US" },
  { city: "San Francisco", country: "United States", code: "US" },
  { city: "Miami", country: "United States", code: "US" },
  { city: "Chicago", country: "United States", code: "US" },
  { city: "Las Vegas", country: "United States", code: "US" },
  { city: "Honolulu", country: "United States", code: "US" },
  { city: "Barcelona", country: "Spain", code: "ES" },
  { city: "Madrid", country: "Spain", code: "ES" },
  { city: "Rome", country: "Italy", code: "IT" },
  { city: "Venice", country: "Italy", code: "IT" },
  { city: "Milan", country: "Italy", code: "IT" },
  { city: "Florence", country: "Italy", code: "IT" },
  { city: "London", country: "United Kingdom", code: "GB" },
  { city: "Edinburgh", country: "United Kingdom", code: "GB" },
  { city: "Amsterdam", country: "Netherlands", code: "NL" },
  { city: "Berlin", country: "Germany", code: "DE" },
  { city: "Munich", country: "Germany", code: "DE" },
  { city: "Bangkok", country: "Thailand", code: "TH" },
  { city: "Phuket", country: "Thailand", code: "TH" },
  { city: "Chiang Mai", country: "Thailand", code: "TH" },
  { city: "Singapore", country: "Singapore", code: "SG" },
  { city: "Seoul", country: "South Korea", code: "KR" },
  { city: "Busan", country: "South Korea", code: "KR" },
  { city: "Sydney", country: "Australia", code: "AU" },
  { city: "Melbourne", country: "Australia", code: "AU" },
  { city: "Dubai", country: "UAE", code: "AE" },
  { city: "Abu Dhabi", country: "UAE", code: "AE" },
  { city: "Istanbul", country: "Turkey", code: "TR" },
  { city: "Cape Town", country: "South Africa", code: "ZA" },
  { city: "Marrakech", country: "Morocco", code: "MA" },
  { city: "Cairo", country: "Egypt", code: "EG" },
  { city: "Rio de Janeiro", country: "Brazil", code: "BR" },
  { city: "São Paulo", country: "Brazil", code: "BR" },
  { city: "Buenos Aires", country: "Argentina", code: "AR" },
  { city: "Mexico City", country: "Mexico", code: "MX" },
  { city: "Cancún", country: "Mexico", code: "MX" },
  { city: "Lima", country: "Peru", code: "PE" },
  { city: "Cusco", country: "Peru", code: "PE" },
  { city: "Lisbon", country: "Portugal", code: "PT" },
  { city: "Porto", country: "Portugal", code: "PT" },
  { city: "Prague", country: "Czech Republic", code: "CZ" },
  { city: "Vienna", country: "Austria", code: "AT" },
  { city: "Zurich", country: "Switzerland", code: "CH" },
  { city: "Athens", country: "Greece", code: "GR" },
  { city: "Santorini", country: "Greece", code: "GR" },
  { city: "Dublin", country: "Ireland", code: "IE" },
  { city: "Reykjavik", country: "Iceland", code: "IS" },
  { city: "Oslo", country: "Norway", code: "NO" },
  { city: "Stockholm", country: "Sweden", code: "SE" },
  { city: "Copenhagen", country: "Denmark", code: "DK" },
  { city: "Helsinki", country: "Finland", code: "FI" },
  { city: "Hanoi", country: "Vietnam", code: "VN" },
  { city: "Ho Chi Minh City", country: "Vietnam", code: "VN" },
  { city: "Manila", country: "Philippines", code: "PH" },
  { city: "Cebu", country: "Philippines", code: "PH" },
  { city: "Kuala Lumpur", country: "Malaysia", code: "MY" },
  { city: "Mumbai", country: "India", code: "IN" },
  { city: "Delhi", country: "India", code: "IN" },
  { city: "Jaipur", country: "India", code: "IN" },
  { city: "Kathmandu", country: "Nepal", code: "NP" },
  { city: "Havana", country: "Cuba", code: "CU" },
  { city: "Colombo", country: "Sri Lanka", code: "LK" },
  { city: "Nairobi", country: "Kenya", code: "KE" },
  { city: "Zanzibar", country: "Tanzania", code: "TZ" },
] as const;

// Activity Category Config
export const CATEGORY_CONFIG = {
  adventure: {
    label: "Adventure",
    icon: "compass-outline",
    color: "categoryAdventure",
  },
  food: {
    label: "Food & Dining",
    icon: "restaurant-outline",
    color: "categoryFood",
  },
  culture: {
    label: "Culture",
    icon: "library-outline",
    color: "categoryCulture",
  },
  relaxation: {
    label: "Relaxation",
    icon: "leaf-outline",
    color: "categoryRelaxation",
  },
  nightlife: {
    label: "Nightlife",
    icon: "moon-outline",
    color: "categoryNightlife",
  },
  shopping: {
    label: "Shopping",
    icon: "cart-outline",
    color: "categoryShopping",
  },
  transport: {
    label: "Transport",
    icon: "car-outline",
    color: "categoryAdventure",
  },
  accommodation: {
    label: "Stay",
    icon: "bed-outline",
    color: "categoryCulture",
  },
} as const;

// Travel Style Options
export const TRAVEL_STYLES = [
  {
    id: "adventure",
    label: "Adventure",
    icon: "🏔️",
    description: "Hiking, sports & thrills",
  },
  {
    id: "cultural",
    label: "Cultural",
    icon: "🏛️",
    description: "Museums, history & arts",
  },
  {
    id: "relaxation",
    label: "Relaxation",
    icon: "🏖️",
    description: "Beach, spa & wellness",
  },
  {
    id: "foodie",
    label: "Foodie",
    icon: "🍜",
    description: "Local cuisine & fine dining",
  },
  {
    id: "luxury",
    label: "Luxury",
    icon: "💎",
    description: "Premium experiences",
  },
  {
    id: "backpacking",
    label: "Backpacking",
    icon: "🎒",
    description: "Budget & on-the-go",
  },
  {
    id: "business",
    label: "Business",
    icon: "💼",
    description: "Work travel & networking",
  },
] as const;

// Budget Tier Options
export const BUDGET_TIERS = [
  { id: "budget", label: "Budget", icon: "💰", description: "$0 - $50/day" },
  {
    id: "mid-range",
    label: "Mid-Range",
    icon: "💳",
    description: "$50 - $200/day",
  },
  { id: "luxury", label: "Luxury", icon: "💎", description: "$200+/day" },
] as const;

// Trending Destinations (mock data)
export const TRENDING_DESTINATIONS = [
  {
    id: "1",
    name: "Tokyo",
    country: "Japan",
    imageUrl:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    description: "Where tradition meets cutting-edge technology",
    rating: 4.8,
    averageBudget: 120,
    currency: "USD",
    bestSeason: "Spring (Mar-May)",
    tags: ["culture", "food", "technology"],
  },
  {
    id: "2",
    name: "Bali",
    country: "Indonesia",
    imageUrl:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    description: "Tropical paradise with rich spiritual heritage",
    rating: 4.7,
    averageBudget: 60,
    currency: "USD",
    bestSeason: "Apr-Oct",
    tags: ["relaxation", "adventure", "spiritual"],
  },
  {
    id: "3",
    name: "Paris",
    country: "France",
    imageUrl:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "The City of Light and endless romance",
    rating: 4.9,
    averageBudget: 180,
    currency: "USD",
    bestSeason: "Spring & Fall",
    tags: ["culture", "food", "romance"],
  },
  {
    id: "4",
    name: "New York",
    country: "United States",
    imageUrl:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
    description: "The city that never sleeps",
    rating: 4.7,
    averageBudget: 200,
    currency: "USD",
    bestSeason: "Fall (Sep-Nov)",
    tags: ["nightlife", "culture", "food"],
  },
  {
    id: "5",
    name: "Barcelona",
    country: "Spain",
    imageUrl:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
    description: "Art, architecture and Mediterranean vibes",
    rating: 4.8,
    averageBudget: 100,
    currency: "USD",
    bestSeason: "May-Jun, Sep-Oct",
    tags: ["culture", "food", "nightlife"],
  },
  {
    id: "6",
    name: "Cape Town",
    country: "South Africa",
    imageUrl:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800",
    description: "Mountains, oceans, and vibrant culture",
    rating: 4.6,
    averageBudget: 70,
    currency: "USD",
    bestSeason: "Nov-Mar",
    tags: ["adventure", "nature", "food"],
  },
] as const;

// Quick Suggestion Chips for AI Chat
export const QUICK_SUGGESTIONS = [
  "Plan a 3-day trip",
  "What to wear?",
  "Budget breakdown",
  "Best restaurants",
  "Hidden gems",
  "Family activities",
  "Night activities",
  "Cultural tips",
];
