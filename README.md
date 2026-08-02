# The Gathering Light — Nikah Invitation

An original, luxury Islamic Nikah invitation experience built as a single
scrollable, six-section journey. See `ARCHITECTURE.md` for the full research
and design blueprint this project implements.

## Screens
1. **Luxury Hero** — ambient lattice + headline
2. **Islamic Introduction** — Bismillah, verse, translation
3. **Envelope Opening** — tap-to-open interactive seal
4. **Invitation Card** — couple names, family, date
5. **Venue** — map + directions
6. **Countdown** — live timer + add-to-calendar

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start   # production server
```

## Customizing for your event

Everything specific to your couple/event lives in **one file**:

```
lib/config.ts
```

Edit names, credentials, parents, the Nikah date/time (ISO string — the
countdown reads this directly), venue name/address, the Google Maps embed
URL, and the site's SEO metadata there. No other file needs to change.

## Replacing placeholder assets

| File | Replace with |
|---|---|
| `public/audio/nasheed.mp3` | A real, licensed nasheed/instrumental track (see `public/audio/README.txt`) |
| `public/og-image.png` | A real 1200×630 share-preview image |
| `public/favicon.ico` | Your own favicon |
| `lib/config.ts` → `venue.mapEmbedSrc` | A real Google Maps Embed API URL with your own API key |

## Tech stack

- **Next.js 15** (App Router, TypeScript, strict mode)
- **Tailwind CSS** — custom token theme (`tailwind.config.ts`)
- **Framer Motion** — scroll-linked and entrance animation
- **GSAP** — the signature lattice stroke-draw animation
- **Howler.js** — background audio, lazy-loaded on first interaction
- **react-icons** — map pin, mute, calendar, directions icons

## Accessibility

- Reduced-motion is fully respected (`prefers-reduced-motion`), both in
  `app/globals.css` and inside the `Lattice` component itself.
- All text (including Arabic) is real, selectable text — never baked into
  an image.
- Countdown uses `aria-live="polite"` so screen readers announce changes
  sensibly instead of every second.
- Every interactive element is a real, keyboard-reachable `<button>`/`<a>`
  with a visible brass focus ring.

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Or push this repository to GitHub and import it at vercel.com/new — zero
extra configuration is required beyond setting `lib/config.ts` for your
event. `vercel.json` adds long-term caching headers for static audio/SVG
assets.

## Project structure

See `ARCHITECTURE.md`, Part F, for the full annotated folder structure and
Part G–M for the animation, accessibility, SEO, and performance plans this
implementation follows.
