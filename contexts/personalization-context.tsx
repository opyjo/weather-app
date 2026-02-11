'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { MoodEntry } from '@/lib/weather-types'
import * as storage from '@/lib/storage'

export interface PersonalizationPreferences {
  features: {
    dailyQuotes: boolean
    moodTracker: boolean
    energyPredictions: boolean
    musicSuggestions: boolean
    aiInsights: boolean
  }
  forecastView: 'hourly' | 'daily'
  energyBaseline: number
  moodHistory: MoodEntry[]
}

interface PersonalizationContextValue {
  preferences: PersonalizationPreferences
  updatePreferences: (updates: Partial<PersonalizationPreferences>) => void
  addMoodEntry: (entry: MoodEntry) => void
  toggleFeature: (feature: keyof PersonalizationPreferences['features']) => void
  setForecastView: (view: 'hourly' | 'daily') => void
  setEnergyBaseline: (baseline: number) => void
}

const defaultPreferences: PersonalizationPreferences = {
  features: {
    dailyQuotes: true,
    moodTracker: false,
    energyPredictions: false,
    musicSuggestions: false,
    aiInsights: true,
  },
  forecastView: 'hourly',
  energyBaseline: 20,
  moodHistory: [],
}

const PersonalizationContext = createContext<PersonalizationContextValue | undefined>(undefined)

export function PersonalizationProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<PersonalizationPreferences>(defaultPreferences)
  const [mounted, setMounted] = useState(false)

  // Load preferences from localStorage on mount
  useEffect(() => {
    const stored = storage.get<PersonalizationPreferences>(
      storage.getStorageKey(),
      defaultPreferences
    )
    setPreferences(stored)
    setMounted(true)
  }, [])

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    if (mounted) {
      storage.set(storage.getStorageKey(), preferences)
    }
  }, [preferences, mounted])

  const updatePreferences = useCallback((updates: Partial<PersonalizationPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...updates }))
  }, [])

  const toggleFeature = useCallback((feature: keyof PersonalizationPreferences['features']) => {
    setPreferences((prev) => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature],
      },
    }))
  }, [])

  const setForecastView = useCallback((view: 'hourly' | 'daily') => {
    setPreferences((prev) => ({ ...prev, forecastView: view }))
  }, [])

  const setEnergyBaseline = useCallback((baseline: number) => {
    setPreferences((prev) => ({ ...prev, energyBaseline: baseline }))
  }, [])

  const addMoodEntry = useCallback((entry: MoodEntry) => {
    setPreferences((prev) => {
      const newHistory = [...prev.moodHistory, entry]
      // Keep only the last 30 entries
      const trimmedHistory = newHistory.slice(-30)
      return {
        ...prev,
        moodHistory: trimmedHistory,
      }
    })
  }, [])

  const value: PersonalizationContextValue = {
    preferences,
    updatePreferences,
    addMoodEntry,
    toggleFeature,
    setForecastView,
    setEnergyBaseline,
  }

  // Prevent hydration mismatch by rendering children only after mount
  if (!mounted) {
    return null
  }

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  )
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext)
  if (context === undefined) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider')
  }
  return context
}
