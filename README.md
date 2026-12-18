# BUHKEL

Brand site for Buhkel, collectible sneaker buckles sold in sealed blind boxes.

Built with Vite, React, TypeScript, three.js (react-three-fiber), Motion and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy to Vercel

Import the repo in Vercel. It detects Vite automatically (build `npm run build`, output `dist`). No settings needed.

Optional: set `VITE_WAITLIST_ENDPOINT` to a form endpoint (Formspree, Loops, a Resend/edge function, etc.) to collect
real sign-ups from the "Join the drop" form. The form POSTs JSON `{ email, source }`. Without it the form only shows
the success state locally.

## Where things live

| What | Where |
| --- | --- |
| Buckle names, rarities, odds, taglines | `src/data/buckles.ts` |
| Buckle photos (one per design) | `public/buckles/<slug>.webp` |
| 3D models (optimized) | `public/models/*.glb` |
| Styles | `src/styles.css` |
| Sections | `src/components/*` |

### Adding a buckle

1. Drop a square photo in `public/buckles/<slug>.webp` (600 to 800 px is plenty).
2. Add an entry to `BUCKLES` in `src/data/buckles.ts`.

### Adding a 3D model

Optimize the raw export first (Meshy exports are 35 to 50 MB):

```bash
npx @gltf-transform/cli optimize in.glb public/models/<slug>.glb \
  --compress meshopt --texture-compress webp --texture-size 2048 --simplify-ratio 0.12
```

Then set `model: '/models/<slug>.glb'` on that buckle and add it to `ENTRIES` in `src/components/Specimen.tsx`.
