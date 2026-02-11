'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatDay } from '@/lib/weather-types'
import type { ForecastItem } from '@/lib/weather-types'

interface ForecastChartProps {
  forecast: ForecastItem[]
  viewType?: 'hourly' | 'daily'
}

export function ForecastChart({ forecast, viewType = 'hourly' }: ForecastChartProps) {
  // Filter data based on view type
  const filteredForecast = viewType === 'daily'
    ? forecast.filter((_, index) => index % 8 === 0) // Every 8th item for daily (24h/3h = 8 items per day)
    : forecast.slice(0, 8) // First 8 items for hourly (24 hours)

  const chartData = filteredForecast.map((item) => {
    const date = new Date(item.dt * 1000)
    const label = viewType === 'daily'
      ? formatDay(item.dt)
      : date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })

    return {
      day: label,
      temp: item.temp,
      humidity: item.humidity,
      wind: item.wind_speed,
    }
  })

  // Compute chart colors in JS (not CSS vars)
  const tempColor = '#3b82f6'
  const humidityColor = '#06b6d4'

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-foreground">Temperature Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[160px] sm:h-[200px] lg:h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={tempColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={tempColor} stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={humidityColor} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={humidityColor} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 15%, 20%)" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
                tickFormatter={(v) => `${v}°`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(222, 25%, 12%)',
                  border: '1px solid hsl(222, 15%, 20%)',
                  borderRadius: '8px',
                  color: 'hsl(220, 15%, 92%)',
                  fontSize: '13px',
                }}
                labelStyle={{ color: 'hsl(220, 15%, 92%)', fontWeight: 600 }}
                formatter={(value: number, name: string) => {
                  if (name === 'temp') return [`${value}°C`, 'Temperature']
                  if (name === 'humidity') return [`${value}%`, 'Humidity']
                  return [value, name]
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke={tempColor}
                strokeWidth={2}
                fill="url(#tempGradient)"
              />
              <Area
                type="monotone"
                dataKey="humidity"
                stroke={humidityColor}
                strokeWidth={1.5}
                fill="url(#humidityGradient)"
                strokeDasharray="4 4"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 rounded-full" style={{ backgroundColor: tempColor }} />
            <span className="text-xs text-muted-foreground">Temperature</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 rounded-full border-dashed border-t" style={{ borderColor: humidityColor }} />
            <span className="text-xs text-muted-foreground">Humidity</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
