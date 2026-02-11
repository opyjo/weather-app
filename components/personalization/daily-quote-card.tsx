'use client'

import { useEffect, useState } from 'react'
import type { WeatherTheme } from '@/lib/weather-types'
import { getQuoteByWeather } from '@/lib/quotes'
import { Card, CardContent } from '@/components/ui/card'
import { Quote } from 'lucide-react'

interface DailyQuoteCardProps {
  weatherTheme: WeatherTheme
}

export function DailyQuoteCard({ weatherTheme }: DailyQuoteCardProps) {
  const [quote, setQuote] = useState({ quote: '', author: '' })

  useEffect(() => {
    const newQuote = getQuoteByWeather(weatherTheme)
    setQuote(newQuote)
  }, [weatherTheme])

  return (
    <Card className="overflow-hidden border-l-4 border-l-primary">
      <CardContent className="p-4 sm:p-6">
        <div className="flex gap-3 sm:gap-4">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Quote className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <blockquote className="text-sm sm:text-base md:text-lg font-medium text-foreground leading-relaxed">
              "{quote.quote}"
            </blockquote>
            {quote.author && (
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                — {quote.author}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
