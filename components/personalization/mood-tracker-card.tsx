'use client'

import { useState } from 'react'
import type { CurrentWeather, MoodEntry } from '@/lib/weather-types'
import { usePersonalization } from '@/contexts/personalization-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Smile, Meh, Frown, TrendingUp, TrendingDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface MoodTrackerCardProps {
  currentWeather: CurrentWeather
}

const moodValues = {
  great: 5,
  good: 4,
  neutral: 3,
  low: 2,
  bad: 1,
}

const moodEmojis = {
  great: '😄',
  good: '🙂',
  neutral: '😐',
  low: '😕',
  bad: '😢',
}

export function MoodTrackerCard({ currentWeather }: MoodTrackerCardProps) {
  const { addMoodEntry, preferences } = usePersonalization()
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null)

  const handleMoodSelect = (mood: MoodEntry['mood']) => {
    const entry: MoodEntry = {
      date: new Date().toISOString(),
      mood,
      weather: {
        temp: currentWeather.temp,
        condition: currentWeather.condition.main,
        humidity: currentWeather.humidity,
      },
    }
    addMoodEntry(entry)
    setSelectedMood(mood)

    // Reset selection after 2 seconds
    setTimeout(() => setSelectedMood(null), 2000)
  }

  // Prepare chart data
  const chartData = preferences.moodHistory
    .slice(-7) // Last 7 entries
    .map((entry) => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      mood: moodValues[entry.mood],
      temp: entry.weather.temp,
    }))

  const hasHistory = preferences.moodHistory.length > 0

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Smile className="h-4 w-4 text-primary" />
          <CardTitle className="text-base sm:text-lg">Mood Tracker</CardTitle>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          How are you feeling today?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Mood Input */}
        <div className="flex gap-2 justify-between">
          {(Object.keys(moodEmojis) as Array<keyof typeof moodEmojis>).map((mood) => (
            <Button
              key={mood}
              variant={selectedMood === mood ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleMoodSelect(mood)}
              className="flex-1 text-lg sm:text-xl h-10 sm:h-12 p-0"
              title={mood}
            >
              {moodEmojis[mood]}
            </Button>
          ))}
        </div>

        {/* Mood History Chart */}
        {hasHistory && chartData.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-muted-foreground">Last 7 Entries</h4>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={chartData}>
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[1, 5]}
                  ticks={[1, 2, 3, 4, 5]}
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  width={20}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => {
                    const moodLabel = Object.keys(moodValues).find(
                      (key) => moodValues[key as keyof typeof moodValues] === value
                    )
                    return [moodLabel, 'Mood']
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="mood"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {!hasHistory && (
          <div className="text-center py-4 text-xs text-muted-foreground">
            Track your mood to see patterns over time
          </div>
        )}
      </CardContent>
    </Card>
  )
}
