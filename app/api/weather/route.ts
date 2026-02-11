import { NextRequest, NextResponse } from 'next/server'

const OPENWEATHER_BASE = 'https://api.openweathermap.org/data/2.5'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get('city')

  if (!city) {
    return NextResponse.json({ error: 'City parameter is required' }, { status: 400 })
  }

  const apiKey = process.env.OPENWEATHER_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'OpenWeather API key is not configured. Please add OPENWEATHER_API_KEY to your environment variables.' },
      { status: 500 },
    )
  }

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`${OPENWEATHER_BASE}/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`),
      fetch(`${OPENWEATHER_BASE}/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`),
    ])

    if (!currentRes.ok) {
      const errorData = await currentRes.json()
      if (currentRes.status === 401) {
        return NextResponse.json(
          { error: 'Invalid OpenWeather API key. Please verify your OPENWEATHER_API_KEY environment variable. New API keys can take up to 2 hours to activate after creation at openweathermap.org.' },
          { status: 401 },
        )
      }
      if (currentRes.status === 404) {
        return NextResponse.json({ error: `City "${city}" not found. Please check the spelling and try again.` }, { status: 404 })
      }
      return NextResponse.json({ error: errorData.message || 'Failed to fetch weather data' }, { status: currentRes.status })
    }

    const currentData = await currentRes.json()
    const forecastData = await forecastRes.json()

    const current = {
      city: currentData.name,
      country: currentData.sys.country,
      temp: Math.round(currentData.main.temp),
      feels_like: Math.round(currentData.main.feels_like),
      temp_min: Math.round(currentData.main.temp_min),
      temp_max: Math.round(currentData.main.temp_max),
      humidity: currentData.main.humidity,
      pressure: currentData.main.pressure,
      wind_speed: Math.round(currentData.wind.speed * 3.6),
      wind_deg: currentData.wind.deg,
      visibility: Math.round(currentData.visibility / 1000),
      clouds: currentData.clouds.all,
      sunrise: currentData.sys.sunrise,
      sunset: currentData.sys.sunset,
      dt: currentData.dt,
      timezone: currentData.timezone,
      condition: currentData.weather[0],
    }

    // Return raw forecast data (3-hour intervals) for components to filter
    const forecast = forecastData.list.map((item: typeof forecastData.list[0]) => ({
      dt: item.dt,
      temp: Math.round(item.main.temp),
      temp_min: Math.round(item.main.temp_min),
      temp_max: Math.round(item.main.temp_max),
      humidity: item.main.humidity,
      wind_speed: Math.round(item.wind.speed * 3.6),
      condition: item.weather[0],
      pop: Math.round(item.pop * 100),
    }))

    return NextResponse.json({ current, forecast }, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch weather data. Please try again.' }, { status: 500 })
  }
}
