import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { BUCKLES, RARITIES, RARITY, imageOf, padNo, type Buckle, type RarityId } from '../data/buckles'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

type Filter = 'all' | RarityId

export function RarityPill({ id, className = '' }: { id: RarityId; className?: string }) {
  const r = RARITY[id]
  return (
    <span className={`pill pill--${id} ${className}`} style={{ ['--c' as string]: r.color }}>
      <i />
      {r.name}
    </span>
  )
}

function Card({ b, onOpen, index }: { b: Buckle; onOpen: (b: Buckle) => void; index: number }) {
  return (
    <motion.li
      layout
      className={`card card--${b.rarity}`}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
      transition={{ duration: 0.8, ease: EASE, delay: Math.min(index, 12) * 0.035 }}
      style={{ ['--tint' as string]: b.tint }}
    >
      <button className="card__btn" onClick={() => onOpen(b)} data-cursor="View" aria-label={`View ${b.name}`}>
        <div className="card__media">
          <img src={imageOf(b)} alt={`${b.name} buckle on a sneaker`} loading="lazy" decoding="async" width={600} height={600} />
          <span className="card__no mono">No. {padNo(b.no)}</span>
          {b.edition && <span className="card__ed mono">1 of {b.edition}</span>}
        </div>
        <div className="card__meta">
          <h3>{b.name}</h3>
          <RarityPill id={b.rarity} />
        </div>
      </button>
    </motion.li>
  )
}

function Locked({ n, index }: { n: number; index: number }) {
  return (
    <motion.li
      layout
      className="card card--locked"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8, ease: EASE, delay: Math.min(index, 12) * 0.035 }}
    >
      <div className="card__media">
        <div className="locked">
          <span className="serif">?</span>
        </div>
        <span className="card__no mono">No. {padNo(n)}</span>
      </div>
      <div className="card__meta">
        <h3>Not yet revealed</h3>
        <span className="pill pill--ghost">Soon</span>
      </div>
    </motion.li>
  )
}

export function Collection({ onOpen }: { onOpen: (b: Buckle) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const list = filter === 'all' ? BUCKLES : BUCKLES.filter((b) => b.rarity === filter)
  const chips: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: BUCKLES.length },
    ...RARITIES.map((r) => ({ id: r.id, label: r.name, count: BUCKLES.filter((b) => b.rarity === r.id).length })),
  ]

  return (
    <section className="collection" id="collection">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow>
              <span className="mono">04</span> Series 01
            </Eyebrow>
            <Title className="h2" text={'The *collection.*'} />
          </div>
          <Reveal className="section-head__aside">
            <p>
              Twenty designs revealed so far, hundreds more in the vault. New pieces surface every season,
              and the old ones never come back.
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
                  <motion.span layoutId="chip-bg" className="chip__bg" transition={{ duration: 0.5, ease: EASE }} />
                )}
                <span className="chip__label">
                  {c.id !== 'all' && <i className={`chip__dot chip__dot--${c.id}`} />}
                  {c.label}
                  <span className="chip__count mono">{c.count}</span>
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
              [21, 22, 23, 24].map((n, i) => <Locked key={`locked-${n}`} n={n} index={list.length + i} />)}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
