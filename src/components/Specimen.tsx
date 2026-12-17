import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { AnimatePresence, motion } from 'motion/react'
import { Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import { BUCKLES, RARITY, imageOf, oneIn, padNo, pullRate, type Buckle } from '../data/buckles'
import { BuckleModel, MODELS, type Finish } from '../three/BuckleModel'
import { Stage, useLayout } from '../three/Stage'
import { Studio } from '../three/Studio'
import { Turntable } from '../three/Turntable'
import { useDragTurn, type TurnState } from '../three/turn'
import { RarityPill } from './Collection'
import { DragIcon } from './Hero'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

export type SpecimenId = 'flame' | 'chameleon'

const ENTRIES: Record<SpecimenId, { buckle: Buckle; finish: Finish }> = {
  flame: { buckle: BUCKLES.find((b) => b.slug === 'iridescent-flame')!, finish: 'holo' },
  chameleon: { buckle: BUCKLES.find((b) => b.slug === 'sleepy-chameleon')!, finish: 'gloss' },
}

/** Spins a freshly mounted model in from nothing. */
function Intro({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  const t = useRef(0)
  useFrame((_, d) => {
    t.current = Math.min(1, t.current + d / 1.2)
    const k = 1 - Math.pow(1 - t.current, 4)
    if (g.current) {
      g.current.scale.setScalar(0.55 + 0.45 * k)
      g.current.rotation.y = (1 - k) * -Math.PI * 1.5
    }
  })
  return <group ref={g}>{children}</group>
}

function Scene({ which, turn }: { which: SpecimenId; turn: RefObject<TurnState> }) {
  const { viewport } = useLayout()
  const width = Math.min(viewport.width * 0.82, 3.4)
  const e = ENTRIES[which]
  return (
    <>
      <Studio warm={which === 'chameleon'} />
      <Turntable turn={turn} sway={0.6}>
        <Suspense fallback={null}>
          <Intro key={which}>
            <BuckleModel url={e.buckle.model!} finish={e.finish} width={width} />
          </Intro>
        </Suspense>
      </Turntable>
    </>
  )
}

export function Specimen({ which, setWhich }: { which: SpecimenId; setWhich: (w: SpecimenId) => void }) {
  const { state, bind } = useDragTurn(0.011)
  const [warm, setWarm] = useState(false)
  const b = ENTRIES[which].buckle
  const r = RARITY[b.rarity]

  useEffect(() => {
    // the second model is only fetched once someone gets close to this section
    const el = document.getElementById('specimen')
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          useGLTF.preload(MODELS.chameleon)
          setWarm(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="specimen dark" id="specimen">
      <div className="container specimen__layout">
        <div className="specimen__stage" data-cursor="Drag" {...bind}>
          <div className="specimen__bgno serif" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.span
                key={which}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {padNo(b.no)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="specimen__floor" style={{ ['--tint' as string]: b.tint }} aria-hidden="true" />
          {warm && (
            <Stage className="stage">
              <Scene which={which} turn={state} />
            </Stage>
          )}
          <span className="specimen__hint">
            <DragIcon /> Drag to turn
          </span>
        </div>

        <div className="specimen__info">
          <Eyebrow>
            <span className="mono">05</span> Specimen
          </Eyebrow>
          <Title className="h2" text={'Hold it up\nto the *light.*'} />
          <Reveal>
            <p className="lead">
              Every piece is sculpted, painted and finished like a tiny piece of design furniture. Turn it
              over, look closer. The details are the point.
            </p>
          </Reveal>

          <Reveal className="specimen__switch" delay={0.1}>
            <div role="tablist" aria-label="Choose a specimen">
              {(Object.keys(ENTRIES) as SpecimenId[]).map((id) => {
                const e = ENTRIES[id].buckle
                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={which === id}
                    className={`swatch ${which === id ? 'is-active' : ''}`}
                    onClick={() => setWhich(id)}
                  >
                    <img src={imageOf(e)} alt="" width={44} height={44} />
                    <span>
                      <strong>{e.name}</strong>
                      <span className="mono muted">No. {padNo(e.no)}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <AnimatePresence mode="wait">
              <motion.dl
                key={which}
                className="spec"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div>
                  <dt>Rarity</dt>
                  <dd>
                    <RarityPill id={b.rarity} />
                  </dd>
                </div>
                <div>
                  <dt>Edition</dt>
                  <dd>{b.edition ? `Numbered, 1 of ${b.edition}` : 'Open series'}</dd>
                </div>
                <div>
                  <dt>Finish</dt>
                  <dd>{b.material}</dd>
                </div>
                <div>
                  <dt>Pull rate</dt>
                  <dd>
                    {pullRate(b).toFixed(pullRate(b) < 1 ? 1 : 0)}% <span className="muted">· 1 in {oneIn(b)} boxes</span>
                  </dd>
                </div>
                <p className="spec__note" style={{ ['--c' as string]: r.color }}>
                  “{b.tagline}”
                </p>
              </motion.dl>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
