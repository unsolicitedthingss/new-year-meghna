import { motion } from 'motion/react'

export const Flower = ({ className = '' }) => (
  <svg className={'flower ' + className} viewBox="-50 -50 100 100" aria-hidden>
    {[0, 72, 144, 216, 288].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0C-30-14-24-48-6-44L0-37 6-44C24-48 30-14 0 0Z" fill="#FFB6D5" stroke="#D96C9D" />)}
    <circle r="8" fill="#E8C88B" />
  </svg>)

export const Butterfly = ({ className = '' }) => (
  <svg className={'butterfly ' + className} viewBox="-50 -40 100 80" aria-hidden>
    <g className="wings" fill="#E9DDFB" stroke="#D96C9D" strokeWidth="2"><path d="M0 0C-12-42-52-32-42-6C-36 6-14 3 0 0C-34 8-30 40-8 26Z"/><path d="M0 0C12-42 52-32 42-6C36 6 14 3 0 0C34 8 30 40 8 26Z"/></g>
    <path d="M0-14V18" stroke="#8d3d66" strokeWidth="4" strokeLinecap="round"/>
  </svg>)

export const Bow = () => (
  <svg className="bow" viewBox="0 0 120 70" aria-hidden fill="#F4A6C1" stroke="#D96C9D" strokeWidth="2">
    <path d="M55 30 40 68 52 62 60 68 64 32ZM66 30 82 68 70 62 62 68Z"/><path d="M60 28C35-6 2 4 10 30S45 46 60 28ZM60 28C85-6 118 4 110 30S75 46 60 28Z"/><circle cx="60" cy="28" r="9"/>
  </svg>)

export const Sky = () => (
  <div className="sky" aria-hidden>
    <i className="cloud c1"/><i className="cloud c2"/>
    {Array.from({ length: 34 }, (_, i) => (
      <span key={i} className={['heart', 'star', 'dot', 'petal'][i % 4]}
        style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `-${i * 1.3}s`, animationDuration: `${9 + (i % 7) * 2}s` }}>
        {['♥', '✦', '•', ''][i % 4]}
      </span>))}
  </div>)

export const Burst = ({ id }: { id: number }) => id === 0 ? null : (
  <div className="burst" key={id} aria-hidden>
    {Array.from({ length: 70 }, (_, i) => {
      const a = i * 2.4, r = 70 + (i % 9) * 34
      return <motion.span key={i} style={{ color: ['#D96C9D', '#E8C88B', '#FFB6D5', '#b79be8'][i % 4] }}
        initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
        animate={{ x: Math.cos(a) * r, y: [0, Math.sin(a) * r, Math.sin(a) * r + 140], opacity: [1, 1, 0], scale: 1, rotate: a * 90 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}>{['♥', '✦', '▮', '●'][i % 4]}</motion.span>
    })}
  </div>)
