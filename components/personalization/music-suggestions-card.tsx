'use client'

import type { WeatherTheme } from '@/lib/weather-types'
import { getMusicGenres } from '@/lib/music'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Music } from 'lucide-react'

interface MusicSuggestionsCardProps {
  weatherTheme: WeatherTheme
}

export function MusicSuggestionsCard({ weatherTheme }: MusicSuggestionsCardProps) {
  const genres = getMusicGenres(weatherTheme)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Music className="h-4 w-4 text-primary" />
          <CardTitle className="text-base sm:text-lg">Music Mood</CardTitle>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          Genres matching the weather vibe
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <Badge
              key={genre}
              variant="secondary"
              className="px-2 py-1 text-xs sm:text-sm cursor-default hover:bg-secondary/80 transition-colors"
            >
              {genre}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
