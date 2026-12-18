import { AnimatePresence, motion } from 'motion/react'
import { useState, type PointerEvent } from 'react'
import { BUCKLES, RARITIES, RARITY, hasPhoto, imageOf, padNo, squarePhotoOf, type Buckle, type RarityId } from '../data/buckles'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

type Filter = 'all' | RarityId

/** Cards shown before "Show all". Divisible by 4, 3 and 2 so every grid row is full. */
const PREVIEW = 12

export function RarityPill({ id, className = '' }: { id: RarityId; className?: string }) {
  const r = RARITY[id]
  return (
    <span className={`pill pill--${id} ${className}`} style={{ ['--c' as string]: r.color }}>
      <i />
      {r.name}
    </span>
  )
}

/** Pointer-tracked foil: sets --mx / --my so the holographic sheen follows you. */
function foil(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
  el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
}
function unfoil(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

function Card({ b, onOpen, index }: { b: Buckle; onOpen: (b: Buckle) => void; index: number }) {
  return (
    <motion.li
      layout
      className={`card card--${b.rarity}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 4) * 0.07 }}
      style={{ ['--tint' as string]: b.tint, ['--c' as string]: RARITY[b.rarity].color }}
    >
      <button
        className="card__btn"
        onClick={() => onOpen(b)}
        onPointerMove={foil}
        onPointerLeave={unfoil}
        data-cursor="View"
        aria-label={`View ${b.name}, ${RARITY[b.rarity].name}`}
      >
        <span className="card__media">
          <img src={imageOf(b)} alt="" loading="lazy" decoding="async" width={600} height={600} />
          {hasPhoto(b) && (
            <img className="card__photo" src={squarePhotoOf(b)} alt="" loading="lazy" decoding="async" width={600} height={600} />
          )}
          <span className="card__foil" aria-hidden="true" />
          <span className="card__no mono">{padNo(b.no)}</span>
          {b.edition && <span className="card__ed mono">1 / {b.edition}</span>}
        </span>
        <span className="card__meta">
          <span className="card__name">{b.name}</span>
          <RarityPill id={b.rarity} />
        </span>
      </button>
    </motion.li>
  )
}

function Locked({ n, index }: { n: number; index: number }) {
  return (
    <motion.li
      layout
      className="card card--locked"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 4) * 0.07 }}
    >
      <span className="card__media">
        <span className="locked" aria-hidden="true" />
        <span className="card__no mono">{padNo(n)}</span>
      </span>
      <span className="card__meta">
        <span className="card__name">Unrevealed</span>
        <span className="pill pill--ghost">Soon</span>
      </span>
    </motion.li>
  )
}

export function Collection({ onOpen }: { onOpen: (b: Buckle) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [expanded, setExpanded] = useState(false)
  const all = filter === 'all' ? BUCKLES : BUCKLES.filter((b) => b.rarity === filter)
  const clipped = filter === 'all' && !expanded
  const list = clipped ? all.slice(0, PREVIEW) : all
  const next = BUCKLES.length + 1
  const chips: { id: Filter; label: string; meta: string }[] = [
    { id: 'all', label: 'All', meta: String(BUCKLES.length) },
    ...RARITIES.map((r) => ({ id: r.id, label: r.name, meta: `${r.odds}%` })),
  ]

  return (
    <section className="collection" id="collection">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow>Series 01</Eyebrow>
            <Title className="h2" text={'The *collection.*'} />
          </div>
          <Reveal className="section-head__aside">
            <p>
              Hundreds of designs, five rarities, one sealed box. Forty are revealed so far. The percentages are
              the odds of pulling each tier.
            </p>
          </Reveal>
        </div>

        <Reveal className="filters" y={14}>
          <div role="tablist" aria-label="Filter by rarity">
            {chips.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                className={`chip ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
                style={c.id !== 'all' ? { ['--c' as string]: RARITY[c.id].color } : undefined}
              >
                {filter === c.id && (
                  <motion.span layoutId="chip-bg" className="chip__bg" transition={{ duration: 0.55, ease: EASE }} />
                )}
                <span className="chip__label">
                  {c.id !== 'all' && <i className={`chip__dot chip__dot--${c.id}`} />}
                  {c.label}
                  <span className="chip__meta mono">{c.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul className="grid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((b, i) => (
              <Card key={b.slug} b={b} onOpen={onOpen} index={i} />
            ))}
            {filter === 'all' &&
              expanded &&
              [0, 1, 2, 3].map((k) => <Locked key={`locked-${k}`} n={next + k} index={list.length + k} />)}
          </AnimatePresence>
        </motion.ul>

        {clipped && (
          <Reveal className="collection__more" y={14}>
            <button className="btn btn--glass" onClick={() => setExpanded(true)}>
              Show all {BUCKLES.length}
              <span className="mono collection__more-n">+{BUCKLES.length - PREVIEW}</span>
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
