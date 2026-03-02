// ============================================================
// Storage Service - Persistent data with AsyncStorage/SecureStore
// ============================================================

import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Save data to local storage
 */
export const saveToStorage = async <T>(key: string, data: T): Promise<void> => {
  try {
    const jsonData = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonData);
  } catch (error) {
    console.error(`Error saving to storage [${key}]:`, error);
  }
};

/**
 * Load data from local storage
 */
export const loadFromStorage = async <T>(key: string): Promise<T | null> => {
  try {
    const jsonData = await AsyncStorage.getItem(key);
    if (jsonData) {
      return JSON.parse(jsonData) as T;
    }
    return null;
  } catch (error) {
    console.error(`Error loading from storage [${key}]:`, error);
    return null;
  }
};

/**
 * Remove data from local storage
 */
export const removeFromStorage = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from storage [${key}]:`, error);
  }
};

/**
 * Clear all app data
 */
export const clearAllStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
};
