import type { CSSProperties } from 'react'

type Star = {
  size: number
  left: number
  top: number
  duration: string
  delay: string
  warm: boolean
}

function createStars(count: number): Star[] {
  let seed = 7
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }

  return Array.from({ length: count }, () => {
    const size = (rand() < 0.85 ? 1.5 : 2.5) + rand()
    const left = rand() * 100
    const top = rand() * 100
    const duration = `${(4 + rand() * 5).toFixed(2)}s`
    const delay = `${(-rand() * 8).toFixed(2)}s`
    const warm = rand() < 0.2
    return { size, left, top, duration, delay, warm }
  })
}

const stars = createStars(70)

export function StarSky() {
  return (
    <div className="sky" aria-hidden="true">
      {stars.map((star, index) => (
        <i
          key={index}
          className={star.warm ? 'warm' : undefined}
          style={
            {
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.left}%`,
              top: `${star.top}%`,
              '--dur': star.duration,
              '--delay': star.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
