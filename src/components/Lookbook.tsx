import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LOOKBOOK, PHOTOS, padNo, photoOf, type Buckle } from '../data/buckles'
import { reducedMotion } from '../lib/scroll'
import { RarityPill } from './Collection'
import { Eyebrow, Reveal, Title } from './Motion'

/** Pinned, scroll-driven horizontal gallery on wide screens; a swipeable row on phones. */
function usePinned() {
  const query = '(min-width: 900px)'
  const [pinned, setPinned] = useState(() => window.matchMedia(query).matches && !reducedMotion())
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setPinned(mq.matches && !reducedMotion())
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return pinned
}

export function Lookbook({ onOpen }: { onOpen: (b: Buckle) => void }) {
  const pinned = usePinned()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  const [active, setActive] = useState(0)

  // how far the row has to slide: its full width minus one screen
  useEffect(() => {
    const el = track.current
    if (!el || !pinned) return
    const measure = () => setTravel(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const eased = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const x = useTransform(eased, (p) => -p * travel)
  const drift = useTransform(eased, [0, 1], ['5%', '-5%'])
  const bar = useTransform(eased, [0, 1], [0.04, 1])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (pinned) setActive(Math.min(LOOKBOOK.length - 1, Math.round(p * (LOOKBOOK.length - 1))))
  })

  // phones: track which shot is centred in the swipe row
  const onRowScroll = () => {
    const el = track.current
    if (!el || pinned) return
    const max = el.scrollWidth - el.clientWidth
    setActive(Math.round((el.scrollLeft / Math.max(1, max)) * (LOOKBOOK.length - 1)))
  }

  return (
    <section
      ref={section}
      className={`lookbook ${pinned ? 'is-pinned' : ''}`}
      id="lookbook"
      style={pinned ? { height: `calc(100vh + ${travel}px)` } : undefined}
    >
      <div className="lookbook__sticky">
        <div className="container lookbook__head">
          <div>
            <Eyebrow>Lookbook</Eyebrow>
            <Title className="h2" text={'Out in the *wild.*'} />
          </div>
          <Reveal className="lookbook__aside">
            <p>On laces, on the street, in the studio. A few pieces from Series 01, shot the way they are worn.</p>
            <span className="lookbook__count mono">
              <b>{padNo(active + 1).slice(1)}</b> / {padNo(LOOKBOOK.length).slice(1)}
            </span>
          </Reveal>
        </div>

        <motion.div
          ref={track}
          className="lookbook__track"
          style={pinned ? { x } : undefined}
          onScroll={onRowScroll}
        >
          {LOOKBOOK.map((b, i) => (
            <motion.figure
              key={b.slug}
              className={`look ${PHOTOS[b.slug] > 1.2 ? 'look--wide' : ''}`}
              style={{ ['--ar' as string]: PHOTOS[b.slug], ['--tint' as string]: b.tint }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px -5% 0px 0px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: pinned ? Math.min(i, 4) * 0.08 : 0 }}
            >
              <button className="look__btn" onClick={() => onOpen(b)} data-cursor="View" aria-label={`View ${b.name}`}>
                <span className="look__frame">
                  <motion.img
                    src={photoOf(b)}
                    alt={`${b.name} buckle, product photograph`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={pinned ? { x: drift } : undefined}
                  />
                </span>
                <figcaption className="look__cap">
                  <span className="mono look__no">No. {padNo(b.no)}</span>
                  <span className="look__name">{b.name}</span>
                  <RarityPill id={b.rarity} />
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </motion.div>

        <div className="container lookbook__foot" aria-hidden="true">
          <span className="lookbook__bar">
            <motion.span style={pinned ? { scaleX: bar } : { scaleX: (active + 1) / LOOKBOOK.length }} />
          </span>
          <span className="mono lookbook__hint">{pinned ? 'Scroll to browse' : 'Swipe to browse'}</span>
        </div>
      </div>
    </section>
  )
}
