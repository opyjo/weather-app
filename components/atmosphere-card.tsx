'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Progress } from '@/components/ui/progress'
import { Droplets, Wind, Gauge, Cloud } from 'lucide-react'
import { getWindDirection } from '@/lib/weather-types'
import type { CurrentWeather } from '@/lib/weather-types'

interface AtmosphereCardProps {
  data: CurrentWeather
}

export function AtmosphereCard({ data }: AtmosphereCardProps) {
  return (
    <TooltipProvider>
      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-3 p-4 sm:p-6">
          <CardTitle className="text-base font-medium text-foreground">Atmosphere</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 sm:gap-5 p-4 sm:p-6">
          <AtmosphereItem
            icon={<Droplets size={20} className="text-chart-3" />}
            label="Humidity"
            value={`${data.humidity}%`}
            progress={data.humidity}
            tooltip="Relative humidity in the air"
          />
          <AtmosphereItem
            icon={<Wind size={20} className="text-chart-1" />}
            label="Wind"
            value={`${data.wind_speed} km/h`}
            detail={getWindDirection(data.wind_deg)}
            tooltip="Wind speed and direction"
          />
          <AtmosphereItem
            icon={<Gauge size={20} className="text-chart-2" />}
            label="Pressure"
            value={`${data.pressure} hPa`}
            tooltip="Atmospheric pressure at sea level"
          />
          <AtmosphereItem
            icon={<Cloud size={20} className="text-muted-foreground" />}
            label="Cloud Cover"
            value={`${data.clouds}%`}
            progress={data.clouds}
            tooltip="Percentage of sky covered by clouds"
          />
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

function AtmosphereItem({
  icon,
  label,
  value,
  progress,
  detail,
  tooltip,
}: {
  icon: React.ReactNode
  label: string
  value: string
  progress?: number
  detail?: string
  tooltip?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-help">
              {icon}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltip || label}</p>
          </TooltipContent>
        </Tooltip>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-semibold text-foreground">{value}</p>
      {detail && (
        <p className="text-xs text-muted-foreground">{detail}</p>
      )}
      {progress !== undefined && (
        <Progress value={progress} className="h-1.5" />
      )}
    </div>
  )
}
