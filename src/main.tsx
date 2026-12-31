
import { StrictMode, Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'

import { Bow, Burst, Butterfly, Flower, Sky } from './Decor'
import './styles.css'

const Letter = lazy(() => import('./Letter'))

type Stage = 0 | 1 | 2

const screenTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: {
    duration: 0.55,
    ease: [0.22, 1, 0.36, 1] as const
  }
}

function Envelope({ onDone }: { onDone: () => void }) {
  const [isOpen, setIsOpen] = useState(false)

  // Automatically reveal the letter after the envelope animation.
  // The timeout is cleaned up if this component unmounts.
  useEffect(() => {
    if (!isOpen) return

    const timer = window.setTimeout(() => {
      onDone()
    }, 1800)

    return () => window.clearTimeout(timer)
  }, [isOpen, onDone])

  const openEnvelope = () => {
    if (isOpen) return
    setIsOpen(true)
  }

  return (
    <motion.main
      className="screen envelope-screen"
      {...screenTransition}
      aria-label="A special letter for Meghna"
    >
      <div className="envelope-heading">
        <p className="script">Something written from the heart...</p>

        <h2>
          {isOpen
            ? 'A little love is on its way...'
            : 'A letter has arrived for you'}
        </h2>
      </div>

      <button
        type="button"
        className={`envelope${isOpen ? ' open' : ''}`}
        onClick={openEnvelope}
        disabled={isOpen}
        aria-label="Open your special letter"
        aria-expanded={isOpen}
      >
        <span className="back" aria-hidden="true" />

        <span className="note" aria-hidden="true">
          <b>Dear Meghna</b>
          <i>♥</i>
        </span>

        <span className="front" aria-hidden="true" />

        <span className="label" aria-hidden="true">
          For Meghna
        </span>

        <span className="flap" aria-hidden="true" />
        <span className="seal" aria-hidden="true">♥</span>

        <Flower className="tl" />
        <Flower className="br" />
      </button>

      <motion.p
        className="envelope-hint"
        key={isOpen ? 'opened' : 'closed'}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-live="polite"
      >
        {isOpen
          ? '✨ Your letter is unfolding with love...'
          : 'Tap once to open your letter 💌'}
      </motion.p>
    </motion.main>
  )
}

function App() {
  const [stage, setStage] = useState<Stage>(0)
  const [burst, setBurst] = useState(0)

  const changeStage = useCallback((nextStage: Stage) => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    })

    setStage(nextStage)
  }, [])

  const celebrate = useCallback(() => {
    setBurst(current => current + 1)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">

        {/* Background atmosphere */}
        <Sky />

        <AnimatePresence mode="wait" initial={false}>

          {/* WELCOME SCREEN */}
          {stage === 0 && (
            <motion.main
              key="welcome"
              className="screen welcome-screen"
              {...screenTransition}
            >
              <Bow />

              <Butterfly className="b1" />
              <Butterfly className="b2" />

              <p className="script">
                A Little Something Special For You...
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.65 }}
              >
                Happy New Year 2027, Meghna! 💗
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                Because someone as special as you deserves
                a little extra magic.
              </motion.p>

              <motion.button
                type="button"
                className="btn"
                onClick={() => changeStage(1)}
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.96 }}
              >
                Open Your Surprise ✨
              </motion.button>
            </motion.main>
          )}

          {/* ENVELOPE SCREEN */}
          {stage === 1 && (
            <Envelope
              key="envelope"
              onDone={() => changeStage(2)}
            />
          )}

          {/* LETTER AND CELEBRATION */}
          {stage === 2 && (
            <motion.div
              key="letter-and-celebration"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65 }}
              className="final-experience"
            >

              <Suspense
                fallback={
                  <section className="screen letter-loading">
                    <motion.div
                      animate={{ rotate: [0, 12, -12, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    >
                      💌
                    </motion.div>

                    <p className="script">
                      Unfolding your letter...
                    </p>
                  </section>
                }
              >
                <Letter />
              </Suspense>

              {/* NEW YEAR CELEBRATION */}
              <section className="screen party">
                <div className="fireworks-layer" aria-hidden="true">
                  {[1, 2, 3].map(i => (
                    <i
                      key={i}
                      className={`firework f${i}`}
                    />
                  ))}
                </div>

                <motion.h2
                  className="hello"
                  initial={{ scale: 0.75, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 13
                  }}
                >
                  HELLO, 2027! ✨
                </motion.h2>

                <p className="script">
                  A fresh chapter. A thousand new possibilities.
                </p>

                <motion.button
                  type="button"
                  className="btn"
                  onClick={celebrate}
                  whileHover={{ scale: 1.045 }}
                  whileTap={{ scale: 0.94 }}
                >
                  Celebrate with me 🎉
                </motion.button>

                <Burst id={burst} />
              </section>

              {/* FINAL MESSAGE */}
              <section className="screen ending">
                <Bow />

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  Here's to another year of beautiful moments...
                </motion.h2>

                <motion.p
                  className="wish"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  May 2027 bring you endless happiness,
                  countless reasons to smile, wonderful surprises,
                  and everything your heart wishes for. 💗
                </motion.p>

                <motion.p
                  className="script big"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.7 }}
                >
                  Happy New Year, Meghna! 🎀
                </motion.p>

                <div className="garden" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map(i => (
                    <Flower key={i} />
                  ))}
                </div>

                <small>Made with love for Meghna 💗</small>
              </section>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Could not find the root element in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
