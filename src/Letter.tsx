
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Flower } from './Decor'

type LetterStatus = 'loading' | 'ready' | 'empty' | 'error'

const PLACEHOLDER = '[PASTE YOUR COMPLETE NEW YEAR LETTER HERE]'

export default function Letter() {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end']
  })

  const [status, setStatus] = useState<LetterStatus>('loading')
  const [text, setText] = useState('')
  const [attempt, setAttempt] = useState(0)

  const loadLetter = useCallback(async (signal: AbortSignal) => {
    setStatus('loading')

    try {
      const response = await fetch(
        `${import.meta.env.BASE_URL}letter.md`,
        { signal }
      )

      if (!response.ok) {
        throw new Error(`Letter request failed: ${response.status}`)
      }

      const contentType = response.headers.get('content-type') || ''

      if (contentType.includes('text/html')) {
        throw new Error('Expected a Markdown file, received HTML')
      }

      const content = await response.text()
      const trimmed = content.trim()

      if (
        !trimmed ||
        /^<!doctype html/i.test(trimmed) ||
        trimmed.includes(PLACEHOLDER)
      ) {
        setText('')
        setStatus('empty')
        return
      }

      setText(trimmed)
      setStatus('ready')
    } catch (error) {
      if (signal.aborted) return

      console.error('Unable to load Meghna’s letter:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    loadLetter(controller.signal)

    return () => controller.abort()
  }, [attempt, loadLetter])

  const retry = () => {
    setAttempt(value => value + 1)
  }

  return (
    <section
      id="letter"
      ref={ref}
      className="letter-section"
      aria-label="A special letter for Meghna"
    >
      {/* Reading progress */}
      <motion.div
        className="progress"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: 'left'
        }}
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        {status === 'loading' && (
          <motion.div
            key="loading"
            className="paper letter-state"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0 : 0.35 }}
            role="status"
          >
            <Flower className="tl" />
            <Flower className="br" />

            <div className="letter-loading-icon" aria-hidden="true">
              💌
            </div>

            <h2>Dear Meghna 💗</h2>
            <p className="script">
              A little something written just for you...
            </p>

            <span className="loading-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </motion.div>
        )}

        {status === 'empty' && (
          <motion.div
            key="empty"
            className="paper letter-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
          >
            <Flower className="tl" />
            <Flower className="br" />

            <h2>Dear Meghna 💗</h2>

            <p>
              Your letter is waiting to be written.
              Please add your message to the letter.md file.
            </p>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            key="error"
            className="paper letter-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="alert"
          >
            <Flower className="tl" />
            <Flower className="br" />

            <div className="letter-loading-icon" aria-hidden="true">
              💗
            </div>

            <h2>One little moment...</h2>

            <p>
              We couldn't load your letter right now.
              Please check your connection and try again.
            </p>

            <button
              type="button"
              className="btn"
              onClick={retry}
            >
              Try again ↻
            </button>
          </motion.div>
        )}

        {status === 'ready' && (
          <motion.article
            key="letter"
            className="paper"
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 28,
              scale: reducedMotion ? 1 : 0.975
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <Flower className="tl" />
            <Flower className="br" />

            <div className="paper-inner">
              <div className="letter-top">
                <span>✧ A LETTER FOR YOU ✧</span>
                <div aria-hidden="true">♡</div>
              </div>

              <div className="letter-content">
                <Markdown remarkPlugins={[remarkGfm]}>
                  {text}
                </Markdown>
              </div>

              <footer className="sign">
                With love, for you ♡
              </footer>

              <div className="letter-bottom" aria-hidden="true">
                ✧ ───────── ♥ ───────── ✧
              </div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
