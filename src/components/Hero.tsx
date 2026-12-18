import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Suspense, useEffect, useRef, useState, type RefObject } from 'react'
import { BUCKLES } from '../data/buckles'
import { scrollToId } from '../lib/scroll'
import { BuckleModel, MODELS } from '../three/BuckleModel'
import { Stage, useLayout } from '../three/Stage'
import { Studio } from '../three/Studio'
import { Turntable } from '../three/Turntable'
import { useDragTurn, type TurnState } from '../three/turn'
import { EASE, Title } from './Motion'

const flame = BUCKLES.find((b) => b.slug === 'iridescent-flame')!

function HeroScene({ turn, scroll }: { turn: RefObject<TurnState>; scroll: MotionValue<number> }) {
  const { viewport, wide } = useLayout()
  const width = wide ? Math.min(viewport.width * 0.46, viewport.height * 0.8, 3.3) : Math.min(viewport.width * 0.9, 2.8)
  const pos: [number, number, number] = wide
    ? [viewport.width * 0.19, -0.04, 0]
    : [0, viewport.height * 0.19, 0]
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

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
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

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__glow" aria-hidden="true" />
      <motion.div
        className="hero__canvas"
        data-cursor="Drag"
        {...bind}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, ease: EASE, delay: 0.1 }}
      >
        <Stage className="stage">
          <HeroScene turn={state} scroll={scrollYProgress} />
        </Stage>
      </motion.div>

      <motion.div className="hero__inner container" style={{ y: textY, opacity: fade }}>
        <motion.p
          className="hero__eyebrow"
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
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
        >
          <p>
            Collectible buckles for your laces. Hundreds of designs, five rarities, one sealed box. You never
            know which one you are going to get.
          </p>
          <div className="hero__ctas">
            <a
              href="#collection"
              className="btn btn--light"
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
              className="btn btn--ghost-light"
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

      <motion.figure
        className="hero__label"
        initial={{ opacity: 0, x: 20 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: EASE, delay: 1.3 }}
        style={{ opacity: fade }}
      >
        <span className="hero__label-line" />
        <figcaption>
          <span className="mono">No. 004 · Legendary</span>
          <strong>{flame.name}</strong>
          <span className="mono muted">Numbered edition of {flame.edition}</span>
        </figcaption>
      </motion.figure>

      <motion.div
        className="hero__foot container"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.5 }}
        style={{ opacity: fade }}
      >
        <span className={`hero__hint ${touched ? 'is-hidden' : ''}`}>
          <DragIcon /> Drag to turn
        </span>
        <span className="hero__scroll">
          <span className="hero__scroll-line" />
          Scroll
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
