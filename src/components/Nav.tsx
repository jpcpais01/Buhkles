import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { lockScroll, scrollToId } from '../lib/scroll'
import { Logo } from './Logo'
import { EASE } from './Motion'

const LINKS = [
  { id: 'collection', label: 'Collection' },
  { id: 'rarity', label: 'Rarity' },
  { id: 'specimen', label: 'In 3D' },
  { id: 'unbox', label: 'Open a box' },
]

export function Nav({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 600 && y > prev + 2)
    if (y < prev - 2) setHidden(false)
  })

  useEffect(() => {
    lockScroll(open)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    // let the menu close before scrolling
    setTimeout(() => scrollToId(id), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -110 : 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: ready && !scrolled ? 0.5 : 0 }}
      >
        <div className="nav__pill">
          <a
            href="#top"
            className="nav__logo"
            aria-label="Buhkle home"
            onClick={(e) => {
              e.preventDefault()
              go('top')
            }}
          >
            <Logo />
          </a>
          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.id)
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#drop"
            className="btn btn--light btn--sm nav__cta"
            onClick={(e) => {
              e.preventDefault()
              go('drop')
            }}
          >
            Join the drop
          </a>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)' }}
            exit={{ clipPath: 'circle(0% at 92% 40px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              {[...LINKS, { id: 'drop', label: 'Join the drop' }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                >
                  <span className="mono">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <p className="menu__foot">Series 01 · 20 designs revealed</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
