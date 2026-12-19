import { useCallback, useState } from 'react'
import { BuckleModal } from './components/BuckleModal'
import { Collab } from './components/Collab'
import { Collection } from './components/Collection'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { GlassScrollbar } from './components/GlassScrollbar'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Lookbook } from './components/Lookbook'
import { LiquidGlassDefs } from './components/LiquidGlass'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Specimen, type SpecimenId } from './components/Specimen'
import { Waitlist } from './components/Waitlist'
import type { Buckle } from './data/buckles'
import { scrollToId, useSmoothScroll } from './lib/scroll'

/** The Yeat × BUHKEL concept is private: it only appears at /?collab=yeat. */
const SHOW_COLLAB = new URLSearchParams(window.location.search).get('collab') === 'yeat'

export default function App() {
  useSmoothScroll()
  const [loaded, setLoaded] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const ready = loaded && introDone
  const [active, setActive] = useState<Buckle | null>(null)
  /** Which image the detail view opens on: the close-up, or the lookbook photo. */
  const [view, setView] = useState<'shot' | 'photo'>('shot')
  const [specimen, setSpecimen] = useState<SpecimenId>('flame')

  const onLoaded = useCallback(() => setLoaded(true), [])
  const onIntroDone = useCallback(() => setIntroDone(true), [])
  const close = useCallback(() => setActive(null), [])

  const view3D = useCallback((b: Buckle) => {
    setActive(null)
    setSpecimen(b.slug === 'sleepy-chameleon' ? 'chameleon' : 'flame')
    setTimeout(() => scrollToId('specimen'), 420)
  }, [])

  return (
    <>
      <LiquidGlassDefs />
      <Intro onDone={onIntroDone} />
      <Preloader onDone={onLoaded} />
      <Cursor />
      <Nav ready={ready} />
      <main>
        {SHOW_COLLAB && <Collab ready={ready} />}
        <Hero ready={ready} />
        <Lookbook
          onOpen={(b) => {
            setView('photo')
            setActive(b)
          }}
        />
        <Collection
          onOpen={(b) => {
            setView('shot')
            setActive(b)
          }}
        />
        <Specimen which={specimen} setWhich={setSpecimen} />
        <Waitlist />
      </main>
      <Footer />
      <BuckleModal buckle={active} view={view} onClose={close} onChange={setActive} onView3D={view3D} />
      <GlassScrollbar />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
