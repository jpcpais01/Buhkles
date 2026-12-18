import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

/**
 * A small label that follows the pointer over interactive things
 * (data-cursor="..."). The native cursor stays, this only adds context.
 */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setEnabled(mq.matches)
    if (!mq.matches) return
    let lx = -1
    let ly = -1
    const pick = (target: Element | null) => {
      const el = target?.closest?.('[data-cursor]')
      setLabel(el ? el.getAttribute('data-cursor') : null)
    }
    const move = (e: PointerEvent) => {
      lx = e.clientX
      ly = e.clientY
      x.set(lx)
      y.set(ly)
      pick(e.target as Element | null)
    }
    const scroll = () => {
      if (lx >= 0) pick(document.elementFromPoint(lx, ly))
    }
    const leave = () => setLabel(null)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', leave, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', leave)
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden="true">
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            className="cursor__label"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
