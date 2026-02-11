'use client'

import { calculateEnergyUsage, getEnergyLevelLabel } from '@/lib/energy'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Zap, Flame, Snowflake, Leaf } from 'lucide-react'

interface EnergyPredictionCardProps {
  currentTemp: number
  baselineTemp: number
}

export function EnergyPredictionCard({ currentTemp, baselineTemp }: EnergyPredictionCardProps) {
  const energy = calculateEnergyUsage(currentTemp, baselineTemp)

  const getIcon = () => {
    switch (energy.type) {
      case 'heating':
        return <Flame className="h-4 w-4 text-orange-500" />
      case 'cooling':
        return <Snowflake className="h-4 w-4 text-blue-500" />
      default:
        return <Leaf className="h-4 w-4 text-green-500" />
    }
  }

  const getProgressColor = () => {
    switch (energy.level) {
      case 'low':
        return 'bg-green-500'
      case 'medium':
        return 'bg-yellow-500'
      case 'high':
        return 'bg-red-500'
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <CardTitle className="text-base sm:text-lg">Energy Estimate</CardTitle>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          Based on {baselineTemp}°C baseline
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getIcon()}
            <span className="text-xs sm:text-sm font-medium capitalize">
              {energy.type}
            </span>
          </div>
          <span className="text-lg sm:text-xl font-bold">{energy.usage}%</span>
        </div>

        <div className="space-y-2">
          <Progress
            value={energy.usage}
            className="h-2"
            indicatorClassName={getProgressColor()}
          />
          <p className="text-xs text-muted-foreground">
            {getEnergyLevelLabel(energy.level)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
