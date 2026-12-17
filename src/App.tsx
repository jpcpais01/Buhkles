import { useCallback, useState } from 'react'
import { BlindBox } from './components/BlindBox'
import { BuckleModal } from './components/BuckleModal'
import { Collection } from './components/Collection'
import { Cursor } from './components/Cursor'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Manifesto } from './components/Manifesto'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { RaritySection } from './components/Rarity'
import { Specimen, type SpecimenId } from './components/Specimen'
import { Waitlist } from './components/Waitlist'
import type { Buckle } from './data/buckles'
import { scrollToId, useSmoothScroll } from './lib/scroll'

export default function App() {
  useSmoothScroll()
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState<Buckle | null>(null)
  const [specimen, setSpecimen] = useState<SpecimenId>('flame')

  const onReady = useCallback(() => setReady(true), [])
  const close = useCallback(() => setActive(null), [])

  const view3D = useCallback((b: Buckle) => {
    setActive(null)
    setSpecimen(b.slug === 'sleepy-chameleon' ? 'chameleon' : 'flame')
    setTimeout(() => scrollToId('specimen'), 420)
  }, [])

  return (
    <>
      <Preloader onDone={onReady} />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee onOpen={setActive} />
        <Manifesto />
        <HowItWorks />
        <RaritySection onOpen={setActive} />
        <Collection onOpen={setActive} />
        <Specimen which={specimen} setWhich={setSpecimen} />
        <BlindBox onOpen={setActive} />
        <Waitlist />
        <Faq />
      </main>
      <Footer />
      <BuckleModal buckle={active} onClose={close} onChange={setActive} onView3D={view3D} />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
