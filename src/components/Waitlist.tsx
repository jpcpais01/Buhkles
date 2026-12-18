import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Arrow } from './Hero'
import { Mark } from './Logo'
import { EASE, Reveal, Title } from './Motion'

/**
 * Set VITE_WAITLIST_ENDPOINT (e.g. a Formspree, Loops or Resend form URL)
 * in Vercel to collect real sign-ups. Without it the form only confirms
 * locally, so the page still works in previews.
 */
const ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined

type Status = 'idle' | 'sending' | 'done' | 'error'

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email, source: 'buhkel.com' }),
        })
        if (!res.ok) throw new Error(String(res.status))
      } else {
        await new Promise((r) => setTimeout(r, 700))
      }
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="drop" id="drop">
      <div className="drop__halo" aria-hidden="true" />
      <div className="container drop__inner">
        <motion.div
          className="drop__mark"
          initial={{ opacity: 0, y: 30, rotateX: 40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <Mark width="100%" sheen />
        </motion.div>
        <Title className="h1" text={'Series 01 drops *soon.*'} />
        <Reveal>
          <p className="lead">
            Boxes are limited and the Legendaries are numbered. Get on the list and hear about it before anyone
            else.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="drop__formwrap">
          <AnimatePresence mode="wait">
            {status === 'done' ? (
              <motion.div
                key="done"
                className="drop__done"
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: EASE }}
                role="status"
              >
                <span className="drop__check">
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3.5 9.5 7.5 13 14.5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <strong>You are on the list.</strong>
                  <span>We will email {email} before the boxes go live.</span>
                </span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className={`drop__form ${status === 'error' ? 'has-error' : ''}`}
                onSubmit={submit}
                exit={{ opacity: 0, y: -10 }}
                noValidate
              >
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  aria-invalid={status === 'error'}
                  aria-describedby="email-msg"
                />
                <button className="btn btn--chrome" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Joining…' : 'Join the drop'}
                  <Arrow />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
          <p id="email-msg" className={`drop__msg ${status === 'error' ? 'is-error' : ''}`} aria-live="polite">
            {status === 'error' ? 'That email does not look right. Try again?' : 'One email when it drops. Nothing else.'}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
