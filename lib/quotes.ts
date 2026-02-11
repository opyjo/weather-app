import type { WeatherTheme } from './weather-types'

interface Quote {
  quote: string
  author?: string
}

const quotes: Record<WeatherTheme, Quote[]> = {
  clear: [
    {
      quote: "Keep your face always toward the sunshine, and shadows will fall behind you.",
      author: "Walt Whitman"
    },
    {
      quote: "Today is a perfect day to start something new.",
    },
    {
      quote: "Sunshine is the best medicine.",
    },
    {
      quote: "Beautiful weather is nature's way of smiling at you.",
    },
  ],
  clouds: [
    {
      quote: "Behind every cloud is another cloud.",
      author: "Judy Garland"
    },
    {
      quote: "Clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky.",
      author: "Rabindranath Tagore"
    },
    {
      quote: "Even the darkest clouds have a silver lining.",
    },
    {
      quote: "Cloudy days make the sunny days feel even better.",
    },
  ],
  rain: [
    {
      quote: "Let the rain wash away all the pain of yesterday.",
    },
    {
      quote: "Some people feel the rain. Others just get wet.",
      author: "Bob Marley"
    },
    {
      quote: "Life isn't about waiting for the storm to pass, it's about learning to dance in the rain.",
    },
    {
      quote: "Rain is grace; rain is the sky descending to the earth.",
      author: "John Updike"
    },
  ],
  snow: [
    {
      quote: "Snowflakes are one of nature's most fragile things, but just look what they can do when they stick together.",
    },
    {
      quote: "In the depth of winter, I finally learned that within me there lay an invincible summer.",
      author: "Albert Camus"
    },
    {
      quote: "Winter is the time for comfort, for good food and warmth.",
      author: "Edith Sitwell"
    },
    {
      quote: "Kindness is like snow—it beautifies everything it covers.",
      author: "Kahlil Gibran"
    },
  ],
  storm: [
    {
      quote: "The greater the storm, the brighter the rainbow.",
    },
    {
      quote: "You can't calm the storm, so stop trying. What you can do is calm yourself. The storm will pass.",
    },
    {
      quote: "Every storm runs out of rain.",
      author: "Maya Angelou"
    },
    {
      quote: "Courage doesn't mean you don't get afraid. Courage means you don't let fear stop you.",
    },
  ],
  mist: [
    {
      quote: "In the mist of difficulty lies opportunity.",
    },
    {
      quote: "The fog will clear, and a new day will dawn.",
    },
    {
      quote: "Sometimes you need the fog to appreciate the clarity.",
    },
    {
      quote: "Mist is just clouds deciding to visit us closer.",
    },
  ],
}

export function getQuoteByWeather(theme: WeatherTheme): Quote {
  const themeQuotes = quotes[theme] || quotes.clear
  const randomIndex = Math.floor(Math.random() * themeQuotes.length)
  return themeQuotes[randomIndex]
}
