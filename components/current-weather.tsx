'use client'

import React from "react"

import { Card, CardContent } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { WeatherIcon } from '@/components/weather-icon'
import { formatTime, formatDate, getWeatherTheme, weatherThemeColors } from '@/lib/weather-types'
import type { CurrentWeather as CurrentWeatherType } from '@/lib/weather-types'
import { Sunrise, Sunset, Thermometer, Eye } from 'lucide-react'

interface CurrentWeatherProps {
  data: CurrentWeatherType
}

export function CurrentWeatherCard({ data }: CurrentWeatherProps) {
  const theme = getWeatherTheme(data.condition.id)
  const colors = weatherThemeColors[theme]

  return (
    <TooltipProvider>
      <Card className="relative overflow-hidden border-0 shadow-lg">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
          }}
        />
        <CardContent className="relative p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">
                  {data.city}, {data.country}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {formatDate(data.dt)}
                </p>
              </div>
              <div className="flex flex-col items-center">
                <WeatherIcon conditionId={data.condition.id} size={48} className="text-foreground" />
                <span className="text-xs text-muted-foreground mt-1 capitalize">
                  {data.condition.description}
                </span>
              </div>
            </div>

            {/* Temperature */}
            <div className="flex items-end gap-3">
              <span className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tighter text-foreground leading-none">
                {data.temp}
              </span>
              <span className="text-2xl sm:text-3xl text-muted-foreground mb-1 sm:mb-2">{'°C'}</span>
            </div>

            {/* Details row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              <DetailItem
                icon={<Thermometer size={16} />}
                label="Feels like"
                value={`${data.feels_like}°C`}
                tooltip="Perceived temperature based on humidity and wind"
              />
              <DetailItem
                icon={<Eye size={16} />}
                label="Visibility"
                value={`${data.visibility} km`}
                tooltip="Horizontal visibility distance"
              />
              <DetailItem
                icon={<Sunrise size={16} />}
                label="Sunrise"
                value={formatTime(data.sunrise, data.timezone)}
                tooltip="Time of sunrise (local time)"
              />
              <DetailItem
                icon={<Sunset size={16} />}
                label="Sunset"
                value={formatTime(data.sunset, data.timezone)}
                tooltip="Time of sunset (local time)"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

function DetailItem({ icon, label, value, tooltip }: { icon: React.ReactNode; label: string; value: string; tooltip?: string }) {
  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="text-muted-foreground cursor-help">{icon}</div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltip || label}</p>
        </TooltipContent>
      </Tooltip>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}
