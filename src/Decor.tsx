
import { memo, useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type DecorationProps = {
  className?: string
}

const PALETTE = {
  pink: '#FFB6D5',
  rose: '#D96C9D',
  lavender: '#CBB9ED',
  gold: '#E8C88B',
  ivory: '#FFF8F1'
}

/* Elegant decorative flower */
export const Flower = memo(function Flower({
  className = ''
}: DecorationProps) {
  return (
    <svg
      className={`flower ${className}`}
      viewBox="-50 -50 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="flower-petal">
          <stop offset="0%" stopColor="#FFE4EF" />
          <stop offset="100%" stopColor="#F5A9C8" />
        </radialGradient>
      </defs>

      {[0, 72, 144, 216, 288].map(angle => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0C-30-14-24-48-6-44L0-37 6-44C24-48 30-14 0 0Z"
          fill="url(#flower-petal)"
          stroke={PALETTE.rose}
          strokeWidth="1.3"
        />
      ))}

      <circle r="9" fill={PALETTE.gold} />
      <circle r="3" fill="#FFF4D8" />
    </svg>
  )
})

/* Soft pastel butterfly */
export const Butterfly = memo(function Butterfly({
  className = ''
}: DecorationProps) {
  const reducedMotion = useReducedMotion()

  return (
    <svg
      className={`butterfly ${className}`}
      viewBox="-50 -40 100 80"
      aria-hidden="true"
      focusable="false"
    >
      <g
        className="wings"
        fill="#E9DDFB"
        stroke={PALETTE.rose}
        strokeWidth="1.7"
      >
        <path d="M0 0C-12-42-52-32-42-6C-36 6-14 3 0 0C-34 8-30 40-8 26Z" />
        <path d="M0 0C12-42 52-32 42-6C36 6 14 3 0 0C34 8 30 40 8 26Z" />
      </g>

      <path
        d="M0-14V18"
        stroke="#8D3D66"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M0-14Q-8-28-12-25M0-14Q8-28 12-25"
        fill="none"
        stroke="#8D3D66"
        strokeWidth="1.5"
      />

      {!reducedMotion && (
        <motion.g
          animate={{ scaleX: [1, 0.35, 1] }}
          transition={{
            duration: 0.38,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{ transformOrigin: 'center' }}
        >
          <path
            d="M-3-1Q-34-35-43-7Q-34 9-3-1Z"
            fill="#F9D4E8"
            opacity="0.4"
          />
          <path
            d="M3-1Q34-35 43-7Q34 9 3-1Z"
            fill="#F9D4E8"
            opacity="0.4"
          />
        </motion.g>
      )}
    </svg>
  )
})

/* Decorative ribbon bow */
export const Bow = memo(function Bow() {
  return (
    <svg
      className="bow"
      viewBox="0 0 120 70"
      aria-hidden="true"
      focusable="false"
      fill="#F4A6C1"
      stroke={PALETTE.rose}
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M55 30 40 68 52 62 60 68 64 32ZM66 30 82 68 70 62 62 68Z" />

      <path d="M60 28C35-6 2 4 10 30S45 46 60 28Z" />
      <path d="M60 28C85-6 118 4 110 30S75 46 60 28Z" />

      <circle cx="60" cy="28" r="9" fill="#FFE0EC" />
      <circle cx="60" cy="28" r="3" fill={PALETTE.gold} />
    </svg>
  )
})

/* Lightweight atmospheric background */
const SKY_ITEMS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  type: ['heart', 'star', 'dot', 'petal'][i % 4],
  left: `${(i * 37 + 8) % 96}%`,
  top: `${(i * 53 + 5) % 94}%`,
  delay: `${-(i * 1.7)}s`,
  duration: `${13 + (i % 5) * 3}s`,
  symbol: ['♥', '✦', '·', ''][i % 4]
}))

export const Sky = memo(function Sky() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="sky" aria-hidden="true">
      <i className="cloud c1" />
      <i className="cloud c2" />

      {SKY_ITEMS.map(item => (
        <span
          key={item.id}
          className={item.type}
          style={{
            left: item.left,
            top: item.top,
            animationDelay: reducedMotion ? '0s' : item.delay,
            animationDuration: item.duration
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
})

/* Celebration burst: fewer particles, smoother movement */
export const Burst = memo(function Burst({
  id
}: {
  id: number
}) {
  const reducedMotion = useReducedMotion()

  const particles = useMemo(
    () => Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2
      const distance = 85 + (i % 4) * 30

      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        color: [
          PALETTE.rose,
          PALETTE.gold,
          PALETTE.pink,
          PALETTE.lavender
        ][i % 4],
        symbol: ['♥', '✦', '●', '✧'][i % 4]
      }
    }),
    []
  )

  if (id === 0) return null

  if (reducedMotion) {
    return (
      <div className="burst" aria-hidden="true">
        <span className="celebration-message">✨ ♥ ✨</span>
      </div>
    )
  }

  return (
    <div
      className="burst"
      key={id}
      aria-hidden="true"
    >
      {particles.map(particle => (
        <motion.span
          key={`${id}-${particle.id}`}
          initial={{
            x: 0,
            y: 0,
            opacity: 1,
            scale: 0.3,
            rotate: 0
          }}
          animate={{
            x: particle.x,
            y: particle.y,
            opacity: [1, 1, 0],
            scale: [0.3, 1, 0.6],
            rotate: 180
          }}
          transition={{
            duration: 1.6,
            delay: particle.id * 0.008,
            ease: 'easeOut'
          }}
          style={{
            color: particle.color,
            position: 'absolute',
            left: '50%',
            top: '50%',
            pointerEvents: 'none',
            willChange: 'transform, opacity'
          }}
        >
          {particle.symbol}
        </motion.span>
      ))}
    </div>
  )
})
