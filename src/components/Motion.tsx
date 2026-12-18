import { motion, useInView } from 'motion/react'
import { Fragment, useRef, type ElementType, type ReactNode } from 'react'
import { Sparkle } from './Logo'

export const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'p' | 'span'
}) {
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}

/**
 * Splits text into words that rise out of a mask. Wrap words in *asterisks*
 * to set them in the italic serif.
 */
export function Title({
  text,
  as = 'h2',
  className,
  delay = 0,
  play,
  chrome = true,
}: {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Force play state; otherwise plays when scrolled into view. */
  play?: boolean
  /** Set plain words in polished chrome. */
  chrome?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const go = play ?? inView
  const Tag = as
  const lines = text.split('\n')
  let i = 0
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, '').replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <span className="t-line" key={li} aria-hidden="true">
          {line.split(' ').map((w, wi) => {
            const em = w.startsWith('*') && w.includes('*', 1)
            const word = w.replace(/\*/g, '')
            const idx = i++
            return (
              <Fragment key={wi}>
                <span className="t-mask">
                  <motion.span
                    className={em ? 't-word holo-text' : chrome ? 't-word chrome-text' : 't-word'}
                    initial={{ y: '110%' }}
                    animate={go ? { y: '0%' } : { y: '110%' }}
                    transition={{ duration: 1.05, ease: EASE, delay: delay + idx * 0.055 }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < line.split(' ').length - 1 ? ' ' : null}
              </Fragment>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={`eyebrow ${className}`} y={12}>
      <Sparkle size={11} className="eyebrow__star" />
      {children}
    </Reveal>
  )
}
