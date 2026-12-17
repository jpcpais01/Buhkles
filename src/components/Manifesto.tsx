import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Eyebrow } from './Motion'

const TEXT =
  'Every pair of sneakers says something. A Buhkle says it *louder.* Small objects, made with an obsessive amount of detail, that clip onto your laces in seconds. Each one is sealed in a blind box, so the only way to know what you got is to *open it.*'

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const em = word.startsWith('*')
  return (
    <>
      <motion.span className={em ? 'serif' : undefined} style={{ opacity }}>
        {word.replace(/\*/g, '')}
      </motion.span>{' '}
    </>
  )
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')
  return (
    <section className="manifesto container" id="about">
      <Eyebrow>
        <span className="mono">01</span> The idea
      </Eyebrow>
      <p ref={ref} className="manifesto__text" aria-label={TEXT.replace(/\*/g, '')}>
        <span aria-hidden="true">
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </span>
      </p>
    </section>
  )
}
