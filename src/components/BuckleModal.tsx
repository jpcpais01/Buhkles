import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { BUCKLES, RARITY, hasPhoto, imageOf, oneIn, padNo, pullRate, squarePhotoOf, type Buckle } from '../data/buckles'
import { lockScroll } from '../lib/scroll'
import { RarityPill } from './Collection'
import { Arrow } from './Hero'
import { EASE } from './Motion'

type View = 'shot' | 'photo'

interface Props {
  buckle: Buckle | null
  /** Image to open on when the buckle has lookbook photography. */
  view: View
  onClose: () => void
  onChange: (b: Buckle) => void
  onView3D: (b: Buckle) => void
}

export function BuckleModal({ buckle, view, onClose, onChange, onView3D }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<Element | null>(null)
  const open = !!buckle
  // a manual pick only applies to the buckle it was made on
  const [pick, setPick] = useState<{ slug: string; view: View } | null>(null)
  const photo = !!buckle && hasPhoto(buckle)
  const mode: View = !photo ? 'shot' : pick && pick.slug === buckle?.slug ? pick.view : view

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    lockScroll(true)
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    return () => {
      clearTimeout(t)
      lockScroll(false)
      ;(lastFocus.current as HTMLElement | null)?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!buckle) return
    const i = BUCKLES.indexOf(buckle)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange(BUCKLES[(i + 1) % BUCKLES.length])
      if (e.key === 'ArrowLeft') onChange(BUCKLES[(i - 1 + BUCKLES.length) % BUCKLES.length])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [buckle, onClose, onChange])

  const i = buckle ? BUCKLES.indexOf(buckle) : 0
  const prev = BUCKLES[(i - 1 + BUCKLES.length) % BUCKLES.length]
  const next = BUCKLES[(i + 1) % BUCKLES.length]

  return (
    <AnimatePresence>
      {buckle && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
          transition={{ duration: 0.4 }}
        >
          <div className="modal__scrim" onClick={onClose} />
          <motion.div
            className="modal__panel"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ ['--tint' as string]: buckle.tint, ['--c' as string]: RARITY[buckle.rarity].color }}
          >
            <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1 1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={buckle.slug}
                className="modal__content"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className={`modal__media modal__media--${buckle.rarity}`}>
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={mode}
                      src={mode === 'photo' ? squarePhotoOf(buckle) : imageOf(buckle)}
                      alt={
                        mode === 'photo'
                          ? `${buckle.name} buckle, product photograph`
                          : `${buckle.name} buckle clipped onto a sneaker`
                      }
                      width={620}
                      height={620}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </AnimatePresence>
                  {photo && (
                    <div className="modal__views" role="tablist" aria-label="Image">
                      {(
                        [
                          ['shot', 'Close-up'],
                          ['photo', 'Lookbook'],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          role="tab"
                          aria-selected={mode === id}
                          className={`chip ${mode === id ? 'is-active' : ''}`}
                          onClick={() => setPick({ slug: buckle.slug, view: id })}
                        >
                          {mode === id && (
                            <motion.span layoutId="view-bg" className="chip__bg" transition={{ duration: 0.5, ease: EASE }} />
                          )}
                          <span className="chip__label">{label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="modal__info">
                  <div className="modal__top">
                    <span className="mono muted">{padNo(buckle.no)} · Series 01</span>
                    <RarityPill id={buckle.rarity} />
                  </div>
                  <h2 id="modal-title" className="modal__title chrome-text">
                    {buckle.name}
                  </h2>
                  <p className="modal__tagline">{buckle.tagline}</p>
                  <dl className="spec modal__spec">
                    <div>
                      <dt>Finish</dt>
                      <dd>{buckle.material}</dd>
                    </div>
                    <div>
                      <dt>Edition</dt>
                      <dd>{buckle.edition ? `Numbered, 1 of ${buckle.edition}` : 'Open series'}</dd>
                    </div>
                    <div>
                      <dt>Pull rate</dt>
                      <dd>
                        {pullRate(buckle).toFixed(pullRate(buckle) < 1 ? 1 : 0)}%{' '}
                        <span className="muted">· about 1 in {oneIn(buckle)} boxes</span>
                      </dd>
                    </div>
                  </dl>
                  {buckle.model && (
                    <button className="btn btn--chrome" onClick={() => onView3D(buckle)}>
                      View in 3D <Arrow />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="modal__nav">
              <button onClick={() => onChange(prev)} aria-label={`Previous: ${prev.name}`}>
                <Arrow />
                <span>{prev.name}</span>
              </button>
              <span className="mono muted">
                {padNo(i + 1)} / {padNo(BUCKLES.length)}
              </span>
              <button onClick={() => onChange(next)} aria-label={`Next: ${next.name}`}>
                <span>{next.name}</span>
                <Arrow />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
