'use client'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Clock, Calendar } from 'lucide-react'

interface ForecastToggleProps {
  value: 'hourly' | 'daily'
  onChange: (value: 'hourly' | 'daily') => void
}

export function ForecastToggle({ value, onChange }: ForecastToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(val) => {
        if (val) onChange(val as 'hourly' | 'daily')
      }}
      className="bg-muted/50 rounded-lg p-1"
    >
      <ToggleGroupItem
        value="hourly"
        aria-label="Hourly forecast"
        className="data-[state=on]:bg-background data-[state=on]:shadow-sm text-xs sm:text-sm px-2 sm:px-3"
      >
        <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
        <span className="hidden xs:inline">Hourly</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        value="daily"
        aria-label="Daily forecast"
        className="data-[state=on]:bg-background data-[state=on]:shadow-sm text-xs sm:text-sm px-2 sm:px-3"
      >
        <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
        <span className="hidden xs:inline">Daily</span>
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
