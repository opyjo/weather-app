export interface WeatherCondition {
  id: number
  main: string
  description: string
  icon: string
}

export interface CurrentWeather {
  city: string
  country: string
  temp: number
  feels_like: number
  temp_min: number
  temp_max: number
  humidity: number
  pressure: number
  wind_speed: number
  wind_deg: number
  visibility: number
  clouds: number
  sunrise: number
  sunset: number
  dt: number
  timezone: number
  condition: WeatherCondition
}

export interface ForecastItem {
  dt: number
  temp: number
  temp_min: number
  temp_max: number
  humidity: number
  wind_speed: number
  condition: WeatherCondition
  pop: number
}

export interface WeatherData {
  current: CurrentWeather
  forecast: ForecastItem[]
}

export type WeatherTheme = 'clear' | 'clouds' | 'rain' | 'snow' | 'storm' | 'mist'

export function getWeatherTheme(conditionId: number): WeatherTheme {
  if (conditionId >= 200 && conditionId < 300) return 'storm'
  if (conditionId >= 300 && conditionId < 600) return 'rain'
  if (conditionId >= 600 && conditionId < 700) return 'snow'
  if (conditionId >= 700 && conditionId < 800) return 'mist'
  if (conditionId === 800) return 'clear'
  return 'clouds'
}

export const weatherThemeColors: Record<WeatherTheme, { from: string; to: string; accent: string }> = {
  clear: { from: '#1a73e8', to: '#f9a825', accent: '#fdd835' },
  clouds: { from: '#546e7a', to: '#78909c', accent: '#90a4ae' },
  rain: { from: '#37474f', to: '#455a64', accent: '#4fc3f7' },
  snow: { from: '#cfd8dc', to: '#eceff1', accent: '#e1f5fe' },
  storm: { from: '#263238', to: '#37474f', accent: '#ff6f00' },
  mist: { from: '#607d8b', to: '#78909c', accent: '#b0bec5' },
}

export function getWindDirection(deg: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return directions[Math.round(deg / 22.5) % 16]
}

export function formatTime(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000)
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  })
}

export function formatDay(timestamp: number): string {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export interface MoodEntry {
  date: string
  mood: 'great' | 'good' | 'neutral' | 'low' | 'bad'
  weather: {
    temp: number
    condition: string
    humidity: number
  }
}
