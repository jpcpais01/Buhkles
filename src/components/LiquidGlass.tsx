import { useEffect, useState } from 'react'

/*
  Liquid glass.

  Every glass surface gets blur, saturation, a tint and a specular rim (pure CSS,
  works everywhere). In Chromium we add real refraction: an SVG displacement map,
  shaped like the surface, bends whatever sits behind it near the edges, the way a
  thick lens does. The map is generated once on a canvas and stretched over each
  element (objectBoundingBox units), so there is one filter per surface shape,
  tuned for that shape's typical size.
*/

interface Shape {
  id: string
  /** Typical size of the surfaces using this filter, in CSS pixels (also the map size). */
  w: number
  h: number
  /** Corner radius and refracting rim width, in CSS pixels. */
  r: number
  rim: number
  /** Strongest bend at the very edge, in CSS pixels. */
  d: number
}

const SHAPES: Shape[] = [
  { id: 'lg-pill', w: 200, h: 50, r: 25, rim: 16, d: 14 },
  { id: 'lg-chip', w: 110, h: 40, r: 20, rim: 12, d: 7 },
  { id: 'lg-bar', w: 1100, h: 60, r: 30, rim: 18, d: 18 },
  { id: 'lg-round', w: 42, h: 42, r: 21, rim: 14, d: 8 },
  { id: 'lg-panel', w: 600, h: 400, r: 28, rim: 40, d: 24 },
  { id: 'lg-thumb', w: 10, h: 200, r: 5, rim: 5, d: 3 },
]

function displacementMap({ w, h, r, rim, d: bend }: Shape) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const hx = w / 2
  const hy = h / 2
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hx
      const py = y + 0.5 - hy
      // signed distance to a rounded rectangle, and its outward normal
      const qx = Math.abs(px) - (hx - r)
      const qy = Math.abs(py) - (hy - r)
      let nx = 0
      let ny = 0
      let d: number
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy)
        d = len - r
        nx = (qx / len) * Math.sign(px)
        ny = (qy / len) * Math.sign(py)
      } else if (qx > qy) {
        d = qx - r
        nx = Math.sign(px)
      } else {
        d = qy - r
        ny = Math.sign(py)
      }
      const inside = -d
      let s = 0
      if (inside >= 0 && inside < rim) s = (1 - inside / rim) ** 2
      // sample from further inside the shape near the rim: a convex lens edge.
      // Displacement is a fraction of the box on each axis, hence /w and /h.
      const i = (y * w + x) * 4
      img.data[i] = 128 - nx * s * (bend / w) * 255
      img.data[i + 1] = 128 - ny * s * (bend / h) * 255
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL('image/png')
}

function supportsRefraction() {
  const nav = navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }
  const brands = nav.userAgentData?.brands
  if (brands) return brands.some((b) => /Chromium/i.test(b.brand))
  return /Chrome\/\d+/.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent)
}

/** Hidden SVG holding the refraction filters. Adds `has-liquid` to <html> where it works. */
export function LiquidGlassDefs() {
  const [maps, setMaps] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!supportsRefraction()) return
    setMaps(Object.fromEntries(SHAPES.map((s) => [s.id, displacementMap(s)])))
    document.documentElement.classList.add('has-liquid')
    return () => document.documentElement.classList.remove('has-liquid')
  }, [])

  if (!Object.keys(maps).length) return null
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {SHAPES.map((s) => (
          <filter
            key={s.id}
            id={s.id}
            x="0"
            y="0"
            width="1"
            height="1"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={maps[s.id]} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="1" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        ))}
      </defs>
    </svg>
  )
}
