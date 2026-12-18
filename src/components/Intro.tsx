import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { lockScroll } from '../lib/scroll'
import { Mark } from './Logo'
import { EASE } from './Motion'

const POSTER = '/video/intro-poster.jpg'
/** How long the film must play before it can be skipped. */
const SKIP_AFTER_MS = 3000

/**
 * Full-screen intro film shown every time the site opens, with sound on.
 *
 * Browsers only allow sound after the visitor has interacted with the page, so we
 * first try to start with sound. If that is refused (the usual case on a first
 * visit), an "Enter" screen over the first frame asks for one tap, and that tap
 * starts the film with sound. Skipping unlocks 3s after the film starts playing.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const enterBtn = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(true)
  const [gate, setGate] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [canSkip, setCanSkip] = useState(false)
  const [muted, setMuted] = useState(false)
  const ended = useRef(false)

  const finish = useCallback(() => {
    if (ended.current) return
    ended.current = true
    video.current?.pause()
    setOpen(false)
    lockScroll(false, 'intro')
    onDone()
  }, [onDone])

  const skip = useCallback(() => {
    if (canSkip) finish()
  }, [canSkip, finish])

  // try to start with sound; if the browser says no, ask for a tap
  useEffect(() => {
    lockScroll(true, 'intro')
    window.scrollTo(0, 0)
    const v = video.current
    if (v) {
      v.muted = false
      v.play().catch(() => setGate(true))
    }
    return () => lockScroll(false, 'intro')
  }, [])

  useEffect(() => {
    if (gate) enterBtn.current?.focus()
  }, [gate])

  // skipping unlocks a few seconds into actual playback
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setCanSkip(true), SKIP_AFTER_MS)
    return () => clearTimeout(id)
  }, [playing])

  // progress hairline, driven straight from the video clock
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const v = video.current
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (!canSkip || !open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        finish()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [canSkip, open, finish])

  const enter = (e: MouseEvent) => {
    e.stopPropagation()
    const v = video.current
    if (!v) return
    setGate(false)
    v.muted = false
    setMuted(false)
    v.play().catch(() => {
      // sound still refused (rare): play silently rather than not at all
      v.muted = true
      setMuted(true)
      v.play().catch(finish)
    })
  }

  const toggleSound = (e: MouseEvent) => {
    e.stopPropagation()
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (v.paused) v.play().catch(() => {})
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`intro ${canSkip ? 'can-skip' : ''} ${playing ? 'is-playing' : ''}`}
          role="dialog"
          aria-label="BUHKEL intro film"
          onClick={gate ? enter : skip}
          data-cursor={canSkip ? 'Skip' : gate ? 'Enter' : undefined}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
        >
          <motion.video
            ref={video}
            className="intro__video"
            poster={POSTER}
            playsInline
            preload="auto"
            onPlaying={() => setPlaying(true)}
            onEnded={finish}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {/* 1080p for larger screens, 720p for phones */}
            <source src="/video/intro-1080.mp4" type="video/mp4" media="(min-width: 900px)" />
            <source src="/video/intro.mp4" type="video/mp4" />
            {/* the last source erroring means nothing playable: go straight to the site */}
            <source src="/video/intro.webm" type="video/webm" onError={finish} />
          </motion.video>

          <AnimatePresence>
            {gate && (
              <motion.div
                className="intro__gate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE } }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <motion.div
                  className="intro__gate-inner"
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
                >
                  <Mark width="100%" sheen className="intro__gate-mark" />
                  <button ref={enterBtn} className="btn btn--chrome intro__enter" onClick={enter}>
                    <SoundIcon on />
                    Enter
                  </button>
                  <span className="intro__gate-note mono">Sound on</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {!gate && (
            <motion.div
              className="intro__ui"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
            >
              <button className="intro__btn" onClick={toggleSound} aria-pressed={!muted}>
                <SoundIcon on={!muted} />
                <span>{muted ? 'Sound off' : 'Sound on'}</span>
              </button>

              <button
                className="intro__btn intro__skip"
                onClick={(e) => {
                  e.stopPropagation()
                  skip()
                }}
                disabled={!canSkip}
                aria-label={canSkip ? 'Skip intro' : 'Skip available in a moment'}
              >
                <span className="intro__ring" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8.5" />
                  </svg>
                </span>
                <span>Skip intro</span>
              </button>
            </motion.div>
          )}

          <span className="intro__bar" aria-hidden="true">
            <span ref={bar} />
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" />
      {on ? (
        <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      ) : (
        <path d="m10.5 6 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      )}
    </svg>
  )
}
