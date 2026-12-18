import { useProgress } from '@react-three/drei'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { lockScroll } from '../lib/scroll'
import { Mark } from './Logo'
import { EASE } from './Motion'

const MIN_MS = 1900
const MAX_MS = 9000

export function Preloader({ onDone }: { onDone: () => void }) {
  const { progress, active } = useProgress()
  const [shown, setShown] = useState(0)
  const [done, setDone] = useState(false)
  const start = useRef(0)
  const target = useRef(0)
  const finished = useRef(false)

  useEffect(() => {
    target.current = progress
  }, [progress])

  useEffect(() => {
    start.current = performance.now()
    lockScroll(true, 'preloader')
    window.scrollTo(0, 0)
  }, [])

  // ease the visible number towards real progress (and to 100 on timeout)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (finished.current) return
      const elapsed = performance.now() - start.current
      const goal = elapsed > MAX_MS ? 100 : target.current
      const creep = Math.min(elapsed / MIN_MS, 1) * 18
      setShown((s) => {
        const next = s + (Math.max(goal, creep) - s) * 0.08
        return Math.abs(next - goal) < 0.4 && goal === 100 ? 100 : next
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (shown >= 100 && !active && !done) {
      const elapsed = performance.now() - start.current
      const id = setTimeout(
        () => {
          finished.current = true
          setDone(true)
          lockScroll(false, 'preloader')
          onDone()
        },
        Math.max(0, MIN_MS - elapsed) + 200,
      )
      return () => clearTimeout(id)
    }
  }, [shown, active, done, onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
          aria-live="polite"
          aria-label="Loading"
        >
          <motion.div
            className="preloader__inner"
            exit={{ scale: 1.12, opacity: 0, filter: 'blur(12px)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="preloader__glow" aria-hidden="true" />
            <motion.div
              className="preloader__mark"
              initial={{ clipPath: 'inset(-20% 100% -20% -20%)', opacity: 0 }}
              animate={{ clipPath: 'inset(-20% -20% -20% -20%)', opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            >
              <Mark width="100%" sheen />
              <span className="preloader__flash" aria-hidden="true" />
            </motion.div>
            <div className="preloader__meta">
              <span className="preloader__word">BUHKEL</span>
              <span className="mono">{String(Math.round(shown)).padStart(3, '0')}</span>
            </div>
            <div className="preloader__bar">
              <span style={{ transform: `scaleX(${shown / 100})` }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
