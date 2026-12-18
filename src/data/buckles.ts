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
    slug: 'high-roller',
    no: 5,
    name: 'High Roller',
    rarity: 'rare',
    tagline: 'A candy-red casino chip with a pair of dice riding on top. House always wins.',
    material: 'Clear red resin and enamel',
    tint: '#e3192f',
  },
  {
    slug: 'drip',
    no: 6,
    name: 'Drip',
    rarity: 'uncommon',
    tagline: 'Polished pipework, a red valve wheel and one perfect drop of water.',
    material: 'Polished chrome',
    tint: '#d3d8de',
  },
  {
    slug: 'croissant',
    no: 7,
    name: 'Croissant',
    rarity: 'common',
    tagline: 'Flaky, golden and dipped in chocolate, with a wafer roll for a prong.',
    material: 'Glazed resin',
    tint: '#d98a3a',
  },
  {
    slug: 'deep-end',
    no: 8,
    name: 'Deep End',
    rarity: 'common',
    tagline: 'A pool in miniature, chrome ladder and all. The duck is on lifeguard duty.',
    material: 'Tinted clear resin',
    tint: '#22b8e6',
  },
  {
    slug: 'face-off',
    no: 9,
    name: 'Face-Off',
    rarity: 'uncommon',
    tagline: 'Frosted ice, rink lines, a stick for a prong and a puck on the edge.',
    material: 'Frosted clear shell',
    tint: '#9cd3ff',
  },
  {
    slug: 'big-mitt',
    no: 10,
    name: 'Big Mitt',
    rarity: 'common',
    tagline: 'Worn leather, rawhide laces and a baseball that never got away.',
    material: 'Tooled leather finish',
    tint: '#8a2f24',
  },
  {
    slug: 'full-tank',
    no: 11,
    name: 'Full Tank',
    rarity: 'common',
    tagline: 'A beat-up jerry can, chipped paint and a spout for a prong.',
    material: 'Distressed enamel',
    tint: '#5f7a3a',
  },
  {
    slug: 'total-eclipse',
    no: 12,
    name: 'Total Eclipse',
    rarity: 'legendary',
    tagline: 'Faceted obsidian, a golden corona and a prong that ends in a star.',
    material: 'Obsidian and gold',
    tint: '#f2b544',
    edition: 50,
  },
  {
    slug: 'split-second',
    no: 13,
    name: 'Split Second',
    rarity: 'rare',
    tagline: 'A clear-shell stopwatch frozen at 00:01. Fast feet only.',
    material: 'Ice-blue clear shell',
    tint: '#6fb6ff',
  },
  {
    slug: 'rangefinder',
    no: 14,
    name: 'Rangefinder',
    rarity: 'rare',
    tagline: 'Leatherette body, knurled dials and a viewfinder that is always watching.',
    material: 'Brushed steel and leatherette',
    tint: '#a7a39b',
  },
  {
    slug: 'keycap',
    no: 15,
    name: 'Keycap',
    rarity: 'uncommon',
    tagline: 'Vintage beige keycaps with one orange escape key.',
    material: 'Double-shot ABS',
    tint: '#ff6a1a',
  },
  {
    slug: 'pinball',
    no: 16,
    name: 'Pinball',
    rarity: 'rare',
    tagline: 'Neon purple, a chrome ball in orbit and a flipper for a prong. Tilt.',
    material: 'Clear violet shell',
    tint: '#b44dff',
  },
  {
    slug: 'night-shift',
    no: 17,
    name: 'Night Shift',
    rarity: 'uncommon',
    tagline: 'A sleepy bat hanging on for dear life. Mostly upside down.',
    material: 'Matte black soft-touch',
    tint: '#6b6b74',
  },
  {
    slug: 'shrimp',
    no: 18,
    name: 'Shrimp',
    rarity: 'common',
    tagline: 'Glossy, curled and just a little bit ridiculous.',
    material: 'Hand-painted resin',
    tint: '#ff7a3d',
  },
  {
    slug: 'porcelain-dragon',
    no: 19,
    name: 'Porcelain Dragon',
    rarity: 'legendary',
    tagline: 'Cobalt brushwork on white porcelain, coiled all the way around the frame.',
    material: 'Glazed porcelain',
    tint: '#2f56c9',
    edition: 250,
  },
  {
    slug: 'sleepy-chameleon',
    no: 20,
    name: 'Sleepy Chameleon',
    rarity: 'epic',
    tagline: 'Draped over the frame for a nap, tongue curled into the prong.',
    material: 'Textured painted resin',
    tint: '#9ccc3c',
    model: '/models/sleepy-chameleon.glb',
  },
  {
    slug: 'measure-twice',
    no: 21,
    name: 'Measure Twice',
    rarity: 'uncommon',
    tagline: 'Safety-orange shell, rubber corners and a tape that reads true.',
    material: 'Clear orange shell',
    tint: '#ff7a12',
  },
  {
    slug: 'sunday-drive',
    no: 22,
    name: 'Sunday Drive',
    rarity: 'rare',
    tagline: 'Cherry paint, chrome grille and the top down. Going nowhere fast.',
    material: 'Lacquered enamel and chrome',
    tint: '#c8102e',
  },
  {
    slug: 'pistachio',
    no: 23,
    name: 'Pistachio',
    rarity: 'common',
    tagline: 'A scoop melting over a waffle cone, spoon still in it.',
    material: 'Glazed resin',
    tint: '#b5c96a',
  },
  {
    slug: 'deep-glow',
    no: 24,
    name: 'Deep Glow',
    rarity: 'epic',
    tagline: 'A jellyfish drifting through a galaxy sealed in violet resin.',
    material: 'Glow resin',
    tint: '#c46bff',
  },
  {
    slug: 'red-panda',
    no: 25,
    name: 'Red Panda',
    rarity: 'uncommon',
    tagline: 'Fast asleep on the frame, striped tail wrapped round as the prong.',
    material: 'Flocked soft-touch',
    tint: '#c9541c',
  },
  {
    slug: 'lemonade',
    no: 26,
    name: 'Lemonade',
    rarity: 'common',
    tagline: 'Fizzy yellow resin, lemon slices, fresh mint and a striped straw.',
    material: 'Clear yellow resin',
    tint: '#f6d21c',
  },
  {
    slug: 'sparrow',
    no: 27,
    name: 'Sparrow',
    rarity: 'uncommon',
    tagline: 'Hand-painted bamboo, a sparrow on the branch and a jade prong.',
    material: 'Painted ceramic',
    tint: '#4d8a3a',
  },
  {
    slug: 'swan',
    no: 28,
    name: 'Swan',
    rarity: 'epic',
    tagline: 'Mother-of-pearl feathers and a silver quill. Pure grace.',
    material: 'Mother-of-pearl',
    tint: '#e9e4f2',
  },
  {
    slug: 'amber-bee',
    no: 29,
    name: 'Amber Bee',
    rarity: 'epic',
    tagline: 'A golden bee caught mid-flight in warm, bubbled resin.',
    material: 'Amber resin and gold',
    tint: '#f5a524',
  },
  {
    slug: 'balloon',
    no: 30,
    name: 'Balloon',
    rarity: 'rare',
    tagline: 'Mirror-polished and twisted like the best part of a birthday party.',
    material: 'Mirror chrome',
    tint: '#cfd6df',
  },
  {
    slug: 'pretzel',
    no: 31,
    name: 'Pretzel',
    rarity: 'common',
    tagline: 'Salted, twisted and baked to a gloss. Not edible. We checked.',
    material: 'Glazed resin',
    tint: '#c8692a',
  },
  {
    slug: 'open-sea',
    no: 32,
    name: 'Open Sea',
    rarity: 'rare',
    tagline: 'A breaking wave and a little brass sailboat, sealed in clear blue resin.',
    material: 'Tinted clear resin',
    tint: '#2fb3c4',
  },
  {
    slug: 'pocket-pet',
    no: 33,
    name: 'Pocket Pet',
    rarity: 'rare',
    tagline: 'A clear blue virtual pet with a tiny invader on screen. Feed it daily.',
    material: 'Clear blue shell',
    tint: '#2a5cff',
  },
  {
    slug: 'toast',
    no: 34,
    name: 'Toast',
    rarity: 'common',
    tagline: 'Brushed steel, a lever that clicks and one slice, perfectly done.',
    material: 'Brushed steel',
    tint: '#e07b2a',
  },
  {
    slug: 'tally',
    no: 35,
    name: 'Tally',
    rarity: 'uncommon',
    tagline: 'A brass counter stuck on 007. Nobody knows what it is counting.',
    material: 'Brass and enamel',
    tint: '#c9a45c',
  },
  {
    slug: 'claw-machine',
    no: 36,
    name: 'Claw Machine',
    rarity: 'epic',
    tagline: 'Neon arcade lights, a joystick and a plush star almost in the claw.',
    material: 'Clear violet shell',
    tint: '#a23dff',
  },
  {
    slug: 'panther',
    no: 37,
    name: 'Panther',
    rarity: 'uncommon',
    tagline: 'Sleek, black and watching you with yellow eyes. Tail curled for the prong.',
    material: 'Matte black soft-touch',
    tint: '#3a3a40',
  },
  {
    slug: 'axolotl',
    no: 38,
    name: 'Axolotl',
    rarity: 'uncommon',
    tagline: 'Pink, translucent and smiling, frills out and holding on tight.',
    material: 'Clear pink resin',
    tint: '#ff8fc2',
  },
  {
    slug: 'bamboo-nap',
    no: 39,
    name: 'Bamboo Nap',
    rarity: 'rare',
    tagline: 'A panda asleep on carved jade bamboo. Do not disturb.',
    material: 'Carved jade',
    tint: '#3f8a46',
  },
  {
    slug: 'oyster',
    no: 40,
    name: 'Oyster',
    rarity: 'rare',
    tagline: 'Iridescent shell, swirled like the sea, with a pearl at the end of the prong.',
    material: 'Mother-of-pearl',
    tint: '#c9b6ff',
  },
]

export const imageOf = (b: Buckle) => `/buckles/${b.slug}.webp`

/**
 * Editorial product photography (studio and on-foot), keyed by slug, with each
 * shot's aspect ratio. The order here is the order of the lookbook.
 */
export const PHOTOS: Record<string, number> = {
  'iridescent-flame': 16 / 9,
  'player-one': 4 / 5,
  croissant: 1,
  'deep-end': 4 / 5,
  'high-roller': 1,
  'sunday-drive': 4 / 5,
  'open-sea': 1,
  'porcelain-dragon': 4 / 5,
  rangefinder: 1,
  'couch-cat': 4 / 5,
}
export const hasPhoto = (b: Buckle) => b.slug in PHOTOS
export const photoOf = (b: Buckle) => `/photos/${b.slug}.webp`
export const squarePhotoOf = (b: Buckle) => `/photos/${b.slug}-sq.webp`
export const LOOKBOOK = Object.keys(PHOTOS).map((slug) => BUCKLES.find((b) => b.slug === slug)!)

export const padNo = (n: number) => String(n).padStart(3, '0')

/** Per-design pull rate, in percent. */
export function pullRate(b: Buckle) {
  const inTier = BUCKLES.filter((x) => x.rarity === b.rarity).length
  return RARITY[b.rarity].odds / inTier
}

export function oneIn(b: Buckle) {
  return Math.round(100 / pullRate(b))
}
