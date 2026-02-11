'use client'

import { useState, useCallback, useEffect } from 'react'
import useSWR from 'swr'
import { CitySearch } from '@/components/city-search'
import { CurrentWeatherCard } from '@/components/current-weather'
import { AtmosphereCard } from '@/components/atmosphere-card'
import { ForecastCards } from '@/components/forecast-cards'
import { ThemeToggle } from '@/components/theme-toggle'
import { usePersonalization } from '@/contexts/personalization-context'
import { DailyQuoteCard } from '@/components/personalization/daily-quote-card'
import { AIInsightsCard } from '@/components/personalization/ai-insights-card'
import { EnergyPredictionCard } from '@/components/personalization/energy-prediction-card'
import { MusicSuggestionsCard } from '@/components/personalization/music-suggestions-card'
import { ForecastToggle } from '@/components/personalization/forecast-toggle'
import { PersonalizationSettings } from '@/components/personalization/personalization-settings'
import type { WeatherData } from '@/lib/weather-types'
import { getWeatherTheme } from '@/lib/weather-types'
import { CloudOff, Cloud } from 'lucide-react'

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || 'Failed to fetch weather data')
  }
  return data as WeatherData
}

export function WeatherDashboard() {
  const [city, setCity] = useState<string>('')
  const [isMobile, setIsMobile] = useState(false)
  const { preferences, setForecastView } = usePersonalization()

  const { data, error, isLoading } = useSWR(
    city ? `/api/weather?city=${encodeURIComponent(city)}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    },
  )

  const handleSearch = useCallback((newCity: string) => {
    setCity(newCity)
  }, [])

  // Detect mobile for responsive settings drawer/dialog
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Get weather theme for personalization features
  const weatherTheme = data ? getWeatherTheme(data.current.condition.id) : 'clear'

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 py-4 md:py-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
                <Cloud size={20} className="text-primary" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-semibold text-foreground leading-tight">Weather Dashboard</h1>
                <p className="text-xs text-muted-foreground hidden xs:block">Real-time weather data</p>
              </div>
            </div>
            <div className="flex-1 sm:max-w-md sm:ml-auto">
              <CitySearch
                onSearch={handleSearch}
                isLoading={isLoading}
                currentCity={data?.current.city}
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {data && (
                <ForecastToggle
                  value={preferences.forecastView}
                  onChange={setForecastView}
                />
              )}
              <PersonalizationSettings isMobile={isMobile} />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        {/* Empty state */}
        {!city && !data && (
          <EmptyState />
        )}

        {/* Error state */}
        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center">
            <CloudOff size={32} className="mx-auto text-destructive mb-3" />
            <p className="text-sm text-destructive font-medium">{error.message}</p>
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && <LoadingSkeleton />}

        {/* Weather data */}
        {data && !isLoading && (
          <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {/* Daily Quote - Full width, optional */}
            {preferences.features.dailyQuotes && (
              <DailyQuoteCard weatherTheme={weatherTheme} />
            )}

            {/* Current weather + AI Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
              <div className="lg:col-span-3">
                <CurrentWeatherCard data={data.current} />
              </div>
              {preferences.features.aiInsights && (
                <div className="lg:col-span-2">
                  <AIInsightsCard currentWeather={data.current} />
                </div>
              )}
            </div>

            {/* 5-Day Forecast + Atmosphere side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
              <div className="lg:col-span-3">
                <ForecastCards forecast={data.forecast} viewType={preferences.forecastView} />
              </div>
              <div className="lg:col-span-2">
                <AtmosphereCard data={data.current} />
              </div>
            </div>

            {/* Personalization Features Grid - optional */}
            {(preferences.features.energyPredictions || preferences.features.musicSuggestions) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                {preferences.features.energyPredictions && (
                  <div>
                    <EnergyPredictionCard
                      currentTemp={data.current.temp}
                      baselineTemp={preferences.energyBaseline}
                    />
                  </div>
                )}
                {preferences.features.musicSuggestions && (
                  <div>
                    <MusicSuggestionsCard weatherTheme={weatherTheme} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-auto">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <p className="text-xs text-muted-foreground text-center">
            Powered by OpenWeatherMap API. Data refreshes every 5 minutes.
          </p>
        </div>
      </footer>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary">
        <Cloud size={32} className="text-muted-foreground" />
      </div>
      <div className="text-center">
        <h2 className="text-xl font-semibold text-foreground">Search for a city</h2>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          Enter any city name to see current weather conditions, atmospheric data, and a 5-day forecast.
        </p>
      </div>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div className="rounded-lg bg-secondary/50 h-[280px]" />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-lg bg-secondary/50 h-[300px]" />
        <div className="lg:col-span-2 rounded-lg bg-secondary/50 h-[300px]" />
      </div>
      <div className="rounded-lg bg-secondary/50 h-[200px]" />
    </div>
  )
}
