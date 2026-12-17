import { useProgress } from '@react-three/drei'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { lockScroll } from '../lib/scroll'
import { Mark } from './Logo'
import { EASE } from './Motion'

const MIN_MS = 1400
const MAX_MS = 9000

export function Preloader({ onDone }: { onDone: () => void }) {
  const { progress, active } = useProgress()
  const [shown, setShown] = useState(0)
  const [done, setDone] = useState(false)
  const start = useRef(performance.now())
  const target = useRef(0)
  const finished = useRef(false)
  target.current = progress

  useEffect(() => {
    lockScroll(true)
    window.scrollTo(0, 0)
  }, [])

  // ease the visible counter towards real progress (and to 100 on timeout)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (finished.current) return
      const elapsed = performance.now() - start.current
      const goal = elapsed > MAX_MS ? 100 : target.current
      // never sit at 0: creep a bit while the first bytes arrive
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
    const elapsed = performance.now() - start.current
    if (shown >= 100 && !active && !done) {
      const wait = Math.max(0, MIN_MS - elapsed) + 250
      const id = setTimeout(() => {
        finished.current = true
        setDone(true)
        lockScroll(false)
        onDone()
      }, wait)
      return () => clearTimeout(id)
    }
  }, [shown, active, done, onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
          aria-label="Loading"
        >
          <motion.div
            className="preloader__inner"
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <motion.div
              className="preloader__mark"
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              <Mark size={56} />
            </motion.div>
            <div className="preloader__word">
              {'BUHKLE'.split('').map((c, i) => (
                <span className="t-mask" key={i}>
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    {c}
                  </motion.span>
                </span>
              ))}
            </div>
            <div className="preloader__bar">
              <span style={{ transform: `scaleX(${shown / 100})` }} />
            </div>
            <div className="preloader__meta">
              <span>Unboxing Series 01</span>
              <span className="mono">{String(Math.round(shown)).padStart(3, '0')}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
