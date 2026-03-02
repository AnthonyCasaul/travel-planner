// ============================================================
// Weather Service - OpenWeatherMap Integration
// ============================================================

import { weatherClient } from "./apiClient";
import { WeatherData, WeatherForecast, AIResponse } from "../types";

const WEATHER_API_KEY = ""; // Should be set via environment variable or secure storage

/**
 * Get current weather for a destination
 */
export const getWeather = async (
  city: string,
): Promise<AIResponse<WeatherData>> => {
  try {
    if (!WEATHER_API_KEY) {
      // Return mock data when API key is not configured
      return { success: true, data: getMockWeather(city) };
    }

    const response = await weatherClient.get("/weather", {
      params: {
        q: city,
        appid: WEATHER_API_KEY,
        units: "metric",
      },
    });

    const { main, weather, wind, name } = response.data;

    // Get forecast
    const forecastResponse = await weatherClient.get("/forecast", {
      params: {
        q: city,
        appid: WEATHER_API_KEY,
        units: "metric",
        cnt: 40, // 5 days of 3-hour forecasts
      },
    });

    const forecastData: WeatherForecast[] = processForecast(
      forecastResponse.data.list,
    );

    return {
      success: true,
      data: {
        location: name,
        temperature: Math.round(main.temp),
        feelsLike: Math.round(main.feels_like),
        humidity: main.humidity,
        description: weather[0].description,
        icon: weather[0].icon,
        windSpeed: Math.round(wind.speed * 3.6), // Convert m/s to km/h
        forecast: forecastData,
      },
    };
  } catch (error) {
    return { success: true, data: getMockWeather(city) };
  }
};

function processForecast(list: any[]): WeatherForecast[] {
  const dailyMap = new Map<string, { temps: number[]; weather: any }>();

  list.forEach((item: any) => {
    const date = item.dt_txt.split(" ")[0];
    if (!dailyMap.has(date)) {
      dailyMap.set(date, { temps: [], weather: item.weather[0] });
    }
    dailyMap.get(date)!.temps.push(item.main.temp);
  });

  return Array.from(dailyMap.entries())
    .slice(0, 5)
    .map(([date, data]) => ({
      date,
      tempMin: Math.round(Math.min(...data.temps)),
      tempMax: Math.round(Math.max(...data.temps)),
      description: data.weather.description,
      icon: data.weather.icon,
    }));
}

function getMockWeather(city: string): WeatherData {
  return {
    location: city,
    temperature: 24,
    feelsLike: 26,
    humidity: 65,
    description: "Partly cloudy",
    icon: "02d",
    windSpeed: 12,
    forecast: [
      {
        date: "2026-03-02",
        tempMin: 18,
        tempMax: 26,
        description: "Sunny",
        icon: "01d",
      },
      {
        date: "2026-03-03",
        tempMin: 17,
        tempMax: 24,
        description: "Partly cloudy",
        icon: "02d",
      },
      {
        date: "2026-03-04",
        tempMin: 19,
        tempMax: 27,
        description: "Clear",
        icon: "01d",
      },
      {
        date: "2026-03-05",
        tempMin: 16,
        tempMax: 23,
        description: "Light rain",
        icon: "10d",
      },
      {
        date: "2026-03-06",
        tempMin: 18,
        tempMax: 25,
        description: "Sunny",
        icon: "01d",
      },
    ],
  };
}
