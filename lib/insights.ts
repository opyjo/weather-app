/**
 * Generate temperature-based insights with comparative analysis
 */
export function generateTemperatureInsight(current: number, month: number): string {
  // Simplified seasonal averages for Northern Hemisphere (Celsius)
  const seasonalAverages: Record<number, number> = {
    0: 2,   // January
    1: 3,   // February
    2: 7,   // March
    3: 12,  // April
    4: 17,  // May
    5: 22,  // June
    6: 25,  // July
    7: 24,  // August
    8: 20,  // September
    9: 14,  // October
    10: 8,  // November
    11: 3,  // December
  }

  const average = seasonalAverages[month] || 15
  const difference = current - average
  const absDiff = Math.abs(difference)

  if (absDiff < 3) {
    return `Temperature is typical for this time of year`
  }

  if (difference > 0) {
    if (absDiff < 5) {
      return `Slightly warmer than usual for this month`
    } else if (absDiff < 10) {
      return `Notably warmer than the seasonal average`
    } else {
      return `Unusually warm for this time of year`
    }
  } else {
    if (absDiff < 5) {
      return `Slightly cooler than usual for this month`
    } else if (absDiff < 10) {
      return `Notably cooler than the seasonal average`
    } else {
      return `Unusually cold for this time of year`
    }
  }
}

/**
 * Generate condition-based insights
 */
export function generateConditionInsight(condition: string, humidity: number): string {
  const lowerCondition = condition.toLowerCase()

  if (lowerCondition.includes('rain')) {
    if (humidity > 85) {
      return 'Heavy moisture in the air - perfect weather to stay cozy indoors'
    }
    return 'Rain is nature\'s way of washing away the old and bringing in the new'
  }

  if (lowerCondition.includes('snow')) {
    return 'Snow forecast - dress warmly and enjoy the winter wonderland'
  }

  if (lowerCondition.includes('cloud')) {
    if (humidity > 70) {
      return 'High humidity with clouds - rain may be on the way'
    }
    return 'Overcast conditions - great for outdoor activities without harsh sun'
  }

  if (lowerCondition.includes('clear') || lowerCondition.includes('sun')) {
    if (humidity < 40) {
      return 'Clear skies with low humidity - excellent visibility and comfortable conditions'
    }
    return 'Beautiful clear weather - perfect day to be outside'
  }

  if (lowerCondition.includes('storm') || lowerCondition.includes('thunder')) {
    return 'Stormy conditions - stay safe and avoid unnecessary travel'
  }

  if (lowerCondition.includes('mist') || lowerCondition.includes('fog')) {
    return 'Reduced visibility - drive carefully and allow extra travel time'
  }

  return 'Current weather conditions are stable'
}

/**
 * Generate humidity-based insights
 */
export function generateHumidityInsight(humidity: number): string {
  if (humidity < 30) {
    return 'Very dry air - stay hydrated and consider using a humidifier'
  } else if (humidity < 50) {
    return 'Comfortable humidity levels'
  } else if (humidity < 70) {
    return 'Moderate humidity - typical for most conditions'
  } else if (humidity < 85) {
    return 'High humidity - may feel muggy or sticky'
  } else {
    return 'Very high humidity - expect heavy moisture in the air'
  }
}

/**
 * Generate wind-based insights
 */
export function generateWindInsight(windSpeed: number): string {
  if (windSpeed < 5) {
    return 'Calm winds - peaceful conditions'
  } else if (windSpeed < 15) {
    return 'Light breeze - pleasant outdoor conditions'
  } else if (windSpeed < 25) {
    return 'Moderate winds - secure loose items outdoors'
  } else if (windSpeed < 40) {
    return 'Strong winds - take precautions when outside'
  } else {
    return 'Very strong winds - consider staying indoors'
  }
}
