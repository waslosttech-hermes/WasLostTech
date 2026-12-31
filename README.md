# WASLOST

Live site: [https://waslost.tech/](https://waslost.tech/)

Production landing page for WASLOST, Tokenized Paradise: the destination layer for real-world assets. Copy, figures, and tokenomics follow WasLost White Paper v1.0 (November 2026). The approved hero opening, wordmark, and scroll-scrubbed fly-through stay in place, along with the verified WLSN: Nicoya and Manitoulin Eco Park listings.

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

Pushes to `main` build the site and deploy it to [https://waslost.tech/](https://waslost.tech/). Vite `base` is `/` so asset URLs resolve at the custom-domain root. Local `npm run dev` also uses `base` `/`. Deep links such as `/feed` and `/properties/wlsn-nicoya/raise` use path routes. The production build copies `index.html` to `404.html` so GitHub Pages can serve the SPA for those URLs.

## Page structure

- Header with the WASLOST wordmark, section links including Network, and Connect
- Scroll-scrubbed sanctuary fly-through hero with a four-beat native scroll sequence
- The gap: real estate under 2% of on-chain RWA value, plus the 1,000 / 500 / 300 / 1 database strip
- Properties: founder cards for WLSN: NICOYA, CR and the Manitoulin Eco Park network sample, each with Mission, Thesis, Community, and Raise previews
- Network feed at `/feed`: demo forum, steward streams, and a clipping studio with local $LOST / Stay Time ledger
- How it works: Discover · Book · Own
- $LOST tokenomics: fixed supply, quarterly income split, Stay Credit tiers, and allocation
- 90-day plan and $100,000 seed use of funds
- List Your Space, with a local inquiry draft
- Waitlist / early access, with privacy consent and local-preview feedback
- White Paper v1.0, plus a full reader modal
- Footer with pre-launch risk and disclosure

## Notes on figures and preview states

Figures on the page come from White Paper v1.0 or from the verified listings: WLSN: Nicoya (Rainforest / Pacific Coast flagship Sanctuary) and Manitoulin Eco Park (268 deeded acres, Canada’s first commercial RASC Dark Sky Preserve). The page does not invent yields, coordinates, or additional raise math.

The owner inquiry form and waitlist validate locally and then show a draft summary. Backend submission is not wired, and the page says so.

Connect offers Passkey / Email and Web3 Wallet as preview options. Choosing one does not start a live session.

WasLost is pre-launch. The footer states that the site is not an offer or solicitation to buy any token or security.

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

White Paper v1.0, *Tokenized Paradise: The Destination Layer for Real-World Assets* (November 2026), is the narrative source. WLSN: Nicoya photography is the uploaded Costa Rica coastal bluff photo. Manitoulin Eco Park details are the verified listing: 268 deeded acres, Canada’s first commercial RASC Dark Sky Preserve, operating since 2021 with two campgrounds, cabins, bunkies, tipis, and astronomy programming. The Manitoulin card uses a licensed dark-sky forest visual, not a photograph of the park itself.
