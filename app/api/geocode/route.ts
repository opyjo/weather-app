import { NextRequest, NextResponse } from 'next/server'

const OPENWEATHER_GEO = 'https://api.openweathermap.org/geo/1.0'

interface GeoResult {
  name: string
  local_names?: Record<string, string>
  lat: number
  lon: number
  country: string
  state?: string
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')

  if (!query || query.trim().length < 2) {
    return NextResponse.json([])
  }

  const apiKey = process.env.OPENWEATHER_API_KEY
  console.log("[v0] OPENWEATHER_API_KEY exists:", !!apiKey, "length:", apiKey?.length)
  if (!apiKey) {
    return NextResponse.json(
      { error: 'OpenWeather API key is not configured.' },
      { status: 500 },
    )
  }

  try {
    const geoUrl = `${OPENWEATHER_GEO}/direct?q=${encodeURIComponent(query.trim())}&limit=5&appid=${apiKey}`
    console.log("[v0] Fetching geocode URL (key redacted):", geoUrl.replace(apiKey, '***'))
    const res = await fetch(geoUrl)

    console.log("[v0] OpenWeather geocode response status:", res.status)
    if (!res.ok) {
      const errorText = await res.text()
      console.log("[v0] OpenWeather geocode error:", errorText)
      return NextResponse.json([])
    }

    const data: GeoResult[] = await res.json()
    console.log("[v0] Geocode results count:", data.length)

    const suggestions = data.map((item) => ({
      name: item.name,
      country: item.country,
      state: item.state || null,
      lat: item.lat,
      lon: item.lon,
      label: item.state
        ? `${item.name}, ${item.state}, ${item.country}`
        : `${item.name}, ${item.country}`,
    }))

    return NextResponse.json(suggestions, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    })
  } catch {
    return NextResponse.json([])
  }
}
