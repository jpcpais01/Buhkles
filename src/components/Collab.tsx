import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, type PointerEvent } from 'react'
import { scrollToId } from '../lib/scroll'
import { Arrow } from './Hero'
import { EASE } from './Motion'

/*
  YEAT × BUHKEL: a concept collaboration hero, shown only when the page is opened
  with ?collab=yeat (see useCollab in App.tsx). It carries a visible "unofficial
  concept" note and is kept out of search engines while it is on screen.
*/

const SHOTS = {
  studio: '/collab/bell-studio.webp',
  closeup: '/collab/bell-closeup.webp',
  street: '/collab/bell-street.webp',
  sneaker: '/collab/bell-sneaker.webp',
}

const GALLERY = [
  { src: SHOTS.closeup, ar: 4 / 5, alt: 'The Bell buckle on a black runner, close up' },
  { src: SHOTS.sneaker, ar: 4 / 5, alt: 'The Bell buckle on a black runner, studio' },
  { src: SHOTS.street, ar: 4 / 5, alt: 'The Bell buckle worn on stone steps' },
  { src: SHOTS.studio, ar: 1, alt: 'The Bell buckle, detail' },
]

export function Collab({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // parallax depth per layer
  const backX = useTransform(sx, (v) => v * -14)
  const backY = useTransform(sy, (v) => v * -10)
  const midX = useTransform(sx, (v) => v * 10)
  const midY = useTransform(sy, (v) => v * 8)
  const frontX = useTransform(sx, (v) => v * 24)
  const frontY = useTransform(sy, (v) => v * 18)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const show = (delay: number, y = 40) => ({
    initial: { opacity: 0, y, filter: 'blur(10px)' },
    animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 1.2, ease: EASE, delay },
  })

  return (
    <section className="collab" id="collab" ref={ref} onPointerMove={onMove} aria-label="Yeat × BUHKEL">
      <div className="collab__glow" aria-hidden="true" />
      <div className="collab__ticker" aria-hidden="true">
        <div>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              {Array.from({ length: 6 }).map((__, i) => (
                <b key={i}>
                  YEAT <i>×</i> BUHKEL <em>001/025</em>
                </b>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="container collab__layout">
        <motion.div className="collab__copy" style={{ y: lift, opacity: fade }}>
          <motion.p className="collab__eyebrow mono" {...show(0.2, 16)}>
            <span className="collab__dot" /> Collaboration · Limited to 25
          </motion.p>
          <h1 className="collab__title">
            <motion.span className="collab__word collab__word--yeat" {...show(0.3)}>
              YEAT<span className="collab__x">×</span>
            </motion.span>
            <motion.span className="collab__word chrome-text" {...show(0.5)}>
              BUHKEL
            </motion.span>
          </h1>
          <motion.p className="collab__lead" {...show(0.65, 20)}>
            <strong>The Bell.</strong> Cast in translucent acid-green resin, with a polished steel prong, a
            four-point star and a small steel clapper. Twenty-five pieces, each one numbered.
          </motion.p>
          <motion.dl className="collab__specs" {...show(0.78, 16)}>
            <div>
              <dt>Edition</dt>
              <dd>001 – 025</dd>
            </div>
            <div>
              <dt>Finish</dt>
              <dd>Acid-green resin</dd>
            </div>
            <div>
              <dt>Release</dt>
              <dd>To be announced</dd>
            </div>
          </motion.dl>
          <motion.div className="collab__ctas" {...show(0.9, 16)}>
            <button className="btn btn--acid" onClick={() => scrollToId('drop')}>
              Get on the list <Arrow />
            </button>
            <button className="btn btn--glass" onClick={() => scrollToId('collab-gallery')}>
              See every angle
            </button>
          </motion.div>
        </motion.div>

        <div className="collab__stage" aria-hidden="true">
          <motion.div className="collab__shot collab__shot--back" style={{ x: backX, y: backY }} {...show(0.35, 60)}>
            <img src={SHOTS.street} alt="" />
          </motion.div>
          <motion.div className="collab__shot collab__shot--mid" style={{ x: midX, y: midY }} {...show(0.5, 60)}>
            <img src={SHOTS.closeup} alt="" />
          </motion.div>
          <motion.div className="collab__shot collab__shot--front" style={{ x: frontX, y: frontY }} {...show(0.65, 80)}>
            <img src={SHOTS.studio} alt="" fetchPriority="high" />
            <span className="collab__tag mono">No. 001/025</span>
          </motion.div>
        </div>
      </div>

      <div className="container collab__gallery" id="collab-gallery">
        {GALLERY.map((g, i) => (
          <motion.figure
            key={g.src}
            className="collab__frame"
            style={{ ['--ar' as string]: g.ar }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 1.1, ease: EASE, delay: i * 0.08 }}
          >
            <img src={g.src} alt={g.alt} loading="lazy" decoding="async" />
          </motion.figure>
        ))}
      </div>

      <p className="collab__legal mono">Unofficial concept · Not affiliated with or endorsed by Yeat</p>
    </section>
  )
}
