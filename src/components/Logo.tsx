import { useId } from 'react'

/* The BUHKEL mark: the Iridescent Flame buckle, simplified.
   Holographic flame plate, chrome roller and prong, chrome four-point star. */

const BODY =
  'M124 14 L212 14 Q228 14 228 30 L228 104 Q228 110 224 114 L214 123 Q210 126 204 126 L96 126 ' +
  'C76 127 56 127 40 124 C50 118 58 114 66 112 C44 116 20 116 4 108 C24 100 40 86 64 82 ' +
  'C40 82 22 78 12 66 C28 60 46 54 66 52 C38 52 16 44 6 26 C28 32 58 32 86 28 ' +
  'C70 26 56 18 46 3 C70 10 98 14 124 14 Z '
const WINDOW = 'M118 40 H190 Q197 40 197 47 V92 Q197 99 190 99 H118 Q111 99 111 92 V47 Q111 40 118 40 Z'
const STAR = 'M203 21 Q206.2 57.8 235 61 Q206.2 64.2 203 95 Q199.8 64.2 163 61 Q199.8 57.8 203 21 Z'
const STAR_DARK = [
  'M203 21 Q204.6 39.4 212.6 49.4 L203 61 Z',
  'M235 61 Q220.6 62.6 212.6 71.1 L203 61 Z',
  'M203 95 Q201.4 79.6 191.4 71.1 L203 61 Z',
  'M163 61 Q181.4 59.4 191.4 49.4 L203 61 Z',
]
const STAR_LIGHT = ['M203 21 Q201.4 39.4 191.4 49.4 L203 61 Z', 'M163 61 Q181.4 62.6 191.4 71.1 L203 61 Z']

export function Mark({
  width = 44,
  animated = true,
  className,
  title,
}: {
  width?: number | string
  animated?: boolean
  className?: string
  title?: string
}) {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = (n: string) => `m${raw}-${n}`
  const url = (n: string) => `url(#${id(n)})`
  return (
    <svg
      className={className}
      viewBox="0 0 240 132"
      width={width}
      style={{ aspectRatio: '240 / 132', height: 'auto', overflow: 'visible' }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={id('holo')} x1="0" y1="0" x2="240" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4ad8ff" />
          <stop offset=".14" stopColor="#3d63ff" />
          <stop offset=".3" stopColor="#8a5bff" />
          <stop offset=".44" stopColor="#ff6ec7" />
          <stop offset=".55" stopColor="#ffd38a" />
          <stop offset=".66" stopColor="#5dffd6" />
          <stop offset=".8" stopColor="#3f7bff" />
          <stop offset=".92" stopColor="#b46bff" />
          <stop offset="1" stopColor="#ff8fd8" />
          {animated && (
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              values="0 120 66; 14 120 66; 0 120 66; -10 120 66; 0 120 66"
              dur="9s"
              repeatCount="indefinite"
            />
          )}
        </linearGradient>
        <radialGradient id={id('hot')} cx="150" cy="30" r="90" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('glare')} x1="0" y1="0" x2="240" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset=".18" stopColor="#fff" stopOpacity="0" />
          <stop offset=".26" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".31" stopColor="#fff" stopOpacity="0" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset=".66" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".73" stopColor="#fff" stopOpacity="0" />
          {animated && (
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-200 0; 260 0"
              dur="5.5s"
              repeatCount="indefinite"
            />
          )}
        </linearGradient>
        <linearGradient id={id('depth')} x1="0" y1="0" x2="0" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#1a1250" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={id('chrome')} x1="0" y1="21" x2="0" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".4" stopColor="#dfe2e8" />
          <stop offset=".5" stopColor="#555a66" />
          <stop offset=".58" stopColor="#f1f2f5" />
          <stop offset="1" stopColor="#8f95a1" />
        </linearGradient>
        <linearGradient id={id('bar')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9fdcff" />
          <stop offset=".35" stopColor="#fff" />
          <stop offset=".65" stopColor="#b5c4ff" />
          <stop offset="1" stopColor="#7f8cff" />
        </linearGradient>
        <linearGradient id={id('prong')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".5" stopColor="#c5d3ff" />
          <stop offset="1" stopColor="#7c86c9" />
        </linearGradient>
        <clipPath id={id('clip')}>
          <path fillRule="evenodd" clipRule="evenodd" d={BODY + WINDOW} />
        </clipPath>
      </defs>

      <g className="mark__plate" clipPath={url('clip')}>
        <rect width="240" height="132" fill={url('holo')} />
        <rect width="240" height="132" fill={url('hot')} />
        <rect width="240" height="132" fill={url('glare')} />
        <rect width="240" height="132" fill={url('depth')} />
      </g>
      <path fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".8" d={BODY + WINDOW} />

      <g className="mark__pin">
        <rect x="114" y="56.5" width="84" height="8" rx="4" fill={url('prong')} />
        <rect x="106.5" y="36" width="10" height="67" rx="5" fill={url('bar')} />
        <path d="M106.5 55.5h10M106.5 65.5h10" stroke="#6f7bd6" strokeOpacity=".6" strokeWidth="1" />
      </g>

      <g className="mark__star">
        <path d={STAR} fill={url('chrome')} />
        {STAR_DARK.map((d) => (
          <path key={d} d={d} fill="#14161c" fillOpacity=".55" />
        ))}
        {STAR_LIGHT.map((d) => (
          <path key={d} d={d} fill="#fff" fillOpacity=".5" />
        ))}
        <path d={STAR} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".5" />
      </g>
    </svg>
  )
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo">
      <Mark width={size} />
      <span className="logo__word">BUHKEL</span>
    </span>
  )
}

/** Chrome four-point star, used as a small accent. */
export function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 Q11 9 20 10 Q11 11 10 20 Q9 11 0 10 Q9 9 10 0Z" fill="currentColor" />
    </svg>
  )
}
