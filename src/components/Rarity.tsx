import { motion } from 'motion/react'
import { BUCKLES, RARITIES, imageOf, type Buckle } from '../data/buckles'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

export function RaritySection({ onOpen }: { onOpen: (b: Buckle) => void }) {
  return (
    <section className="rarity" id="rarity">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Eyebrow>
              <span className="mono">03</span> Rarity
            </Eyebrow>
            <Title className="h2" text={'Five tiers.\nOne *pull.*'} />
          </div>
          <Reveal className="section-head__aside">
            <p>
              Every box is a roll of the dice, and we think you should know the odds. These are the real
              pull rates for Series 01, printed on every box.
            </p>
          </Reveal>
        </div>

        <motion.div
          className="odds"
          role="img"
          aria-label={RARITIES.map((r) => `${r.name} ${r.odds}%`).join(', ')}
          initial={{ clipPath: 'inset(0% 100% 0% 0% round 12px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 12px)' }}
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          {RARITIES.map((r) => (
            <div
              key={r.id}
              className={`odds__seg odds__seg--${r.id}`}
              style={{ ['--c' as string]: r.color, flexGrow: r.odds }}
            >
              <span className="odds__label mono">{r.odds}%</span>
            </div>
          ))}
        </motion.div>

        <ul className="tiers">
          {RARITIES.map((r, i) => {
            const items = BUCKLES.filter((b) => b.rarity === r.id)
            return (
              <Reveal as="li" key={r.id} className={`tier tier--${r.id}`} delay={i * 0.06}>
                <div className="tier__swatch" style={{ ['--c' as string]: r.color }} />
                <div className="tier__name">
                  <span className="mono muted">T{i + 1}</span>
                  <h3>{r.name}</h3>
                </div>
                <p className="tier__blurb">{r.blurb}</p>
                <div className="tier__odds">
                  <strong>{r.odds}%</strong>
                  <span className="mono muted">≈ 1 in {Math.round(100 / r.odds)} boxes</span>
                </div>
                <div className="tier__thumbs">
                  {items.map((b) => (
                    <button
                      key={b.slug}
                      className="tier__thumb"
                      onClick={() => onOpen(b)}
                      aria-label={b.name}
                      data-cursor="View"
                    >
                      <img src={imageOf(b)} alt="" loading="lazy" decoding="async" width={56} height={56} />
                    </button>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
