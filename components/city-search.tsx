'use client'

import React from "react"

import { useState, useCallback, useRef, useEffect } from 'react'
import { Search, MapPin, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface CitySuggestion {
  name: string
  country: string
  state: string | null
  lat: number
  lon: number
  label: string
}

interface CitySearchProps {
  onSearch: (city: string) => void
  isLoading: boolean
  currentCity?: string
}

// Sample cities to show when user starts typing
const SAMPLE_CITIES: CitySuggestion[] = [
  { name: 'New York', country: 'US', state: 'New York', lat: 40.7128, lon: -74.0060, label: 'New York, NY, US' },
  { name: 'London', country: 'GB', state: null, lat: 51.5074, lon: -0.1278, label: 'London, GB' },
  { name: 'Tokyo', country: 'JP', state: null, lat: 35.6762, lon: 139.6503, label: 'Tokyo, JP' },
  { name: 'Paris', country: 'FR', state: null, lat: 48.8566, lon: 2.3522, label: 'Paris, FR' },
  { name: 'Sydney', country: 'AU', state: 'New South Wales', lat: -33.8688, lon: 151.2093, label: 'Sydney, NSW, AU' },
  { name: 'Dubai', country: 'AE', state: null, lat: 25.2048, lon: 55.2708, label: 'Dubai, AE' },
  { name: 'Singapore', country: 'SG', state: null, lat: 1.3521, lon: 103.8198, label: 'Singapore, SG' },
  { name: 'Los Angeles', country: 'US', state: 'California', lat: 34.0522, lon: -118.2437, label: 'Los Angeles, CA, US' },
]

export function CitySearch({ onSearch, isLoading, currentCity }: CitySearchProps) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [isFetching, setIsFetching] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const fetchSuggestions = useCallback(async (q: string) => {
    // Show sample cities when query is empty or very short
    if (q.trim().length < 2) {
      // Filter sample cities if there's partial input
      if (q.trim().length > 0) {
        const filtered = SAMPLE_CITIES.filter(city =>
          city.name.toLowerCase().startsWith(q.trim().toLowerCase())
        )
        setSuggestions(filtered.length > 0 ? filtered : SAMPLE_CITIES)
      } else {
        setSuggestions(SAMPLE_CITIES)
      }
      setShowDropdown(true)
      return
    }

    setIsFetching(true)
    try {
      const url = `/api/geocode?q=${encodeURIComponent(q.trim())}`
      console.log("[v0] Fetching suggestions from:", url)
      const res = await fetch(url)
      console.log("[v0] Geocode response status:", res.status)
      const data = await res.json()
      console.log("[v0] Geocode response data:", JSON.stringify(data))
      if (Array.isArray(data)) {
        setSuggestions(data)
        setShowDropdown(data.length > 0)
        setHighlightedIndex(-1)
      } else {
        console.log("[v0] Response is not an array, possibly error:", data)
        setSuggestions([])
        setShowDropdown(false)
      }
    } catch (err) {
      console.log("[v0] Geocode fetch error:", err)
      setSuggestions([])
      setShowDropdown(false)
    } finally {
      setIsFetching(false)
    }
  }, [])

  const handleInputChange = useCallback(
    (value: string) => {
      setQuery(value)
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => {
        fetchSuggestions(value)
      }, 300)
    },
    [fetchSuggestions],
  )

  const handleSelect = useCallback(
    (suggestion: CitySuggestion) => {
      const label = suggestion.state
        ? `${suggestion.name}, ${suggestion.state}, ${suggestion.country}`
        : `${suggestion.name}, ${suggestion.country}`
      setQuery(label)
      setSuggestions([])
      setShowDropdown(false)
      // Automatically trigger search when a city is selected
      onSearch(label)
    },
    [onSearch],
  )

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const trimmed = query.trim()
      if (trimmed) {
        setShowDropdown(false)
        onSearch(trimmed)
      }
    },
    [query, onSearch],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!showDropdown || suggestions.length === 0) {
        return
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setHighlightedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1))
      } else if (e.key === 'Enter' && highlightedIndex >= 0) {
        e.preventDefault()
        e.stopPropagation()
        handleSelect(suggestions[highlightedIndex])
      } else if (e.key === 'Escape') {
        setShowDropdown(false)
      }
    },
    [showDropdown, suggestions, highlightedIndex, handleSelect],
  )

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Clean up debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  return (
    <div className="flex flex-col gap-3">
      <div ref={containerRef} className="relative">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={18} />
          {isFetching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground animate-spin" size={16} />
          )}
          <Input
            type="text"
            placeholder="Search any city worldwide..."
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => {
              // Show sample cities on focus if no query yet
              if (query.trim().length < 2) {
                setSuggestions(SAMPLE_CITIES)
                setShowDropdown(true)
              } else if (suggestions.length > 0) {
                setShowDropdown(true)
              }
            }}
            onKeyDown={handleKeyDown}
            className="pl-10 pr-10 bg-secondary/50 border-border/50 h-11"
            aria-label="Search for a city"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls="city-suggestions"
            role="combobox"
            autoComplete="off"
          />
        </div>

        {/* Autocomplete dropdown */}
        {showDropdown && suggestions.length > 0 && (
          <ul
            id="city-suggestions"
            role="listbox"
            className="absolute top-full left-0 right-0 z-50 mt-1 rounded-lg border border-border bg-card shadow-lg overflow-hidden"
          >
            {suggestions.map((suggestion, idx) => (
              <li
                key={`${suggestion.name}-${suggestion.country}-${suggestion.state || 'null'}-${idx}`}
                role="option"
                aria-selected={idx === highlightedIndex}
                className={`flex items-center gap-3 px-4 py-3 text-sm cursor-pointer transition-colors ${
                  idx === highlightedIndex
                    ? 'bg-primary/10 text-foreground'
                    : 'text-foreground hover:bg-secondary/80'
                }`}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  handleSelect(suggestion)
                }}
              >
                <MapPin size={14} className="text-muted-foreground shrink-0" />
                <span className="truncate">
                  <span className="font-medium">{suggestion.name}</span>
                  <span className="text-muted-foreground">
                    {suggestion.state ? `, ${suggestion.state}` : ''}, {suggestion.country}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
