'use client'

import type { CurrentWeather } from '@/lib/weather-types'
import {
  generateTemperatureInsight,
  generateConditionInsight,
  generateHumidityInsight,
} from '@/lib/insights'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, TrendingUp, Droplets } from 'lucide-react'

interface AIInsightsCardProps {
  currentWeather: CurrentWeather
}

export function AIInsightsCard({ currentWeather }: AIInsightsCardProps) {
  const currentMonth = new Date(currentWeather.dt * 1000).getMonth()
  const tempInsight = generateTemperatureInsight(currentWeather.temp, currentMonth)
  const conditionInsight = generateConditionInsight(
    currentWeather.condition.description,
    currentWeather.humidity
  )
  const humidityInsight = generateHumidityInsight(currentWeather.humidity)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <CardTitle className="text-base sm:text-lg">AI Insights</CardTitle>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          Comparative weather analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="space-y-1 min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-medium">Temperature Analysis</p>
              <p className="text-xs text-muted-foreground">{tempInsight}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Droplets className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="space-y-1 min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-medium">Conditions</p>
              <p className="text-xs text-muted-foreground">{conditionInsight}</p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t">
          <Badge variant="outline" className="text-xs">
            {humidityInsight}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
