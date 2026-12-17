import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { scrollToId } from '../lib/scroll'
import { Mark } from './Logo'

const EXPLORE = [
  { id: 'collection', label: 'Collection' },
  { id: 'rarity', label: 'Rarity & odds' },
  { id: 'specimen', label: 'In 3D' },
  { id: 'unbox', label: 'Open a box' },
  { id: 'faq', label: 'FAQ' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer className="footer dark" ref={ref}>
      <div className="container footer__top">
        <div className="footer__brand">
          <Mark size={28} />
          <p>
            Collectible buckles for your laces.
            <br />
            <span className="muted">All buckles, no belts.</span>
          </p>
        </div>
        <nav className="footer__col" aria-label="Explore">
          <span className="mono muted">Explore</span>
          {EXPLORE.map((l) => (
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
        </nav>
        <nav className="footer__col" aria-label="Follow">
          <span className="mono muted">Follow</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a
            href="#drop"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('drop')
            }}
          >
            Drop list
          </a>
        </nav>
      </div>
      <div className="footer__word" aria-hidden="true">
        <motion.span style={{ y }}>BUHKLE</motion.span>
      </div>
      <div className="container footer__bottom mono muted">
        <span>© {new Date().getFullYear()} Buhkle</span>
        <span>Series 01 · Made for laces</span>
      </div>
    </footer>
  )
}
