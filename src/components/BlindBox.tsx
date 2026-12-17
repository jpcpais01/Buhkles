import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import {
  BUCKLES,
  RARITIES,
  RARITY,
  imageOf,
  padNo,
  pull,
  serialFor,
  type Buckle,
  type RarityId,
} from '../data/buckles'
import { reducedMotion } from '../lib/scroll'
import { RarityPill } from './Collection'
import { Mark } from './Logo'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

type Phase = 'idle' | 'charging' | 'burst' | 'revealed'

interface Pull {
  id: number
  buckle: Buckle
  serial: string
  duplicate: boolean
}

const STORE = 'buhkle-shelf-v1'

const LINES: Record<RarityId, string> = {
  common: 'A solid start. Everybody needs one of these.',
  uncommon: 'Nice pull. That one goes fast in trades.',
  rare: 'Ooh. A Rare. Look at that finish.',
  epic: 'Epic. Genuinely. Go show someone.',
  legendary: 'Legendary. Screenshot this immediately.',
}

function loadShelf(): { shelf: Record<string, number>; opened: number } {
  try {
    const raw = localStorage.getItem(STORE)
    if (raw) return JSON.parse(raw)
  } catch {
    /* private mode, ignore */
  }
  return { shelf: {}, opened: 0 }
}

const tierIndex = (id: RarityId) => RARITIES.findIndex((r) => r.id === id)

export function BlindBox({ onOpen }: { onOpen: (b: Buckle) => void }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [glow, setGlow] = useState(0)
  const [current, setCurrent] = useState<Pull | null>(null)
  const [{ shelf, opened }, setData] = useState(loadShelf)
  const timers = useRef<number[]>([])
  const count = useRef(0)

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ shelf, opened }))
    } catch {
      /* ignore */
    }
  }, [shelf, opened])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = useCallback(() => {
    if (phase === 'charging' || phase === 'burst') return
    timers.current.forEach(clearTimeout)
    timers.current = []
    const b = pull()
    const idx = tierIndex(b.rarity)
    const fast = reducedMotion()
    const step = fast ? 120 : 420
    const charge = fast ? 300 : 1000 + idx * step
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))

    setCurrent(null)
    setPhase('charging')
    setGlow(0)
    // the glow climbs through the tiers and stops at the one you pulled
    for (let i = 1; i <= idx; i++) at(400 + i * step, () => setGlow(i))
    at(charge + 200, () => setPhase('burst'))
    at(charge + 200 + (fast ? 150 : 520), () => {
      const duplicate = (shelf[b.slug] ?? 0) > 0
      count.current += 1
      setCurrent({ id: count.current, buckle: b, serial: serialFor(b), duplicate })
      setData((d) => ({ shelf: { ...d.shelf, [b.slug]: (d.shelf[b.slug] ?? 0) + 1 }, opened: d.opened + 1 }))
      setPhase('revealed')
    })
  }, [phase, shelf])

  const reset = () => {
    setData({ shelf: {}, opened: 0 })
    setCurrent(null)
    setPhase('idle')
    setGlow(0)
  }

  const glowColor = RARITIES[glow].color
  const busy = phase === 'charging' || phase === 'burst'
  const collected = Object.keys(shelf).length
  const resultTier = current?.buckle.rarity

  return (
    <section className="unbox dark" id="unbox">
      <div className="container">
        <div className="section-head section-head--center">
          <Eyebrow>
            <span className="mono">06</span> Try your luck
          </Eyebrow>
          <Title className="h2" text={'Open a box.\nSee what you *get.*'} />
          <Reveal>
            <p className="lead">
              A digital taste of the real thing, running on the same odds as the sealed boxes. Fill your shelf
              and see how long the full set takes.
            </p>
          </Reveal>
        </div>

        <div
          className={`unbox__stage is-${phase} ${resultTier ? `tier-${resultTier}` : ''}`}
          style={{ ['--glow' as string]: phase === 'revealed' && current ? RARITY[current.buckle.rarity].color : glowColor }}
        >
          <div className="unbox__halo" aria-hidden="true" />
          <div className="unbox__rays" aria-hidden="true" />
          <AnimatePresence mode="wait">
            {phase !== 'revealed' || !current ? (
              <motion.div
                key="box"
                className="unbox__boxwrap"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.25, filter: 'blur(10px)', transition: { duration: 0.35 } }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <button
                  className="box3d"
                  onClick={open}
                  disabled={busy}
                  aria-label="Open a blind box"
                  data-cursor="Open"
                >
                  <BoxCube />
                </button>
              </motion.div>
            ) : (
              <RevealCard key={current.id} pull={current} onOpen={onOpen} />
            )}
          </AnimatePresence>
          {phase === 'revealed' && current && tierIndex(current.buckle.rarity) >= 3 && (
            <Particles key={`p-${current.id}`} color={RARITY[current.buckle.rarity].color} />
          )}
        </div>

        <div className="unbox__caption" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={phase === 'revealed' && current ? `r-${current.id}` : phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              {phase === 'idle' && 'One sealed box. Tap it, or hit the button.'}
              {phase === 'charging' && 'Breaking the seal…'}
              {phase === 'burst' && ' '}
              {phase === 'revealed' &&
                current &&
                (current.duplicate ? 'A double. Straight onto the trade pile.' : LINES[current.buckle.rarity])}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="unbox__actions">
          <button className="btn btn--light btn--lg" onClick={open} disabled={busy}>
            {phase === 'revealed' ? 'Open another box' : busy ? 'Opening…' : 'Tear it open'}
          </button>
        </div>

        <Shelf shelf={shelf} opened={opened} collected={collected} last={current?.buckle.slug} onOpen={onOpen} onReset={reset} />
      </div>
    </section>
  )
}

function BoxCube() {
  return (
    <span className="box3d__cube">
      <span className="face face--front">
        <span className="face__foil" />
        <span className="face__top">
          <Mark size={18} />
          <span>BUHKLE</span>
        </span>
        <span className="face__q serif">?</span>
        <span className="face__bottom mono">
          <span>Series 01</span>
          <span>1 blind buckle</span>
        </span>
      </span>
      <span className="face face--back">
        <span className="face__odds mono">
          {RARITIES.map((r) => (
            <span key={r.id}>
              <i style={{ background: r.color }} />
              {r.name}
              <b>{r.odds}%</b>
            </span>
          ))}
        </span>
      </span>
      <span className="face face--right">
        <span className="face__vert mono">BUHKLE · SERIES 01</span>
      </span>
      <span className="face face--left">
        <span className="face__vert mono">COLLECT · CLIP · TRADE</span>
      </span>
      <span className="face face--top">
        <span className="face__seal mono">SEALED</span>
      </span>
      <span className="face face--bottom" />
    </span>
  )
}

function RevealCard({ pull, onOpen }: { pull: Pull; onOpen: (b: Buckle) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const b = pull.buckle
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <motion.div
      className="reveal-wrap"
      initial={{ opacity: 0, scale: 0.5, y: 40, rotateY: -160 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -20, transition: { duration: 0.3 } }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <div
        ref={ref}
        className={`reveal reveal--${b.rarity}`}
        style={{ ['--c' as string]: RARITY[b.rarity].color, ['--tint' as string]: b.tint }}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <button className="reveal__inner" onClick={() => onOpen(b)} data-cursor="View" aria-label={`View ${b.name}`}>
          <span className="reveal__media">
            <img src={imageOf(b)} alt={`${b.name} buckle`} width={600} height={600} />
          </span>
          <span className="reveal__body">
            <span className="reveal__row">
              <RarityPill id={b.rarity} />
              <span className="mono muted">No. {padNo(b.no)}</span>
            </span>
            <span className="reveal__name serif">{b.name}</span>
            <span className="reveal__row mono muted">
              <span>Serial {pull.serial}</span>
              <span>Series 01</span>
            </span>
          </span>
          <span className="reveal__shine" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}

function Particles({ color }: { color: string }) {
  const bits = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        a: (i / 34) * 360 + Math.random() * 10,
        d: 160 + Math.random() * 220,
        s: 4 + Math.random() * 7,
        delay: Math.random() * 0.15,
        star: i % 3 === 0,
      })),
    [],
  )
  return (
    <div className="particles" aria-hidden="true" style={{ ['--c' as string]: color }}>
      {bits.map((p, i) => (
        <span
          key={i}
          className={p.star ? 'is-star' : ''}
          style={{
            ['--a' as string]: `${p.a}deg`,
            ['--d' as string]: `${p.d}px`,
            ['--s' as string]: `${p.s}px`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function Shelf({
  shelf,
  opened,
  collected,
  last,
  onOpen,
  onReset,
}: {
  shelf: Record<string, number>
  opened: number
  collected: number
  last?: string
  onOpen: (b: Buckle) => void
  onReset: () => void
}) {
  return (
    <div className="shelf">
      <div className="shelf__head">
        <div>
          <h3>Your shelf</h3>
          <p className="mono muted">
            {collected} of {BUCKLES.length} collected · {opened} {opened === 1 ? 'box' : 'boxes'} opened
          </p>
        </div>
        <div className="shelf__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${collected / BUCKLES.length})` }} />
        </div>
        {opened > 0 && (
          <button className="link-btn" onClick={onReset}>
            Reset
          </button>
        )}
      </div>
      <ul className="shelf__grid">
        {BUCKLES.map((b) => {
          const n = shelf[b.slug] ?? 0
          return (
            <li key={b.slug} className={`slot ${n ? 'is-filled' : ''} ${last === b.slug ? 'is-new' : ''}`}>
              {n ? (
                <button onClick={() => onOpen(b)} aria-label={`${b.name}, owned ${n}`} data-cursor="View" style={{ ['--c' as string]: RARITY[b.rarity].color }}>
                  <img src={imageOf(b)} alt="" width={80} height={80} loading="lazy" />
                  {n > 1 && <span className="slot__count mono">×{n}</span>}
                </button>
              ) : (
                <span className="slot__empty mono" aria-label={`No. ${padNo(b.no)} not collected`}>
                  {padNo(b.no)}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
