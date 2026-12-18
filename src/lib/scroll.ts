import Lenis from 'lenis'
import { useEffect } from 'react'

let lenis: Lenis | null = null
const locks = new Set<string>()

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return
    const l = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    lenis = l
    if (locks.size > 0) l.stop()
    let raf = 0
    const loop = (t: number) => {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      lenis = null
    }
  }, [])
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 })
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}

/** Scroll stays locked while any key holds a lock (intro, preloader, modal, menu). */
export function lockScroll(locked: boolean, key = 'ui') {
  if (locked) locks.add(key)
  else locks.delete(key)
  const on = locks.size > 0
  if (lenis) {
    if (on) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = on ? 'hidden' : ''
}

/** Jump or glide to an exact scroll position (used by the custom scrollbar). */
export function scrollToY(y: number, immediate = true) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: immediate ? 0 : 1.1, force: true })
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
}
