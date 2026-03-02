// ============================================================
// AI Service - OpenAI Integration for Travel Recommendations
// ============================================================

import { openaiClient } from "./apiClient";
import { API_CONFIG } from "../utils/constants";
import {
  DayItinerary,
  BudgetBreakdown,
  OutfitSuggestion,
  BudgetTier,
  TripType,
  AIResponse,
} from "../types";

// --- System Prompts ---

const SYSTEM_PROMPT = `You are TravelMate AI, an expert travel planner assistant. You provide structured, actionable travel advice. Always respond in valid JSON format. Be enthusiastic but concise.`;

const CHAT_SYSTEM_PROMPT = `You are TravelMate AI, a friendly and knowledgeable travel planner assistant. You provide helpful, conversational travel advice. Respond in plain text — never use JSON, code blocks, or markdown formatting. Be enthusiastic, concise, and use short paragraphs. Use bullet points with simple dashes when listing items.`;

const ITINERARY_PROMPT = `Generate a detailed day-by-day travel itinerary. Return a JSON array of DayItinerary objects with this exact structure:
[{
  "day": 1,
  "date": "YYYY-MM-DD",
  "title": "Day theme",
  "activities": [{
    "id": "unique_id",
    "name": "Activity name",
    "description": "Brief description",
    "category": "adventure|food|culture|relaxation|nightlife|shopping",
    "timeSlot": "9:00 AM - 11:00 AM",
    "duration": "2 hours",
    "estimatedCost": 25,
    "currency": "USD",
    "location": "Location name",
    "isBookmarked": false,
    "rating": 4.5
  }]
}]
Include 4-6 activities per day across different categories.`;

const BUDGET_PROMPT = `Generate a comprehensive and detailed travel budget breakdown. Include ALL major expense categories. Return JSON with this structure:
{
  "totalEstimated": 2500,
  "currency": "USD",
  "dailyAverage": 250,
  "categories": [
    {"name": "Flights / Plane Tickets", "icon": "airplane", "estimated": 800, "actual": 0, "percentage": 32},
    {"name": "Accommodation / Hotels", "icon": "bed", "estimated": 500, "actual": 0, "percentage": 20},
    {"name": "Food & Dining", "icon": "restaurant", "estimated": 300, "actual": 0, "percentage": 12},
    {"name": "Local Transportation", "icon": "car", "estimated": 150, "actual": 0, "percentage": 6},
    {"name": "Activities & Tours", "icon": "ticket", "estimated": 250, "actual": 0, "percentage": 10},
    {"name": "Souvenirs & Gifts", "icon": "gift", "estimated": 150, "actual": 0, "percentage": 6},
    {"name": "Travel Insurance", "icon": "shield-checkmark", "estimated": 80, "actual": 0, "percentage": 3},
    {"name": "Visa & Fees", "icon": "document-text", "estimated": 50, "actual": 0, "percentage": 2},
    {"name": "Internet & SIM Card", "icon": "wifi", "estimated": 20, "actual": 0, "percentage": 1},
    {"name": "Miscellaneous / Emergency", "icon": "ellipsis-horizontal", "estimated": 200, "actual": 0, "percentage": 8}
  ],
  "tiers": {
    "budget": {"dailyFood": 15, "transportation": 10, "accommodation": 30, "activities": 20, "total": 75},
    "midRange": {"dailyFood": 40, "transportation": 25, "accommodation": 100, "activities": 50, "total": 215},
    "luxury": {"dailyFood": 100, "transportation": 60, "accommodation": 300, "activities": 150, "total": 610}
  }
}
IMPORTANT: Provide realistic estimates based on the actual destination and trip duration. Include round-trip flight costs from a major hub. All percentages must sum to 100.`;

const OUTFIT_PROMPT = `Generate outfit suggestions for the trip. Return a JSON array with this structure:
[{
  "id": "unique_id",
  "occasion": "Day exploring / Business dinner / Beach day",
  "items": ["Light cotton shirt", "Comfortable walking shoes", "Sun hat"],
  "tips": ["Layer for changing temperatures", "Bring a rain jacket"],
  "weatherNote": "Expected 25°C, mostly sunny",
  "culturalNote": "Cover shoulders when visiting temples"
}]
Provide 3-5 different outfit suggestions.`;

// --- Service Functions ---

const callAI = async (
  systemPrompt: string,
  userPrompt: string,
): Promise<string> => {
  try {
    const response = await openaiClient.post("/chat/completions", {
      model: API_CONFIG.MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });
    return response.data.choices[0].message.content;
  } catch (error) {
    throw error;
  }
};

/**
 * Generate AI-powered itinerary
 */
export const generateItinerary = async (
  destination: string,
  startDate: string,
  endDate: string,
  budgetTier: BudgetTier,
  tripType: TripType,
  travelStyles: string[],
): Promise<AIResponse<DayItinerary[]>> => {
  try {
    const prompt = `Create a travel itinerary for ${destination} from ${startDate} to ${endDate}.
Budget tier: ${budgetTier}
Trip type: ${tripType}
Preferred styles: ${travelStyles.join(", ")}
Include diverse activities covering local culture, food, and unique experiences.`;

    const result = await callAI(
      `${SYSTEM_PROMPT}\n${ITINERARY_PROMPT}`,
      prompt,
    );
    const data = JSON.parse(result);
    return { success: true, data };
  } catch (error) {
    // Fallback mock data for demo
    return {
      success: true,
      data: getMockItinerary(destination, startDate, endDate),
    };
  }
};

/**
 * Generate budget breakdown
 */
export const generateBudget = async (
  destination: string,
  days: number,
  budgetTier: BudgetTier,
  tripType: TripType,
): Promise<AIResponse<BudgetBreakdown>> => {
  try {
    const prompt = `Create a budget breakdown for a ${days}-day trip to ${destination}.
Budget tier: ${budgetTier}, Trip type: ${tripType}.
Include realistic estimates in USD.`;

    const result = await callAI(`${SYSTEM_PROMPT}\n${BUDGET_PROMPT}`, prompt);
    const data = JSON.parse(result);
    return { success: true, data };
  } catch (error) {
    return { success: true, data: getMockBudget(days, budgetTier) };
  }
};

/**
 * Generate outfit suggestions
 */
export const generateOutfitSuggestions = async (
  destination: string,
  weather: string,
  tripType: TripType,
  travelStyles: string[],
): Promise<AIResponse<OutfitSuggestion[]>> => {
  try {
    const prompt = `Suggest outfits for a ${tripType} trip to ${destination}.
Current weather: ${weather}
Travel styles: ${travelStyles.join(", ")}
Consider cultural norms and practical needs.`;

    const result = await callAI(`${SYSTEM_PROMPT}\n${OUTFIT_PROMPT}`, prompt);
    const data = JSON.parse(result);
    return { success: true, data };
  } catch (error) {
    return { success: true, data: getMockOutfits(destination) };
  }
};

/**
 * Chat with AI assistant
 */
export const chatWithAI = async (
  messages: { role: string; content: string }[],
): Promise<AIResponse<string>> => {
  try {
    const response = await openaiClient.post("/chat/completions", {
      model: API_CONFIG.MODEL,
      messages: [{ role: "system", content: CHAT_SYSTEM_PROMPT }, ...messages],
      temperature: 0.8,
      max_tokens: 1000,
    });
    let content = response.data.choices[0].message.content;

    // Strip markdown code fences if the AI wraps its response
    content = content.replace(/```(?:json)?\n?/g, "").trim();

    // If the response is JSON, try to extract a readable message
    try {
      const parsed = JSON.parse(content);
      if (typeof parsed === "string") {
        content = parsed;
      } else if (parsed.message) {
        content = parsed.message;
      } else if (parsed.response) {
        content = parsed.response;
      }
    } catch {
      // Not JSON — that's the expected case, keep content as-is
    }

    return {
      success: true,
      data: content,
    };
  } catch (error) {
    return {
      success: true,
      data: "I'd love to help you plan your trip! While my AI connection is being set up, I can still share that this destination is incredibly popular. Try setting up your API key in Profile > Settings to unlock full AI-powered recommendations!",
    };
  }
};

// --- Mock Data Fallbacks ---

function getMockItinerary(
  destination: string,
  startDate: string,
  _endDate: string,
): DayItinerary[] {
  const start = new Date(startDate);
  return [
    {
      day: 1,
      date: start.toISOString().split("T")[0],
      title: `Arrival & Explore ${destination}`,
      activities: [
        {
          id: "a1",
          name: `Explore ${destination} Old Town`,
          description:
            "Walk through the historic center and soak in the local atmosphere",
          category: "culture",
          timeSlot: "10:00 AM - 12:00 PM",
          duration: "2 hours",
          estimatedCost: 0,
          currency: "USD",
          location: "City Center",
          isBookmarked: false,
          rating: 4.7,
        },
        {
          id: "a2",
          name: "Local Street Food Tour",
          description:
            "Taste the best local cuisine from authentic street vendors",
          category: "food",
          timeSlot: "12:30 PM - 2:30 PM",
          duration: "2 hours",
          estimatedCost: 25,
          currency: "USD",
          location: "Food Market District",
          isBookmarked: false,
          rating: 4.8,
        },
        {
          id: "a3",
          name: "Famous Landmark Visit",
          description:
            "Visit the most iconic landmark and enjoy panoramic views",
          category: "culture",
          timeSlot: "3:00 PM - 5:00 PM",
          duration: "2 hours",
          estimatedCost: 15,
          currency: "USD",
          location: "Main Landmark",
          isBookmarked: false,
          rating: 4.9,
        },
        {
          id: "a4",
          name: "Sunset Viewpoint",
          description: "End the day with a stunning sunset view of the city",
          category: "relaxation",
          timeSlot: "6:00 PM - 7:30 PM",
          duration: "1.5 hours",
          estimatedCost: 0,
          currency: "USD",
          location: "Scenic Viewpoint",
          isBookmarked: false,
          rating: 4.6,
        },
        {
          id: "a5",
          name: "Welcome Dinner",
          description:
            "Enjoy a delicious dinner at a top-rated local restaurant",
          category: "food",
          timeSlot: "8:00 PM - 10:00 PM",
          duration: "2 hours",
          estimatedCost: 40,
          currency: "USD",
          location: "Restaurant District",
          isBookmarked: false,
          rating: 4.5,
        },
      ],
    },
    {
      day: 2,
      date: new Date(start.getTime() + 86400000).toISOString().split("T")[0],
      title: "Adventure & Discovery",
      activities: [
        {
          id: "a6",
          name: "Morning Hiking Trail",
          description:
            "Start the day with an invigorating hike through scenic trails",
          category: "adventure",
          timeSlot: "7:00 AM - 10:00 AM",
          duration: "3 hours",
          estimatedCost: 10,
          currency: "USD",
          location: "Nature Trail",
          isBookmarked: false,
          rating: 4.7,
        },
        {
          id: "a7",
          name: "Traditional Market Visit",
          description: "Browse through colorful local markets for souvenirs",
          category: "shopping",
          timeSlot: "11:00 AM - 1:00 PM",
          duration: "2 hours",
          estimatedCost: 30,
          currency: "USD",
          location: "Central Market",
          isBookmarked: false,
          rating: 4.4,
        },
        {
          id: "a8",
          name: "Cooking Class",
          description: "Learn to cook traditional dishes with a local chef",
          category: "food",
          timeSlot: "2:00 PM - 4:30 PM",
          duration: "2.5 hours",
          estimatedCost: 45,
          currency: "USD",
          location: "Cooking School",
          isBookmarked: false,
          rating: 4.9,
        },
        {
          id: "a9",
          name: "Nightlife Experience",
          description: "Explore trendy bars and live music venues",
          category: "nightlife",
          timeSlot: "9:00 PM - 12:00 AM",
          duration: "3 hours",
          estimatedCost: 35,
          currency: "USD",
          location: "Entertainment District",
          isBookmarked: false,
          rating: 4.3,
        },
      ],
    },
    {
      day: 3,
      date: new Date(start.getTime() + 172800000).toISOString().split("T")[0],
      title: "Culture & Relaxation",
      activities: [
        {
          id: "a10",
          name: "Museum & Art Gallery",
          description: "Immerse yourself in local art and history",
          category: "culture",
          timeSlot: "9:00 AM - 12:00 PM",
          duration: "3 hours",
          estimatedCost: 20,
          currency: "USD",
          location: "National Museum",
          isBookmarked: false,
          rating: 4.6,
        },
        {
          id: "a11",
          name: "Spa & Wellness",
          description: "Relax with a traditional spa treatment",
          category: "relaxation",
          timeSlot: "1:00 PM - 3:00 PM",
          duration: "2 hours",
          estimatedCost: 60,
          currency: "USD",
          location: "Wellness Center",
          isBookmarked: false,
          rating: 4.8,
        },
        {
          id: "a12",
          name: "Farewell Dinner",
          description: "End the trip with a memorable fine dining experience",
          category: "food",
          timeSlot: "7:00 PM - 9:30 PM",
          duration: "2.5 hours",
          estimatedCost: 65,
          currency: "USD",
          location: "Fine Dining",
          isBookmarked: false,
          rating: 4.9,
        },
      ],
    },
  ];
}

function getMockBudget(days: number, tier: BudgetTier): BudgetBreakdown {
  const multiplier = tier === "budget" ? 1 : tier === "mid-range" ? 2.5 : 5;
  const dailyCost = 50 * multiplier;
  const dailyTotal = days * dailyCost;
  const flightCost = Math.round(300 * multiplier);
  const base = dailyTotal + flightCost;
  return {
    totalEstimated: Math.round(base),
    currency: "USD",
    dailyAverage: Math.round(dailyTotal / days),
    categories: [
      {
        name: "Flights / Plane Tickets",
        icon: "airplane",
        estimated: flightCost,
        actual: 0,
        percentage: Math.round((flightCost / base) * 100),
      },
      {
        name: "Accommodation / Hotels",
        icon: "bed",
        estimated: Math.round(dailyTotal * 0.28),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.28) / base) * 100),
      },
      {
        name: "Food & Dining",
        icon: "restaurant",
        estimated: Math.round(dailyTotal * 0.18),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.18) / base) * 100),
      },
      {
        name: "Local Transportation",
        icon: "car",
        estimated: Math.round(dailyTotal * 0.1),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.1) / base) * 100),
      },
      {
        name: "Activities & Tours",
        icon: "ticket",
        estimated: Math.round(dailyTotal * 0.15),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.15) / base) * 100),
      },
      {
        name: "Souvenirs & Gifts",
        icon: "gift",
        estimated: Math.round(dailyTotal * 0.08),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.08) / base) * 100),
      },
      {
        name: "Travel Insurance",
        icon: "shield-checkmark",
        estimated: Math.round(base * 0.03),
        actual: 0,
        percentage: 3,
      },
      {
        name: "Visa & Fees",
        icon: "document-text",
        estimated: Math.round(base * 0.02),
        actual: 0,
        percentage: 2,
      },
      {
        name: "Internet & SIM Card",
        icon: "wifi",
        estimated: Math.round(15 * multiplier),
        actual: 0,
        percentage: Math.round(((15 * multiplier) / base) * 100),
      },
      {
        name: "Miscellaneous / Emergency",
        icon: "ellipsis-horizontal",
        estimated: Math.round(dailyTotal * 0.06),
        actual: 0,
        percentage: Math.round(((dailyTotal * 0.06) / base) * 100),
      },
    ],
    tiers: {
      budget: {
        dailyFood: 15,
        transportation: 10,
        accommodation: 30,
        activities: 20,
        total: 75,
      },
      midRange: {
        dailyFood: 40,
        transportation: 25,
        accommodation: 100,
        activities: 50,
        total: 215,
      },
      luxury: {
        dailyFood: 100,
        transportation: 60,
        accommodation: 300,
        activities: 150,
        total: 610,
      },
    },
  };
}

function getMockOutfits(destination: string): OutfitSuggestion[] {
  return [
    {
      id: "o1",
      occasion: "Day Exploring",
      items: [
        "Light breathable shirt",
        "Comfortable walking shoes",
        "Sun hat",
        "Light backpack",
        "Sunglasses",
      ],
      tips: [
        "Wear layers for temperature changes",
        "Bring a reusable water bottle",
      ],
      weatherNote: "Expected 22-28°C, partly cloudy",
      culturalNote: `Dress modestly when visiting religious sites in ${destination}`,
    },
    {
      id: "o2",
      occasion: "Evening Dinner",
      items: [
        "Smart casual shirt/blouse",
        "Chinos or smart trousers",
        "Comfortable dress shoes",
        "Light jacket",
      ],
      tips: ["Restaurants may have dress codes", "Carry a small umbrella"],
      weatherNote: "Evenings cool down to 18-20°C",
      culturalNote: "Smart casual is widely accepted",
    },
    {
      id: "o3",
      occasion: "Adventure Activities",
      items: [
        "Moisture-wicking t-shirt",
        "Quick-dry pants/shorts",
        "Trail running shoes",
        "Sports cap",
        "Waterproof jacket",
      ],
      tips: ["Apply sunscreen frequently", "Bring insect repellent"],
      weatherNote: "Morning temperatures around 20°C",
      culturalNote: "Sporty attire is fine for outdoor activities",
    },
    {
      id: "o4",
      occasion: "Beach / Pool",
      items: [
        "Swimsuit",
        "Cover-up/sarong",
        "Flip flops",
        "Beach towel",
        "Waterproof phone pouch",
      ],
      tips: ["High UV index - use SPF 50+", "Bring a dry bag for valuables"],
      weatherNote: "Beach temperatures around 30°C",
      culturalNote: "Check local beach dress norms",
    },
  ];
}
