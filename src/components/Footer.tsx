import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { scrollToId } from '../lib/scroll'
import { Mark, Sparkle } from './Logo'

const LINKS = [
  { id: 'collection', label: 'Collection' },
  { id: 'specimen', label: 'In 3D' },
  { id: 'drop', label: 'The drop' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['35%', '0%'])
  const o = useTransform(scrollYProgress, [0.2, 1], [0, 1])

  return (
    <footer className="footer" ref={ref}>
      <div className="container footer__top">
        <div className="footer__brand">
          <Mark width={92} />
          <p>
            Collectible buckles for your laces.
            <br />
            <span className="muted">All buckles, no belts.</span>
          </p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(l.id)
              }}
            >
              {l.label}
            </a>
          ))}
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">
            TikTok
          </a>
        </nav>
      </div>
      <div className="footer__word" aria-hidden="true">
        <motion.span style={{ y, opacity: o }}>BUHKEL</motion.span>
      </div>
      <div className="container footer__bottom mono">
        <span>© {new Date().getFullYear()} Buhkel</span>
        <span className="footer__made">
          <Sparkle size={9} /> Series 01
        </span>
      </div>
    </footer>
  )
}
