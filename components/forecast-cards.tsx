'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { WeatherIcon } from '@/components/weather-icon'
import { formatDay } from '@/lib/weather-types'
import type { ForecastItem } from '@/lib/weather-types'
import { Droplets, Wind } from 'lucide-react'

interface ForecastCardsProps {
  forecast: ForecastItem[]
  viewType?: 'hourly' | 'daily'
}

export function ForecastCards({ forecast, viewType = 'hourly' }: ForecastCardsProps) {
  // Filter data based on view type
  let displayForecast: ForecastItem[]

  if (viewType === 'daily') {
    // Group by day and calculate actual daily highs and lows
    const dailyData = new Map<string, ForecastItem[]>()

    forecast.forEach((item) => {
      const date = new Date(item.dt * 1000).toDateString()
      if (!dailyData.has(date)) {
        dailyData.set(date, [])
      }
      dailyData.get(date)!.push(item)
    })

    // Create one forecast item per day with actual highs/lows
    displayForecast = Array.from(dailyData.entries()).slice(0, 5).map(([_, items]) => {
      // Find the item closest to noon for the representative data
      const noonItem = items.reduce((closest, item) => {
        const itemHour = new Date(item.dt * 1000).getHours()
        const closestHour = new Date(closest.dt * 1000).getHours()
        return Math.abs(itemHour - 12) < Math.abs(closestHour - 12) ? item : closest
      })

      // Calculate actual daily high and low
      const temps = items.map(item => item.temp)
      const temp_max = Math.max(...temps)
      const temp_min = Math.min(...temps)

      return {
        ...noonItem,
        temp_max,
        temp_min,
      }
    })
  } else {
    displayForecast = forecast.slice(0, 8) // 8 hourly forecasts (24 hours)
  }

  const title = viewType === 'daily' ? '5-Day Forecast' : '24-Hour Forecast'

  return (
    <TooltipProvider>
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium text-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {displayForecast.map((item) => (
              <ForecastDayCard key={item.dt} item={item} viewType={viewType} />
            ))}
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

function ForecastDayCard({ item, viewType }: { item: ForecastItem; viewType?: 'hourly' | 'daily' }) {
  const date = new Date(item.dt * 1000)
  const label = viewType === 'daily'
    ? formatDay(item.dt)
    : date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })

  return (
    <div className="flex flex-col items-center gap-2 rounded-lg bg-secondary/50 p-4">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <WeatherIcon conditionId={item.condition.id} size={28} className="text-foreground" />
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-foreground">{item.temp_max}°</span>
        <span className="text-sm text-muted-foreground">{item.temp_min}°</span>
      </div>
      <span className="text-xs text-muted-foreground capitalize">{item.condition.description}</span>
      <div className="flex items-center gap-3 mt-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1 cursor-help">
              <Droplets size={12} className="text-chart-3" />
              <span className="text-xs text-muted-foreground">{item.pop}%</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Precipitation Probability</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1 cursor-help">
              <Wind size={12} className="text-chart-1" />
              <span className="text-xs text-muted-foreground">{item.wind_speed}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Wind Speed (km/h)</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
