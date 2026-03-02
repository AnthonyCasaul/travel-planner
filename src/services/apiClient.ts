// ============================================================
// API Client - Axios configuration
// ============================================================

import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { API_CONFIG } from "../utils/constants";

// Create separate instances for different APIs
export const openaiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.OPENAI_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const weatherClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.WEATHER_BASE_URL,
  timeout: 10000,
});

export const currencyClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.CURRENCY_BASE_URL,
  timeout: 10000,
});

// Request interceptor for API key injection
// In production, API keys should be proxied through a backend
let apiKey: string | null = process.env.EXPO_PUBLIC_GITHUB_TOKEN || null;

export const setApiKey = (key: string) => {
  apiKey = key;
};

openaiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (apiKey) {
      config.headers.Authorization = `Bearer ${apiKey}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor for error handling
const handleResponseError = (error: AxiosError) => {
  if (error.response) {
    const status = error.response.status;
    if (status === 429) {
      console.warn("Rate limit exceeded. Please try again later.");
    } else if (status === 401) {
      console.warn("Authentication failed. Check your API key.");
    } else if (status >= 500) {
      console.warn("Server error. Please try again.");
    }
  } else if (error.request) {
    console.warn("Network error. Check your connection.");
  }
  return Promise.reject(error);
};

openaiClient.interceptors.response.use((r) => r, handleResponseError);
weatherClient.interceptors.response.use((r) => r, handleResponseError);
currencyClient.interceptors.response.use((r) => r, handleResponseError);
