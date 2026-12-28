# WASLOST

Live site: [https://waslost.tech/](https://waslost.tech/)

Production landing page for WASLOST, the destination layer for real-world assets. The site presents the WLSN flagship, a verified network sample, and the 300+ site onboarding pipeline while keeping the approved hero opening, wordmark, and scroll-scrubbed fly-through.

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

Pushes to `main` build the site and deploy it to [https://waslost.tech/](https://waslost.tech/). Vite `base` is `/` so asset URLs resolve at the custom-domain root. Local `npm run dev` also uses `base` `/`.

## Page structure

- Header with the WASLOST wordmark, section links, and Connect
- Scroll-scrubbed sanctuary fly-through hero with a four-beat native scroll sequence
- Properties: WLSN: Nicoya, Costa Rica as the flagship, Manitoulin Eco Park as a network sample, and the 300+ onboarding-sites callout
- WLSN Model and Network Architecture, covering token launch, sanctuary build, holder dividends, and network replication
- How WASLOST works
- For property owners, with a local inquiry draft
- White Paper v1.0, plus a full reader modal
- Footer

## Notes on figures and preview states

The page uses only verified listing facts. It does not publish token supply, raise targets, dividend percentages, coordinates, or invented timelines.

The owner inquiry form validates locally and then shows a draft summary. Backend submission is not wired, and the page says so.

Connect offers Passkey / Email and Web3 Wallet as preview options. Choosing one does not start a live session.

## Hero frame sequence

The hero scrubs a WebP frame sequence in `public/hero-frames/` across a long native-scroll runway. Playback pins decoded frames as `ImageBitmap`s, blits one crisp 1280×738 frame at a time onto a native-resolution canvas, and damps scroll progress on `requestAnimationFrame` without hijacking native scroll. `prefers-reduced-motion: reduce` keeps a static `100svh` fallback. The raw source video is not shipped in `public/`.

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

WLSN: Nicoya copy and photography come from the owner brief and the uploaded Costa Rica coastal bluff photo. Manitoulin Eco Park details are the verified Tier 1 listing: 268 deeded acres, Canada’s first commercial RASC Dark Sky Preserve, operating since 2021 with two campgrounds, cabins, bunkies, tipis, and astronomy programming. The Manitoulin card uses a licensed dark-sky forest visual, not a photograph of the park itself. No token supply, raise target, dividend percentage, coordinates, or timeline figures were added.
