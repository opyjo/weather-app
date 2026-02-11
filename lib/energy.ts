interface EnergyUsage {
  usage: number
  level: 'low' | 'medium' | 'high'
  type: 'heating' | 'cooling' | 'minimal'
}

/**
 * Calculate estimated energy usage based on temperature difference from baseline
 * @param currentTemp Current temperature in Celsius
 * @param baselineTemp Comfortable baseline temperature in Celsius (default: 20°C)
 * @returns Energy usage estimation
 */
export function calculateEnergyUsage(
  currentTemp: number,
  baselineTemp: number = 20
): EnergyUsage {
  const tempDifference = Math.abs(currentTemp - baselineTemp)
  const energyFactor = 3.5 // Arbitrary factor for visualization
  const usage = Math.round(tempDifference * energyFactor)

  let level: 'low' | 'medium' | 'high'
  if (tempDifference < 5) {
    level = 'low'
  } else if (tempDifference < 12) {
    level = 'medium'
  } else {
    level = 'high'
  }

  const type = currentTemp > baselineTemp ? 'cooling' : currentTemp < baselineTemp ? 'heating' : 'minimal'

  return {
    usage: Math.min(usage, 100), // Cap at 100 for percentage display
    level,
    type,
  }
}

/**
 * Get a descriptive label for the energy level
 */
export function getEnergyLevelLabel(level: 'low' | 'medium' | 'high'): string {
  switch (level) {
    case 'low':
      return 'Low energy usage - Comfortable temperature'
    case 'medium':
      return 'Moderate energy usage - Climate control active'
    case 'high':
      return 'High energy usage - Extreme temperature difference'
  }
}

/**
 * Get color for energy level visualization
 */
export function getEnergyLevelColor(level: 'low' | 'medium' | 'high'): string {
  switch (level) {
    case 'low':
      return 'bg-green-500'
    case 'medium':
      return 'bg-yellow-500'
    case 'high':
      return 'bg-red-500'
  }
}
