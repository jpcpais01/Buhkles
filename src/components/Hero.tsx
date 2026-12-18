import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Suspense, useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { scrollToId } from '../lib/scroll'
import { BuckleModel, MODELS } from '../three/BuckleModel'
import { Stage, useLayout } from '../three/Stage'
import { Studio } from '../three/Studio'
import { Turntable } from '../three/Turntable'
import { useDragTurn, type TurnState } from '../three/turn'
import { Sparkle } from './Logo'
import { EASE, Title } from './Motion'

function HeroScene({ turn, scroll }: { turn: RefObject<TurnState>; scroll: MotionValue<number> }) {
  const { viewport, wide } = useLayout()
  const width = wide
    ? Math.min(viewport.width * 0.5, viewport.height * 0.86, 3.5)
    : Math.min(viewport.width * 0.92, 2.9)
  const pos: [number, number, number] = wide ? [viewport.width * 0.17, 0.06, 0] : [0, viewport.height * 0.2, 0]
  return (
    <>
      <Studio />
      <Suspense fallback={null}>
        <Turntable turn={turn} scroll={scroll} position={pos}>
          <BuckleModel url={MODELS.flame} finish="holo" width={width} />
        </Turntable>
      </Suspense>
    </>
  )
}

/* chrome glints scattered around the buckle */
const GLINTS = [
  { x: 58, y: 24, s: 22, d: 0 },
  { x: 86, y: 30, s: 14, d: 1.3 },
  { x: 92, y: 62, s: 26, d: 2.1 },
  { x: 54, y: 68, s: 12, d: 0.7 },
  { x: 73, y: 16, s: 10, d: 2.8 },
  { x: 47, y: 44, s: 9, d: 3.4 },
]

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%'])
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const { state, bind } = useDragTurn()
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      if (state.current.touched) {
        setTouched(true)
        clearInterval(id)
      }
    }, 300)
    return () => clearInterval(id)
  }, [state])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--py', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={onMove}>
      <div className="hero__aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero__spot" aria-hidden="true" />

      <motion.div
        className="hero__canvas"
        data-cursor="Drag"
        {...bind}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2, ease: EASE, delay: 0.05 }}
      >
        <Stage className="stage">
          <HeroScene turn={state} scroll={scrollYProgress} />
        </Stage>
      </motion.div>

      <motion.div className="hero__glints" aria-hidden="true" style={{ opacity: fade }}>
        {GLINTS.map((g, i) => (
          <span
            key={i}
            style={{
              left: `${g.x}%`,
              top: `${g.y}%`,
              animationDelay: `${g.d + 1.6}s`,
            }}
          >
            <Sparkle size={g.s} />
          </span>
        ))}
      </motion.div>

      <motion.div className="hero__inner container" style={{ y: textY, opacity: fade }}>
        <motion.p
          className="hero__eyebrow mono"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        >
          <span className="live-dot" /> Series 01 · Now revealing
        </motion.p>
        <Title as="h1" className="hero__title" text={'Fasten\nsomething\n*rare.*'} play={ready} delay={0.25} />
        <motion.div
          className="hero__aside"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.95 }}
        >
          <p>
            Collectible buckles for your laces. Hundreds of designs, five rarities, one sealed box. You never know
            which one you are going to get.
          </p>
          <div className="hero__ctas">
            <a
              href="#collection"
              className="btn btn--chrome"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('collection')
              }}
            >
              Explore the collection
              <Arrow />
            </a>
            <a
              href="#specimen"
              className="btn btn--glass"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('specimen')
              }}
            >
              See it in 3D
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__foot container"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 1.5 }}
        style={{ opacity: fade }}
      >
        <span className="hero__caption mono">
          <Sparkle size={10} /> No. 004 · Iridescent Flame · 1 of 100
        </span>
        <span className={`hero__hint mono ${touched ? 'is-hidden' : ''}`}>
          <DragIcon /> Drag to turn
        </span>
        <span className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-line" />
        </span>
      </motion.div>
    </section>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DragIcon() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
      <path d="M5 3 1 7l4 4M17 3l4 4-4 4M1 7h20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
