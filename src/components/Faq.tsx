import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { EASE, Eyebrow, Reveal, Title } from './Motion'

const QA = [
  {
    q: 'What exactly is a Buhkle?',
    a: 'A small, sculpted buckle that threads onto your shoelaces. Two woven straps hold it in place, so it sits right in the middle of your laces like a tiny piece of jewellery for your sneakers.',
  },
  {
    q: 'Will it fit my shoes?',
    a: 'If your shoes have laces, yes. The straps are designed for flat and round laces on everything from runners to boots. It takes about ten seconds to put on and the same to take off.',
  },
  {
    q: 'Can I choose which one I get?',
    a: 'Not from a sealed box, that is the fun of it. Every box is identical on the outside and the design inside is random, based on the published odds. If you are hunting one piece in particular, trading is the way.',
  },
  {
    q: 'How do the rarities work?',
    a: 'Every design belongs to one of five tiers: Common, Uncommon, Rare, Epic and Legendary. Higher tiers are produced in smaller numbers. Legendaries are individually numbered and never restocked.',
  },
  {
    q: 'How many designs are there?',
    a: 'Series 01 starts with the twenty pieces you can see here, and many more are on the way. New designs are added every season and retired designs are gone for good.',
  },
  {
    q: 'When can I buy one?',
    a: 'Soon. Join the drop list and you will get an email before the first boxes go on sale, ahead of the public launch.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="faq container" id="faq">
      <div className="faq__head">
        <Eyebrow>
          <span className="mono">08</span> FAQ
        </Eyebrow>
        <Title className="h2" text={'Questions,\n*answered.*'} />
      </div>
      <ul className="faq__list">
        {QA.map((item, i) => {
          const isOpen = open === i
          return (
            <Reveal as="li" key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`} delay={i * 0.05} y={16}>
              <button
                className="faq__q"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                id={`faq-q-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className="faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p>{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
