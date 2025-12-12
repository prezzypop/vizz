/**
 * @DataStorage
 * Utility module for persistent data storage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_PREFIX = '@app_';

/**
 * Save data to storage
 */
export async function saveData(key: string, value: unknown): Promise<void> {
  try {
    const prefixedKey = `${STORAGE_PREFIX}${key}`;
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(prefixedKey, jsonValue);
  } catch (error) {
    console.error(`Error saving data for key "${key}":`, error);
  }
}

/**
 * Retrieve data from storage
 */
export async function getData<T>(key: string, defaultValue?: T): Promise<T | null> {
  try {
    const prefixedKey = `${STORAGE_PREFIX}${key}`;
    const jsonValue = await AsyncStorage.getItem(prefixedKey);

    if (jsonValue === null) {
      return defaultValue ?? null;
    }

    return JSON.parse(jsonValue) as T;
  } catch (error) {
    console.error(`Error retrieving data for key "${key}":`, error);
    return defaultValue ?? null;
  }
}

/**
 * Remove data from storage
 */
export async function removeData(key: string): Promise<void> {
  try {
    const prefixedKey = `${STORAGE_PREFIX}${key}`;
    await AsyncStorage.removeItem(prefixedKey);
  } catch (error) {
    console.error(`Error removing data for key "${key}":`, error);
  }
}

/**
 * Clear all app data from storage
 */
export async function clearAllData(): Promise<void> {
  try {
    const allKeys = await AsyncStorage.getAllKeys();
    const appKeys = allKeys.filter(key => key.startsWith(STORAGE_PREFIX));
    await AsyncStorage.multiRemove(appKeys);
  } catch (error) {
    console.error('Error clearing all data:', error);
  }
}

/**
 * Get all stored keys
 */
export async function getAllKeys(): Promise<string[]> {
  try {
    const allKeys = await AsyncStorage.getAllKeys();
    return allKeys
      .filter(key => key.startsWith(STORAGE_PREFIX))
      .map(key => key.replace(STORAGE_PREFIX, ''));
  } catch (error) {
    console.error('Error getting all keys:', error);
    return [];
  }
}

/**
 * Batch save multiple items
 */
export async function batchSaveData(items: Record<string, unknown>): Promise<void> {
  try {
    const entries = Object.entries(items).map(
      ([key, value]) => [`${STORAGE_PREFIX}${key}`, JSON.stringify(value)] as const
    );
    await AsyncStorage.multiSet(entries as Array<[string, string]>);
  } catch (error) {
    console.error('Error batch saving data:', error);
  }
}

/**
 * Batch retrieve multiple items
 */
export async function batchGetData<T extends Record<string, unknown>>(
  keys: string[]
): Promise<Partial<T>> {
  try {
    const prefixedKeys = keys.map(key => `${STORAGE_PREFIX}${key}`);
    const values = await AsyncStorage.multiGet(prefixedKeys);

    const result: Partial<T> = {};
    values.forEach(([key, value]) => {
      const originalKey = key.replace(STORAGE_PREFIX, '');
      if (value !== null) {
        result[originalKey as keyof T] = JSON.parse(value) as T[keyof T];
      }
    });

    return result;
  } catch (error) {
    console.error('Error batch getting data:', error);
    return {};
  }
}
