import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { lockScroll, scrollToId } from '../lib/scroll'
import { Logo } from './Logo'
import { EASE } from './Motion'

const LINKS = [
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'collection', label: 'Collection' },
  { id: 'specimen', label: 'In 3D' },
  { id: 'drop', label: 'The drop' },
]

export function Nav({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    if (y > 700 && y > prev + 2) setHidden(true)
    if (y < prev - 2) setHidden(false)
  })

  useEffect(() => {
    lockScroll(open)
  }, [open])

  const go = (id: string) => {
    const wasOpen = open
    setOpen(false)
    setTimeout(() => scrollToId(id), wasOpen ? 380 : 0)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -110 : 0, opacity: 1 } : { y: -40, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: ready && !scrolled ? 0.7 : 0 }}
      >
        <div className="nav__bar container">
          <a
            href="#top"
            className="nav__logo"
            aria-label="Buhkel, back to top"
            onClick={(e) => {
              e.preventDefault()
              go('top')
            }}
          >
            <Logo size={56} />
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
            className="btn btn--chrome btn--sm nav__cta"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
            transition={{ duration: 0.4 }}
          >
            <nav aria-label="Mobile">
              {[...LINKS, { id: 'top', label: 'Back to top' }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  initial={{ y: 30, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.06 }}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
