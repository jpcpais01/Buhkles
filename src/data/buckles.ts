export type RarityId = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export interface Rarity {
  id: RarityId
  name: string
  /** Chance that a sealed box contains a buckle of this tier, in percent. */
  odds: number
  color: string
  blurb: string
}

export const RARITIES: Rarity[] = [
  {
    id: 'common',
    name: 'Common',
    odds: 52,
    color: '#b9b2a6',
    blurb: 'The everyday heroes. Made in bigger runs, loved just as much.',
  },
  {
    id: 'uncommon',
    name: 'Uncommon',
    odds: 28,
    color: '#6fb07c',
    blurb: 'A little harder to find. Usually the ones you end up trading for.',
  },
  {
    id: 'rare',
    name: 'Rare',
    odds: 13,
    color: '#4f7dff',
    blurb: 'Special finishes, tricky materials, extra detail you notice up close.',
  },
  {
    id: 'epic',
    name: 'Epic',
    odds: 6,
    color: '#a36bff',
    blurb: 'Statement pieces. Translucent shells, sculpted creatures, hidden details.',
  },
  {
    id: 'legendary',
    name: 'Legendary',
    odds: 1,
    color: '#ffb86b',
    blurb: 'Numbered editions. When they are gone, they are gone.',
  },
]

export const RARITY: Record<RarityId, Rarity> = Object.fromEntries(
  RARITIES.map((r) => [r.id, r]),
) as Record<RarityId, Rarity>

export interface Buckle {
  slug: string
  no: number
  name: string
  rarity: RarityId
  tagline: string
  material: string
  /** Accent colour pulled from the piece, used for glows. */
  tint: string
  edition?: number
  model?: string
}

export const BUCKLES: Buckle[] = [
  {
    slug: 'big-grin',
    no: 1,
    name: 'Big Grin',
    rarity: 'common',
    tagline: 'Puffed-up gloss vinyl with a grin that will not quit.',
    material: 'Soft-touch vinyl',
    tint: '#f2c230',
  },
  {
    slug: 'player-one',
    no: 2,
    name: 'Player One',
    rarity: 'epic',
    tagline: 'Translucent shell, visible circuitry, a d-pad for your laces. Press start.',
    material: 'Clear red resin',
    tint: '#ff2a2a',
  },
  {
    slug: 'couch-cat',
    no: 3,
    name: 'Couch Cat',
    rarity: 'common',
    tagline: 'Unbothered, unimpressed, and holding on anyway.',
    material: 'Speckled stoneware finish',
    tint: '#b6b0a6',
  },
  {
    slug: 'iridescent-flame',
    no: 4,
    name: 'Iridescent Flame',
    rarity: 'legendary',
    tagline: 'Holographic chrome fire with a four-point star. Numbered to one hundred.',
    material: 'Holographic chrome',
    tint: '#9fd8ff',
    edition: 100,
    model: '/models/iridescent-flame.glb',
  },
  {
    slug: 'kickflip',
    no: 5,
    name: 'Kickflip',
    rarity: 'uncommon',
    tagline: 'Seven-ply maple, grip tape and a tiny set of trucks. Lands every time.',
    material: 'Maple and grip',
    tint: '#d9a066',
  },
  {
    slug: 'summit',
    no: 6,
    name: 'Summit',
    rarity: 'uncommon',
    tagline: 'Anodised carabiner with a rope wrap, built for the climb to the next eyelet.',
    material: 'Anodised red alloy',
    tint: '#e02b2b',
  },
  {
    slug: 'lowrider',
    no: 7,
    name: 'Lowrider',
    rarity: 'epic',
    tagline: 'Wire spokes, rope chrome and a pair of fuzzy dice. Low and slow.',
    material: 'Polished chrome',
    tint: '#ff9ccf',
  },
  {
    slug: 'match-point',
    no: 8,
    name: 'Match Point',
    rarity: 'uncommon',
    tagline: 'A grass court in miniature, stitched edge, one ball still in play.',
    material: 'Flocked turf and brass',
    tint: '#58a83a',
  },
  {
    slug: 'amber-bee',
    no: 9,
    name: 'Amber Bee',
    rarity: 'epic',
    tagline: 'A golden bee caught mid-flight in warm, bubbled resin.',
    material: 'Amber resin and gold',
    tint: '#f5a524',
  },
  {
    slug: 'balloon',
    no: 10,
    name: 'Balloon',
    rarity: 'rare',
    tagline: 'Mirror-polished and twisted like the best part of a birthday party.',
    material: 'Mirror chrome',
    tint: '#cfd6df',
  },
  {
    slug: 'pretzel',
    no: 11,
    name: 'Pretzel',
    rarity: 'common',
    tagline: 'Salted, twisted and baked to a gloss. Not edible. We checked.',
    material: 'Glazed resin',
    tint: '#c8692a',
  },
  {
    slug: 'open-sea',
    no: 12,
    name: 'Open Sea',
    rarity: 'rare',
    tagline: 'A breaking wave and a little brass sailboat, sealed in clear blue resin.',
    material: 'Tinted clear resin',
    tint: '#2fb3c4',
  },
  {
    slug: 'night-shift',
    no: 13,
    name: 'Night Shift',
    rarity: 'uncommon',
    tagline: 'A sleepy bat hanging on for dear life. Mostly upside down.',
    material: 'Matte black soft-touch',
    tint: '#6b6b74',
  },
  {
    slug: 'shrimp',
    no: 14,
    name: 'Shrimp',
    rarity: 'common',
    tagline: 'Glossy, curled and just a little bit ridiculous.',
    material: 'Hand-painted resin',
    tint: '#ff7a3d',
  },
  {
    slug: 'porcelain-dragon',
    no: 15,
    name: 'Porcelain Dragon',
    rarity: 'legendary',
    tagline: 'Cobalt brushwork on white porcelain, coiled all the way around the frame.',
    material: 'Glazed porcelain',
    tint: '#2f56c9',
    edition: 250,
  },
  {
    slug: 'sleepy-chameleon',
    no: 16,
    name: 'Sleepy Chameleon',
    rarity: 'epic',
    tagline: 'Draped over the frame for a nap, tongue curled into the prong.',
    material: 'Textured painted resin',
    tint: '#9ccc3c',
    model: '/models/sleepy-chameleon.glb',
  },
  {
    slug: 'split-second',
    no: 17,
    name: 'Split Second',
    rarity: 'rare',
    tagline: 'A clear-shell stopwatch frozen at 00:01. Fast feet only.',
    material: 'Ice-blue clear shell',
    tint: '#6fb6ff',
  },
  {
    slug: 'rangefinder',
    no: 18,
    name: 'Rangefinder',
    rarity: 'rare',
    tagline: 'Leatherette body, knurled dials and a lens that is always watching.',
    material: 'Brushed steel and leatherette',
    tint: '#a7a39b',
  },
  {
    slug: 'keycap',
    no: 19,
    name: 'Keycap',
    rarity: 'uncommon',
    tagline: 'Vintage beige keycaps with one orange escape key.',
    material: 'Double-shot ABS',
    tint: '#ff6a1a',
  },
  {
    slug: 'pinball',
    no: 20,
    name: 'Pinball',
    rarity: 'rare',
    tagline: 'Neon purple, a chrome ball in orbit and a flipper for a prong. Tilt.',
    material: 'Clear violet shell',
    tint: '#b44dff',
  },
]

export const imageOf = (b: Buckle) => `/buckles/${b.slug}.webp`

export const padNo = (n: number) => String(n).padStart(3, '0')

/** Per-design pull rate, in percent. */
export function pullRate(b: Buckle) {
  const inTier = BUCKLES.filter((x) => x.rarity === b.rarity).length
  return RARITY[b.rarity].odds / inTier
}

export function oneIn(b: Buckle) {
  return Math.round(100 / pullRate(b))
}

/** Weighted pull: pick a tier by its odds, then a design inside it. */
export function pull(): Buckle {
  let roll = Math.random() * 100
  let tier: RarityId = 'common'
  for (const r of RARITIES) {
    if (roll < r.odds) {
      tier = r.id
      break
    }
    roll -= r.odds
  }
  const pool = BUCKLES.filter((b) => b.rarity === tier)
  return pool[Math.floor(Math.random() * pool.length)]
}

export function serialFor(b: Buckle) {
  if (b.edition) {
    return `${padNo(1 + Math.floor(Math.random() * b.edition))}/${b.edition}`
  }
  return `#${String(1 + Math.floor(Math.random() * 9999)).padStart(4, '0')}`
}
