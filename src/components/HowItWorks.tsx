import { Eyebrow, Reveal, Title } from './Motion'

const STEPS = [
  {
    title: 'Pick a box',
    text: 'Every Buhkle ships in an identical sealed box. No windows, no hints, no peeking. Just a weight in your hand and a guess.',
    art: <BoxArt />,
  },
  {
    title: 'Break the seal',
    text: 'Inside is one design from the current series. It could be a Common. It could be one of a hundred numbered Legendaries.',
    art: <OpenArt />,
  },
  {
    title: 'Clip it on',
    text: 'Thread it onto any laces in seconds. Wear it, swap it tomorrow, trade the doubles and go chasing the rest.',
    art: <LaceArt />,
  },
]

export function HowItWorks() {
  return (
    <section className="how container" id="how">
      <div className="section-head">
        <Eyebrow>
          <span className="mono">02</span> How it works
        </Eyebrow>
        <Title className="h2" text={'Three steps and\na little bit of *luck.*'} />
      </div>
      <ol className="how__grid">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.title} className="how__card" delay={i * 0.12}>
            <div className="how__art">{s.art}</div>
            <div className="how__body">
              <span className="mono how__num">Step {String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

const stroke = { stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

function BoxArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true" className="art art--float">
      <ellipse cx="100" cy="146" rx="58" ry="7" fill="currentColor" opacity="0.07" />
      <path d="M100 28 152 52 100 76 48 52Z" {...stroke} fill="var(--paper)" />
      <path d="M48 52v58l52 24V76Z" {...stroke} fill="var(--bone-2)" />
      <path d="M152 52v58l-52 24V76Z" {...stroke} fill="var(--paper)" />
      <path d="M74 40l52 24v20" {...stroke} opacity="0.5" />
      <g transform="translate(126 95) skewY(-25)">
        <rect x="-11" y="-8" width="22" height="16" rx="5" {...stroke} />
        <path d="M-4 -8v16M-3.5 0h11" {...stroke} />
      </g>
      <text x="74" y="104" fontSize="22" fontFamily="Instrument Serif" fontStyle="italic" fill="currentColor" transform="skewY(25) translate(0 -36)">
        ?
      </text>
    </svg>
  )
}

function OpenArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true" className="art">
      <ellipse cx="100" cy="146" rx="58" ry="7" fill="currentColor" opacity="0.07" />
      <g className="art__pop">
        <rect x="76" y="22" width="48" height="32" rx="11" {...stroke} strokeWidth="2.2" fill="var(--paper)" />
        <path d="M90 23v30M90.5 38h27" {...stroke} strokeWidth="2.2" />
      </g>
      <g className="art__spark" {...stroke}>
        <path d="M60 30v10M55 35h10" />
        <path d="M146 18v8M142 22h8" />
        <path d="M150 52v6M147 55h6" />
      </g>
      <path d="M48 76 100 100 152 76" {...stroke} />
      <path d="M48 76v38l52 24V100Z" {...stroke} fill="var(--bone-2)" />
      <path d="M152 76v38l-52 24V100Z" {...stroke} fill="var(--paper)" />
      <path d="M48 76 30 60l52-22 18 14" {...stroke} fill="var(--paper)" />
      <path d="M152 76l18-16-52-22-18 14" {...stroke} fill="var(--paper)" />
    </svg>
  )
}

function LaceArt() {
  const shoe = 'M40 130C50 70 70 30 100 20c30 10 50 50 60 110Z'
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true" className="art">
      <defs>
        <clipPath id="tongue">
          <path d={shoe} />
        </clipPath>
      </defs>
      <ellipse cx="100" cy="146" rx="58" ry="7" fill="currentColor" opacity="0.07" />
      <path d={shoe} {...stroke} fill="var(--bone-2)" />
      <g clipPath="url(#tongue)">
        {[36, 54, 108].map((y, i) => (
          <g key={i} {...stroke}>
            <path d={`M40 ${y}L160 ${y + 14}`} strokeWidth="5" stroke="var(--paper)" />
            <path d={`M40 ${y}L160 ${y + 14}`} />
            <path d={`M160 ${y}L40 ${y + 14}`} strokeWidth="5" stroke="var(--paper)" />
            <path d={`M160 ${y}L40 ${y + 14}`} />
          </g>
        ))}
      </g>
      <path d={shoe} {...stroke} />
      <g className="art__clip">
        <rect x="50" y="80" width="18" height="12" rx="2" fill="currentColor" />
        <rect x="132" y="80" width="18" height="12" rx="2" fill="currentColor" />
        <rect x="68" y="70" width="64" height="32" rx="11" {...stroke} strokeWidth="2.2" fill="var(--paper)" />
        <path d="M84 71v30M84.5 86h33" {...stroke} strokeWidth="2.2" />
      </g>
    </svg>
  )
}
