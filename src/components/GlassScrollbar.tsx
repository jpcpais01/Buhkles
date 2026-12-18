import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { scrollToY } from '../lib/scroll'

const INSET = 10
const MIN_THUMB = 48
const HIDE_AFTER_MS = 1200

/**
 * Replaces the browser scrollbar with a liquid-glass thumb that fades in while the
 * page moves (or when the pointer nears the right edge) and fades out when idle.
 * Drag it, or click the rail to glide there.
 */
export function GlassScrollbar() {
  const root = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)
  const geo = useRef({ track: 0, size: 0, max: 0 })
  const drag = useRef<{ y: number; scroll: number } | null>(null)
  const [visible, setVisible] = useState(false)
  const [near, setNear] = useState(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    let hide = 0
    let raf = 0
    const doc = document.documentElement

    const layout = () => {
      const vh = window.innerHeight
      const full = doc.scrollHeight
      const track = vh - INSET * 2
      const max = Math.max(0, full - vh)
      const size = max > 0 ? Math.max(MIN_THUMB, (track * vh) / full) : 0
      geo.current = { track, size, max }
      if (thumb.current) thumb.current.style.height = `${size}px`
      place()
    }
    const place = () => {
      const { track, size, max } = geo.current
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (thumb.current) thumb.current.style.transform = `translate3d(0, ${p * (track - size)}px, 0)`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(place)
      // stay hidden while something (intro, preloader, modal) holds the page still
      if (doc.style.overflow === 'hidden' || geo.current.max <= 0) return
      setVisible(true)
      clearTimeout(hide)
      hide = window.setTimeout(() => setVisible(false), HIDE_AFTER_MS)
    }
    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setNear(window.innerWidth - e.clientX < 28 && doc.style.overflow !== 'hidden')
    }

    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(document.body)
    window.addEventListener('resize', layout)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      ro.disconnect()
      clearTimeout(hide)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', layout)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const onThumbDown = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, scroll: window.scrollY }
    setDragging(true)
  }
  const onThumbMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const { track, size, max } = geo.current
    const ratio = max / Math.max(1, track - size)
    scrollToY(drag.current.scroll + (e.clientY - drag.current.y) * ratio)
  }
  const onThumbUp = () => {
    drag.current = null
    setDragging(false)
  }
  const onRail = (e: PointerEvent<HTMLDivElement>) => {
    const { track, size, max } = geo.current
    const top = root.current?.getBoundingClientRect().top ?? INSET
    const p = (e.clientY - top - size / 2) / Math.max(1, track - size)
    scrollToY(Math.min(1, Math.max(0, p)) * max, false)
  }

  return (
    <div
      ref={root}
      className={`scrollbar ${visible || dragging ? 'is-visible' : ''} ${near ? 'is-near' : ''} ${dragging ? 'is-dragging' : ''}`}
      onPointerDown={onRail}
      aria-hidden="true"
    >
      <div
        ref={thumb}
        className="scrollbar__thumb"
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={onThumbUp}
        onPointerCancel={onThumbUp}
      />
    </div>
  )
}
