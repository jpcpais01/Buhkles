import { useEffect, useRef, type PointerEvent as RPointerEvent } from 'react'

export interface TurnState {
  offset: number
  velocity: number
  dragging: boolean
  lastX: number
  lastT: number
  /** Bumped every time the user interacts, so hints can fade. */
  touched: boolean
}

/**
 * Horizontal drag-to-turn. Only horizontal movement is captured, so a
 * vertical swipe on a phone still scrolls the page (touch-action: pan-y).
 */
export function useDragTurn(sensitivity = 0.009) {
  const state = useRef<TurnState>({
    offset: 0,
    velocity: 0,
    dragging: false,
    lastX: 0,
    lastT: 0,
    touched: false,
  })

  useEffect(() => {
    const up = () => {
      state.current.dragging = false
    }
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  const bind = {
    onPointerDown(e: RPointerEvent<HTMLElement>) {
      const s = state.current
      s.dragging = true
      s.touched = true
      s.lastX = e.clientX
      s.lastT = performance.now()
      s.velocity = 0
    },
    onPointerMove(e: RPointerEvent<HTMLElement>) {
      const s = state.current
      if (!s.dragging) return
      const now = performance.now()
      const dx = e.clientX - s.lastX
      const dt = Math.max(1, now - s.lastT)
      s.offset += dx * sensitivity
      s.velocity = ((dx * sensitivity) / dt) * 16
      s.lastX = e.clientX
      s.lastT = now
    },
  }

  return { state, bind }
}
