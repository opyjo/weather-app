'use client'

import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Sun,
  CloudSun,
} from 'lucide-react'

export function WeatherIcon({
  conditionId,
  className,
  size,
}: {
  conditionId: number
  className?: string
  size?: number
}) {
  const iconProps = { className, size }

  if (conditionId >= 200 && conditionId < 300) {
    return <CloudLightning {...iconProps} />
  }
  if (conditionId >= 300 && conditionId < 400) {
    return <CloudDrizzle {...iconProps} />
  }
  if (conditionId >= 500 && conditionId < 600) {
    return <CloudRain {...iconProps} />
  }
  if (conditionId >= 600 && conditionId < 700) {
    return <CloudSnow {...iconProps} />
  }
  if (conditionId >= 700 && conditionId < 800) {
    return <CloudFog {...iconProps} />
  }
  if (conditionId === 800) {
    return <Sun {...iconProps} />
  }
  if (conditionId === 801 || conditionId === 802) {
    return <CloudSun {...iconProps} />
  }
  return <Cloud {...iconProps} />
}
