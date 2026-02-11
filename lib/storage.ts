/**
 * SSR-safe localStorage utilities for persisting user preferences
 */

const STORAGE_KEY = 'weather-dashboard-preferences'

/**
 * Get a value from localStorage with a default fallback
 * @param key Storage key
 * @param defaultValue Default value if key doesn't exist
 * @returns Stored value or default
 */
export function get<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') {
    return defaultValue
  }

  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error)
    return defaultValue
  }
}

/**
 * Set a value in localStorage
 * @param key Storage key
 * @param value Value to store
 */
export function set<T>(key: string, value: T): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error)
  }
}

/**
 * Remove a value from localStorage
 * @param key Storage key
 */
export function remove(key: string): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error)
  }
}

/**
 * Get the main storage key used by the app
 */
export function getStorageKey(): string {
  return STORAGE_KEY
}
