# WASLOST

Live site: [https://waslosttech-hermes.github.io/WasLostTech/](https://waslosttech-hermes.github.io/WasLostTech/)

Production landing page for WASLOST, the destination layer for real-world assets. The site rebuilds the original Google Sites hero into a full multi-section page while keeping the source copy, property figures, wordmark, photography, calculator math, and White Paper text.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` typechecks with `tsc -b` and writes a static production bundle to `dist/`.

## GitHub Pages

Pushes to `main` build the site and deploy it to [https://waslosttech-hermes.github.io/WasLostTech/](https://waslosttech-hermes.github.io/WasLostTech/). GitHub Actions sets Vite `base` to `/WasLostTech/` so asset URLs resolve under that project path. Local `npm run dev` keeps `base` at `/`.

## Page structure

- Header with the WASLOST wordmark, section links, and Connect
- Scroll-scrubbed Alpine sanctuary fly-through hero with a four-beat native scroll sequence
- Properties and sanctuary structure, including the Alpine Meadow Cluster and North Atlantic Ocean Cliff switcher, SPV per property, and USD-First Escrow
- Share economics calculator with a 1 to 500 unit slider at $100 per unit
- How WASLOST works
- For property owners, with a local inquiry draft
- White Paper v1.0, plus a full reader modal
- Footer

## Notes on figures and preview states

Calculator quarterly and annual amounts are illustrative projections. They apply the selected sanctuary's stated estimated net yield to the chosen unit count. They are not a forecast or an offer.

The owner inquiry form validates locally and then shows a draft summary. Backend submission is not wired, and the page says so.

Connect offers Passkey / Email Escrow and Web3 Wallet as preview options. Choosing one does not start a live session.

## Hero frame sequence

The hero scrubs a WebP frame sequence in `public/hero-frames/` across a long native-scroll runway. Playback uses fractional dual-frame blending, stride-based preloading, and a static `100svh` fallback when `prefers-reduced-motion: reduce` is set. The raw source video is not shipped in `public/`.

To rebuild the sequence from a new drone or property `.mp4`:

```bash
./scripts/extract-hero-frames.sh path/to/flythrough.mp4
```

The script writes `frame-0001.webp` through `frame-0120.webp`, scaled to 1280px wide at WebP quality 80. Optional overrides:

```bash
FRAME_COUNT=120 WIDTH=1280 QUALITY=80 ./scripts/extract-hero-frames.sh path/to/flythrough.mp4
```

If you change the frame count, update `HERO_FRAME_COUNT` in `src/heroFrames.ts` to match.

## Source material

Property data, White Paper language, How It Works steps, and Unsplash photography URLs come from the original WASLOST hero embed. No additional metrics, testimonials, or partner claims were added.
