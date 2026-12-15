import { useSyncExternalStore, type CSSProperties } from 'react'
import { winterTheme } from '../../config/seasonalTheme'
import '../../styles/seasonal-snow.css'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const snowflakes = Array.from({ length: 36 }, (_, index) => {
  const duration = 16 + ((index * 11) % 17)

  return {
    left: `${(index * 73 + 19) % 100}%`,
    '--snow-size': `${6 + (index % 4) * 1.2}px`,
    '--snow-drift': `${(index % 4 === 0 ? -1 : 1) * (30 + ((index * 29) % 120))}px`,
    '--snow-sway': `${5 + (index % 5) * 2}px`,
    '--snow-sway-duration': `${4 + ((index * 7) % 6)}s`,
    '--snow-sway-delay': `-${(index * 13) % 9}s`,
    '--snow-opacity': 0.5 + (index % 5) * 0.08,
    animationDuration: `${duration}s`,
    animationDelay: `-${(duration * ((index * 37 + 13) % 100)) / 100}s`,
  } as CSSProperties
})

function isSnowVisible() {
  const now = Date.now()
  return (
    winterTheme.enabled &&
    now >= winterTheme.startsAt &&
    now < winterTheme.endsAt &&
    document.visibilityState !== 'hidden' &&
    !window.matchMedia?.(REDUCED_MOTION_QUERY).matches
  )
}

function subscribeToSnowVisibility(onChange: () => void) {
  if (!winterTheme.enabled) return () => {}

  const motionPreference = window.matchMedia?.(REDUCED_MOTION_QUERY)
  const timer = window.setInterval(onChange, 60_000)

  document.addEventListener('visibilitychange', onChange)
  motionPreference?.addEventListener?.('change', onChange)

  return () => {
    window.clearInterval(timer)
    document.removeEventListener('visibilitychange', onChange)
    motionPreference?.removeEventListener?.('change', onChange)
  }
}

const getServerSnapshot = () => false

export function SeasonalSnow() {
  const isVisible = useSyncExternalStore(
    subscribeToSnowVisibility,
    isSnowVisible,
    getServerSnapshot,
  )

  if (!isVisible) return null

  return (
    <div className="seasonal-snow" aria-hidden="true">
      {snowflakes.map((style, index) => (
        <span key={index} style={style} />
      ))}
    </div>
  )
}
