import { StrictMode, useState, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Bow, Burst, Butterfly, Flower, Sky } from './Decor'
const Letter = lazy(() => import('./Letter'))
import './styles.css'

const fade = { initial: { opacity: 0, scale: .94 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.08 }, transition: { duration: .7 } }

function Envelope({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false)
  const go = () => { if (open) return; setOpen(true); setTimeout(onDone, 3200) }
  return (
    <motion.main className="screen" {...fade}>
      <h2>{open ? 'Opening with love…' : 'A letter has arrived for you'}</h2>
      <button className={'envelope' + (open ? ' open' : '')} onClick={go} aria-label="Open the envelope for Meghna">
        <span className="back"/><span className="note"><b>Dear Meghna</b><i>♥</i></span><span className="front"/>
        <span className="label">For Meghna</span><span className="flap"/><span className="seal">♥</span>
        <Flower className="tl"/><Flower className="br"/>
      </button>
      <p>{open ? '✨' : 'Tap the envelope to break the seal'}</p>
    </motion.main>)
}

function App() {
  const [stage, setStage] = useState(0)
  const [burst, setBurst] = useState(0)
  const next = (n: number) => { window.scrollTo(0, 0); setStage(n) }
  const parallax = (e: React.PointerEvent) => {
    const s = document.documentElement.style
    s.setProperty('--px', `${(e.clientX / innerWidth - .5) * 18}px`)
    s.setProperty('--py', `${(e.clientY / innerHeight - .5) * 18}px`)
  }
  return (
    <MotionConfig reducedMotion="user"><div onPointerMove={parallax}>
      <Sky />
      <AnimatePresence mode="wait">
        {stage === 0 && <motion.main key="a" className="screen" {...fade}>
          <Bow /><Butterfly className="b1"/><Butterfly className="b2"/>
          <p className="script">A Little Something Special For You...</p>
          <h1>Happy New Year 2027, Meghna! 💗</h1>
          <p>Because someone as special as you deserves a little extra magic.</p>
          <button className="btn" onClick={() => next(1)}>Open Your Surprise ✨</button>
        </motion.main>}
        {stage === 1 && <Envelope key="b" onDone={() => next(2)} />}
        {stage === 2 && <motion.div key="c" {...{ initial: { opacity: 0 }, animate: { opacity: 1 } }}>
          <Suspense fallback={null}><Letter /></Suspense>
          <section className="screen party">
            {[1, 2, 3].map(i => <i key={i} className={'firework f' + i}/>)}
            <motion.h2 className="hello" initial={{ scale: .5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}>HELLO, 2027! ✨</motion.h2>
            <button className="btn" onClick={() => setBurst(b => b + 1)}>Celebrate with me 🎉</button>
            <Burst id={burst} />
          </section>
          <section className="screen ending">
            <Bow />
            <h2>Here's to another year of beautiful moments...</h2>
            <p className="wish">May 2027 bring you endless happiness, countless reasons to smile, wonderful surprises, and everything your heart wishes for. 💗</p>
            <p className="script big">Happy New Year, Meghna! 🎀</p>
            <div className="garden">{[0, 1, 2, 3, 4].map(i => <Flower key={i}/>)}</div>
            <small>Made with love for Meghna 💗</small>
          </section>
        </motion.div>}
      </AnimatePresence>
    </div></MotionConfig>)
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
