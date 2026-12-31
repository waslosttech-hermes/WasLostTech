# WASLOST

Live site: [https://waslost.tech/](https://waslost.tech/)

Production landing page for WASLOST, Tokenized Paradise: a network of intentional places. Tokenomics figures follow WasLost White Paper v1.0 (November 2026). The approved hero opening, wordmark, and scroll-scrubbed fly-through stay in place, along with the WLSN: Nicoya flagship card and the 5D Earth: Madeira partner node.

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
- The gap: a network of intentional places, plus the 1,000 / 500 / 300 / 1 database strip
- Properties: founder cards for WLSN: NICOYA, CR and 5D Earth: Madeira, each with Mission, Thesis, Community, and Raise previews
- Network feed at `/feed`: demo forum, steward streams, and a clipping studio with local $LOST / Stay Time ledger
- How it works: Discover · Book · Own
- $LOST tokenomics: fixed supply, quarterly income split, Stay Credit tiers, and allocation
- 90-day plan and $100,000 seed use of funds
- List Your Space, with a local inquiry draft
- Waitlist / early access, with privacy consent and local-preview feedback
- White Paper v1.0, plus a full reader modal
- Footer with pre-launch risk and disclosure

## Notes on figures and preview states

Figures on the page come from White Paper v1.0 or from owner-provided listing facts: WLSN: Nicoya (Rainforest / Pacific Coast flagship Sanctuary) and 5D Earth: Madeira (reserved partner node near Pinheiro). The page does not invent yields, coordinates, or additional raise math. Private founder figures stay off the public site.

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

White Paper v1.0, *Tokenized Paradise: The Destination Layer for Real-World Assets* (November 2026), remains the source for tokenomics and the White Paper reader. WLSN: Nicoya photography is the uploaded Costa Rica coastal bluff photo. The Madeira card uses an illustrative Laurisilva photograph by Jnvalves from Wikimedia Commons, licensed CC BY-SA 3.0, resized and converted to WebP. It is not a photograph of the reserved parcel. William Vipinchandre’s founder portrait is stored at `public/images/founders/william-vipinchandre.jpg` and receives the same grayscale treatment as M. Robinson’s portrait. If that image fails to load, the card falls back to the WV initials.
