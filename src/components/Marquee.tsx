import { BUCKLES, RARITY, imageOf, padNo, type Buckle } from '../data/buckles'

const rowA = BUCKLES.filter((_, i) => i % 2 === 0)
const rowB = BUCKLES.filter((_, i) => i % 2 === 1).reverse()

function Row({ items, reverse, onOpen }: { items: Buckle[]; reverse?: boolean; onOpen: (b: Buckle) => void }) {
  const loop = [...items, ...items]
  return (
    <div className={`marquee__row ${reverse ? 'is-reverse' : ''}`}>
      <div className="marquee__track">
        {loop.map((b, i) => (
          <button
            key={i}
            className="marquee__item"
            onClick={() => onOpen(b)}
            data-cursor="View"
            aria-hidden={i >= items.length}
            tabIndex={i >= items.length ? -1 : 0}
            aria-label={`${b.name}, ${RARITY[b.rarity].name}`}
          >
            <img src={imageOf(b)} alt="" loading="lazy" decoding="async" width={300} height={300} />
            <span className="marquee__tag">
              <span className="mono">{padNo(b.no)}</span>
              {b.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Marquee({ onOpen }: { onOpen: (b: Buckle) => void }) {
  return (
    <section className="marquee" aria-label="Series 01 at a glance">
      <Row items={rowA} onOpen={onOpen} />
      <Row items={rowB} reverse onOpen={onOpen} />
    </section>
  )
}
