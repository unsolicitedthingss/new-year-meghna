import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Flower } from './Decor'

export default function Letter() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [text, setText] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}letter.md`, { cache: 'no-cache' })
      .then(r => { if (!r.ok) throw new Error(); return r.text() })
      .then(t => setText(/^\s*<!doctype/i.test(t) ? '' : t))
      .catch(() => setFailed(true))
  }, [])
  const waiting = failed || text === '' || text?.trim() === '' || text?.includes('[PASTE YOUR COMPLETE NEW YEAR LETTER HERE]')
  return (
    <section id="letter" ref={ref}>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <article className="paper">
        <Flower className="tl" /><Flower className="br" />
        {text === null && !failed ? <p>Unfolding your letter…</p> : waiting ? (
          <div className="empty"><h2>Dear Meghna 💗</h2>
            <p>{failed ? 'The letter could not be loaded. Please refresh the page.' : 'Your letter is still being written, with care. Come back soon ✨'}</p></div>
        ) : <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown>}
        <footer className="sign">With love, for you ♡</footer>
      </article>
    </section>)
}
