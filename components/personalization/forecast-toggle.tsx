'use client'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Clock, Calendar } from 'lucide-react'

interface ForecastToggleProps {
  value: 'hourly' | 'daily'
  onChange: (value: 'hourly' | 'daily') => void
}

export function ForecastToggle({ value, onChange }: ForecastToggleProps) {
  return (
    <TooltipProvider>
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(val) => {
          if (val) onChange(val as 'hourly' | 'daily')
        }}
        className="bg-muted/50 rounded-lg p-1"
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <ToggleGroupItem
              value="hourly"
              aria-label="Hourly forecast"
              className="data-[state=on]:bg-background data-[state=on]:shadow-sm text-xs sm:text-sm px-2 sm:px-3"
            >
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
              <span className="hidden xs:inline">Hourly</span>
            </ToggleGroupItem>
          </TooltipTrigger>
          <TooltipContent>
            <p>24-Hour Forecast</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <ToggleGroupItem
              value="daily"
              aria-label="Daily forecast"
              className="data-[state=on]:bg-background data-[state=on]:shadow-sm text-xs sm:text-sm px-2 sm:px-3"
            >
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
              <span className="hidden xs:inline">Daily</span>
            </ToggleGroupItem>
          </TooltipTrigger>
          <TooltipContent>
            <p>5-Day Forecast</p>
          </TooltipContent>
        </Tooltip>
      </ToggleGroup>
    </TooltipProvider>
  )
}
