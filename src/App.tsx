import { useCallback, useState } from 'react'
import { BuckleModal } from './components/BuckleModal'
import { Collection } from './components/Collection'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { GlassScrollbar } from './components/GlassScrollbar'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { LiquidGlassDefs } from './components/LiquidGlass'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Specimen, type SpecimenId } from './components/Specimen'
import { Waitlist } from './components/Waitlist'
import type { Buckle } from './data/buckles'
import { scrollToId, useSmoothScroll } from './lib/scroll'

export default function App() {
  useSmoothScroll()
  const [loaded, setLoaded] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const ready = loaded && introDone
  const [active, setActive] = useState<Buckle | null>(null)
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
        <Hero ready={ready} />
        <Collection onOpen={setActive} />
        <Specimen which={specimen} setWhich={setSpecimen} />
        <Waitlist />
      </main>
      <Footer />
      <BuckleModal buckle={active} onClose={close} onChange={setActive} onView3D={view3D} />
      <GlassScrollbar />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
