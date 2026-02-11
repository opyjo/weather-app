import type { WeatherTheme } from './weather-types'

const musicGenreMap: Record<WeatherTheme, string[]> = {
  clear: ['Upbeat', 'Pop', 'Dance', 'Reggae', 'Summer Vibes', 'Feel Good'],
  clouds: ['Indie', 'Alternative', 'Chill', 'Ambient', 'Mellow', 'Contemplative'],
  rain: ['Jazz', 'Acoustic', 'Lo-fi', 'Classical', 'Blues', 'Soft Rock'],
  snow: ['Classical', 'Piano', 'Folk', 'Instrumental', 'Cozy', 'Winter Warmth'],
  storm: ['Rock', 'Metal', 'Electronic', 'Dramatic', 'Intense', 'Epic'],
  mist: ['Ambient', 'Downtempo', 'Dream Pop', 'Ethereal', 'Atmospheric', 'Mystical'],
}

export function getMusicGenres(theme: WeatherTheme): string[] {
  return musicGenreMap[theme] || musicGenreMap.clear
}
