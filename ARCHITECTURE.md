# Islamic Nikah Invitation — Deep Research & Architecture Blueprint

---

## PART A — DEEP RESEARCH OF THE REFERENCE SITE

### Screen 1 — Luxury Hero
**What it is:** Black background, floating gold particles, a two-line serif headline ("Together, let's celebrate / a love that defies gravity"), a script sub-line, an "ADD TO CALENDAR" pill button.

- **Why it exists:** The hero is the handshake. Before any name or date is shown, it sets a *tone* — opulence, restraint, anticipation. It buys the visitor's attention for the next 60–90 seconds.
- **Emotion created:** Awe and quiet excitement. Black + gold reads as "formal event, do not scroll past this casually."
- **Interaction:** Passive on load (particles drift), single explicit CTA (calendar) is the only action offered — deliberately not "scroll down," which keeps the first frame feeling complete.
- **What makes it premium:** Negative space. Roughly 70% of the frame is empty black — luxury design consistently under-fills the frame. The gold is used as *line weight*, not fill.
- **What could improve:** The calendar CTA competes with the primary journey (view invite); it's an exit ramp placed before the story starts. Contrast on the italic gold "that defies gravity" against black is borderline for accessibility (WCAG AA fails at this weight/size).

### Screen 2 — Islamic Introduction / Venue Teaser
**What it is:** A location pin icon, venue name in gold script, address in two lines, "TAP TO CONTINUE."

- **Why it exists:** Establishes *place* early — grounding the fantasy of Screen 1 in a real mosque, a real district. It also re-uses the "tap to continue" pattern, teaching the gesture vocabulary of the site.
- **Emotion:** Anchoring/trust — "this is a real, specific event," which matters for an invitation (as opposed to a generic template).
- **Interaction:** Single tap-through, no scroll. This is a *modal-like* full-viewport step, not a scrollable section — signals "sequence," not "page."
- **Premium cues:** Consistent icon-weight line art (matches the gold hairlines from Screen 1), generous vertical rhythm between icon → name → address → CTA.
- **Improvement:** No map, no "get directions" — a missed functional moment. Venue info this early (before the couple is even named) may also be mis-sequenced for first-time viewers.

### Screen 3 — Bride Reveal (Card, cream background)
**What it is:** First background inversion — cream/ivory instead of black. Bride's name in gold script, credentials (B.Sc., M.Sc.), title "Aalima," father's name, date/time, "TAP TO CONTINUE."

- **Why it exists:** The tonal *inversion* (black→ivory) marks a structural turn: we've moved from "atmosphere" to "document" — this now reads like the actual printed invitation card the family would send.
- **Emotion:** Warmth, formality, respect (naming the father, listing credentials is a South Indian Muslim invitation convention — signals family pride and social standing).
- **Interaction:** Same tap-through pattern — consistency reduces cognitive load three screens in.
- **Premium cues:** A vertical gold rule under the name acts as a formal "seal of importance" divider, echoing engraved invitation card stock.
- **Improvement:** Bride is shown before the couple is shown together — could feel disjointed on first viewing without knowing this is a two-part reveal building to Screen 4.

### Screen 4 — Combined Names / Bismillah Card
**What it is:** Arabic Bismillah calligraphy, English translation, a Qur'an citation, both names stacked with an ampersand, credentials for both, date/time.

- **Why it exists:** This is the *thesis screen* — the actual Nikah announcement, religiously framed. Everything before it was pre-roll; this is the payload.
- **Emotion:** Reverence. Opening with scripture before the names reframes the whole event as a spiritual union, not a party.
- **Interaction:** Scrollable card (partially cut at the bottom in the capture) — first hint that some screens *do* scroll, not just tap.
- **Premium cues:** Symmetry — Arabic centered at top, mirrored spacing for both names, identical typographic treatment for bride and groom (equal visual weight is a considerate, deliberate choice).
- **Improvement:** Mixing "tap to continue" elsewhere and scroll here without a visual affordance (no scroll chevron) risks users missing content below the fold.

### Screen 5 — Cinematic Statement ("With the blessings of our families…")
**What it is:** Full formal invitation sentence, both names large, a poetic line ("Two souls, one beautiful destiny"), "TAP TO CONTINUE," on a photographic dark background.

- **Why it exists:** This is the emotional climax before the closing screens — a cinematic "poster" moment, shareable as a single image.
- **Emotion:** Romance, grandeur.
- **Interaction:** Tap-through again.
- **Premium cues:** Photographic background blurred/dimmed under gold type keeps text legible while adding depth (parallax-ready).
- **Improvement:** By now the names have been shown three times (Screens 3, 4, 5) — repetition without new information can dilute impact; each repeat should add something (first: bride alone, then: couple + scripture, then: couple + poetry — the reference *does* vary the framing, which is correct, but the visual layout barely changes).

### Screen 6 — Portrait / Closing CTA
**What it is:** Split-image editorial photo (groom left, bride right, car, veil), large script line "Two hearts, one destiny…," "TAP TO CONTINUE."

- **Why it exists:** A human, photographic close — after four screens of typography and pattern, real photography lands harder because it's been withheld.
- **Emotion:** Personal, intimate, aspirational (luxury car, styled fashion signal social status — consistent with the credential-listing convention).
- **Interaction:** Final tap, presumably leads to full site (RSVP, gallery, countdown — not captured here).
- **Premium cues:** Photography held back until the emotional peak is a classic "reveal economy" — never show your best asset first.
- **Improvement:** Split-diptych with a hard seam in the middle reads slightly like two separate stock photos rather than a couple; a shared light source/color grade across both halves would sell the "one destiny" line harder.

### Cross-Screen Findings

| Dimension | Observation |
|---|---|
| **User Journey** | Strictly linear, tap-gated (like a story format) — no navigation chrome, no back button visible, one path only. |
| **UI/UX** | Extremely minimal chrome: a single mute/unmute icon persists top-right across every screen — the only permanent UI element, which correctly signals "this is a cinematic experience with sound," not a normal webpage. |
| **Storytelling** | Atmosphere → Place → Bride → Sacred Union → Poetic Climax → Human Portrait. A five-act structure compressed into six screens. |
| **Motion Design** | Implied: particle drift, text fade/rise-in, background pans (Ken Burns) — none of this is visible in static captures but is inferable from the genre and the "gravity" copy. |
| **Typography** | Two-family system: a formal script/calligraphic display face (names, headlines) + a small-caps serif or sans for credentials/body. Arabic calligraphy is a real font, not an image, in Screen 4/5. |
| **Color Psychology** | Black = solemnity/premium/night sky (mirrors the wedding night, stars). Gold = sanctity, wealth, light. Ivory (Screen 3) = paper, tradition, the physical invitation card. |
| **Layout System** | Centered single-column, full-viewport sections, generous top/bottom padding, no grid complexity — appropriate for a mobile-first, story-consumed format. |
| **Component Hierarchy** | Icon/ornament → Eyebrow line → Display headline → Supporting line → CTA. Repeats with variation across every screen — a disciplined, reusable pattern. |
| **White Space** | Aggressive — content occupies the vertical center third of most screens; this is what reads as "expensive" versus a template that fills every pixel. |
| **Visual Balance** | Symmetric, center-anchored throughout; the only asymmetry is the Screen 6 diptych, used deliberately for its one dramatic beat. |
| **Animation Timing** | Inferred to be slow (800ms–1200ms eases) given the genre — luxury invitations avoid snappy/bouncy easing, which reads as "consumer app" rather than "ceremony." |
| **Transition Flow** | Full-screen swap on tap, not scroll-jacking — lower risk of motion sickness, simpler to build, but also less "cinematic continuity" than a morph transition. |
| **Performance** | Photographic screens (5, 6) are the heaviest; particle backgrounds (1) can be CPU-costly if done with DOM elements instead of canvas/WebGL. |
| **Mobile Experience** | Clearly the primary target — vertical full-bleed cards are a mobile-native pattern (this is WhatsApp-shared, not desktop-browsed). |
| **Desktop Experience** | Weakest link — the captures show a mobile frame centered in a black desktop letterbox, i.e., no real desktop layout was designed; this is a gap our new build should close. |

---

## PART B — NEW CONCEPT: "The Gathering Light"

We are not reusing this palette, this type system, this structure, or this asset style. The new concept below is built from different first principles.

### Concept statement
Where the reference uses **black-and-gold spectacle**, our concept uses **geometric assembly** — the idea that a Nikah is two families' patterns interlocking into one. The signature visual motif is an **eight-point khatam star lattice** (a real, traditional Islamic geometric motif, not a copied asset) that we draw and animate ourselves with SVG paths: it starts scattered, and across the six screens it *assembles itself*, completing fully only on the Countdown screen — literally counting down to the moment the pattern (and the couple) become whole.

### Design Token Plan

**Color — "Emerald & Brass" (deliberately not black/gold-only, not cream/terracotta):**
| Token | Hex | Role |
|---|---|---|
| `--ink` | `#0C1A16` | Primary dark background (deep emerald-black, not pure black) |
| `--emerald` | `#1E4638` | Secondary surface, card backs, mid-tone panels |
| `--brass` | `#B8935A` | Primary accent — line art, type accents, the lattice |
| `--ivory` | `#F3EDE0` | Card/document surface (Invitation Card screen only) |
| `--plum` | `#5B2A4D` | Rare accent — used only for the wax-seal moment on Envelope Opening |
| `--mist` | `#7FA391` | Muted sage-green for secondary text on dark surfaces |

**Typography — a deliberate, non-default pairing:**
- **Display (Latin):** *Fraunces* (variable, optical size + italic) — a warm, high-contrast serif with real character, used for names and headlines. Not Playfair, not Cormorant.
- **Arabic / calligraphic:** *Amiri* — a genuine, well-hinted Arabic typeface for Bismillah and Qur'anic citation, real text (accessible, selectable, screen-reader friendly), never an image.
- **UI / body / labels:** *Manrope* — a geometric grotesque, used in small-caps tracked-out letterforms for eyebrows, credentials, and venue text, echoing the geometric lattice motif in letterform.

**Layout concept (ASCII):**
```
Hero:          Intro:            Envelope:
┌─────────┐    ┌─────────┐       ┌─────────┐
│  · · ·  │    │         │       │  ┌───┐  │
│ [star   │    │  ٱلله    │       │  │ ✦ │  │  <- lattice seal
│ forming]│    │  verse   │       │  └───┘  │     splits open
│  Names  │    │  eyebrow │       │ tap to  │
│ [enter] │    │ [continue]│      │  open   │
└─────────┘    └─────────┘       └─────────┘

Invitation Card:   Venue:              Countdown:
┌─────────┐        ┌─────────┐         ┌─────────┐
│ ivory   │        │  map    │         │ full    │
│ card,   │        │  pin +  │         │ lattice │
│ brass   │        │  address│         │ + DD:HH │
│ border  │        │  + CTA  │         │ :MM:SS  │
└─────────┘        └─────────┘         └─────────┘
```

**Signature element:** The **assembling khatam lattice** — one SVG component, `<Lattice progress={0..1} />`, reused across all six screens at different `progress` values (Hero: 15%, Intro: 30%, Envelope: 55% then splits, Card: 70% as a border frame, Venue: 85% as a map-pin halo, Countdown: 100%, fully formed, gently rotating). One motif, six meanings — this is the "spend your boldness in one place" move.

---

## PART C — INFORMATION ARCHITECTURE

```
/ (single-page experience, six sequential sections)
 ├─ Section 1  #hero          — Luxury Hero
 ├─ Section 2  #intro         — Islamic Introduction (Bismillah + verse)
 ├─ Section 3  #envelope      — Envelope Opening (interactive seal)
 ├─ Section 4  #invitation    — Invitation Card (names, family, date)
 ├─ Section 5  #venue         — Venue (map, address, directions CTA)
 └─ Section 6  #countdown     — Countdown (live timer to Nikah moment)
```

No router pages beyond `/` — this stays a single scrollable/tap-gated experience (target: finishes in 60–120s), matching the brief's "no extra screens" constraint. `/robots.txt` and `/sitemap.xml` still generated for the one public URL.

## PART D — UX FLOW

1. Landing → Hero auto-plays a 1.5s lattice-assembly + headline fade-in. Mute toggle persistent top-right (matches the one proven pattern worth keeping — it's a UX device, not a copied asset).
2. User taps **Begin** (Hero) → smooth-scroll/section-snap to Intro.
3. Intro auto-plays Bismillah calligraphy stroke-on animation → **Continue**.
4. Envelope: user must **tap the wax seal** to unfold it — the one moment of direct manipulation in the flow (the reference's weakest point was that every "continue" felt the same; we make exactly one screen require a real gesture, for memorability).
5. Invitation Card slides up from the opened envelope → auto-reveals names with stagger → **Continue** (or user scrolls).
6. Venue → static styled map + "Get Directions" (opens Google Maps intent) + address.
7. Countdown → lattice completes, live DD:HH:MM:SS ticks down to the Nikah datetime, "Add to Calendar" CTA lives here (moved from Hero in the reference, since it's an action better placed at the journey's end, not its start).

## PART E — COMPONENT TREE

```
<RootLayout>
 └─ <AudioProvider>                      (Howler.js context)
     └─ <Home>
         ├─ <SoundToggle />              (fixed, persistent)
         ├─ <ScrollProgress />           (thin brass rail, left edge)
         ├─ <SectionHero id="hero">
         │    └─ <Lattice progress=.15 />
         ├─ <SectionIntro id="intro">
         │    ├─ <Lattice progress=.30 />
         │    └─ <ArabicVerse />
         ├─ <SectionEnvelope id="envelope">
         │    ├─ <Lattice progress=.55 variant="seal" />
         │    └─ <EnvelopeFlap />
         ├─ <SectionInvitation id="invitation">
         │    ├─ <Lattice progress=.70 variant="frame" />
         │    ├─ <CoupleNames />
         │    └─ <FamilyLine />
         ├─ <SectionVenue id="venue">
         │    ├─ <Lattice progress=.85 variant="pin-halo" />
         │    ├─ <VenueMap />
         │    └─ <DirectionsButton />
         └─ <SectionCountdown id="countdown">
              ├─ <Lattice progress={1} spin />
              ├─ <CountdownTimer target={NIKAH_DATETIME} />
              └─ <AddToCalendarButton />
```

## PART F — FOLDER STRUCTURE

```
nikah-invitation/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ robots.ts
│  └─ sitemap.ts
├─ components/
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ IslamicIntro.tsx
│  │  ├─ Envelope.tsx
│  │  ├─ InvitationCard.tsx
│  │  ├─ Venue.tsx
│  │  └─ Countdown.tsx
│  ├─ ui/
│  │  ├─ Lattice.tsx
│  │  ├─ SoundToggle.tsx
│  │  ├─ ScrollProgress.tsx
│  │  └─ Button.tsx
│  └─ providers/
│     └─ AudioProvider.tsx
├─ hooks/
│  ├─ useCountdown.ts
│  └─ useSectionInView.ts
├─ lib/
│  ├─ config.ts        (event data — names, date, venue — single source of truth)
│  └─ utils.ts
├─ public/
│  ├─ favicon.ico
│  ├─ audio/nasheed.mp3   (placeholder)
│  └─ og-image.png        (placeholder)
├─ next.config.js
├─ tailwind.config.ts
├─ tsconfig.json
├─ package.json
├─ vercel.json
└─ README.md
```

## PART G — ANIMATION PLAN

| Moment | Tool | Behavior | Timing/Easing |
|---|---|---|---|
| Lattice assembly (per section) | GSAP (`DrawSVGPlugin`-free, using stroke-dashoffset) | Path segments draw in, staggered by radial angle | 1.2s, `power2.out`, 0.04s stagger |
| Section headline reveal | Framer Motion | `opacity 0→1`, `y 16→0` | 0.6s, `cubic-bezier(.22,1,.36,1)` |
| Envelope seal split | GSAP timeline | Seal halves rotate outward on tap, flap folds down | 0.9s total, `power3.inOut` |
| Card slide-up from envelope | Framer Motion `layoutId` shared transition | Envelope → Card morph | 0.7s |
| Scroll-linked lattice progress | Framer Motion `useScroll` + `useTransform` | Lattice completeness tied to overall scroll % | driven, not timed |
| Countdown digit change | CSS + Framer Motion `AnimatePresence` | Digit flips (odometer-style) | 0.3s per tick |
| Reduced motion | `prefers-reduced-motion` media query | All of the above collapse to opacity-only fades, lattice renders static at final progress | n/a |

## PART H — MOTION GUIDELINES
- No motion under 200ms (reads as jittery) and none over 1.4s (reads as sluggish) — ceremony pacing sits between "instant" and "cinematic."
- Every animation is triggered by *arrival* (scroll-into-view / tap), never by idle looping, except the lattice's slow ambient rotation on Countdown only (2° drift over 20s) and gentle particle drift behind Hero (canvas, 3–5 CPU-cheap layers).
- Stagger children, never parents-then-children-then-grandchildren more than two levels deep.

## PART I — MOBILE / DESKTOP GUIDELINES
**Mobile (primary, 375–430px):** full-bleed single column, section-snap scrolling (`scroll-snap-type: y mandatory`), tap targets ≥44px, lattice simplified to fewer path nodes for GPU cost.
**Desktop (≥1024px):** unlike the reference (which just letterboxed mobile), we design a true desktop layout — content column capped at 640px, centered, with the lattice motif extending full-bleed into the surrounding negative space as ambient background art rather than being cropped away.

## PART J — ACCESSIBILITY
- All Arabic and English text is real, selectable, screen-reader-readable text — never baked into images.
- Color contrast: brass-on-ink and ink-on-ivory both checked to WCAG AA (4.5:1) for body text; large display type held to AA-large (3:1) minimum.
- `prefers-reduced-motion` fully respected (see Part G).
- Every interactive element (seal, continue buttons, mute toggle, directions, calendar) is a real `<button>`/`<a>`, keyboard-reachable, with visible focus rings in brass.
- `aria-live="polite"` region for the live countdown so assistive tech announces meaningful changes without spamming every second.

## PART K — SEO
- `generateMetadata` with couple names, date, and OG image (`og-image.png` placeholder, 1200×630).
- `sitemap.ts` and `robots.ts` generated per Next.js 15 conventions.
- Structured data: `Event` JSON-LD (name, startDate, location) so link previews in WhatsApp/Telegram show a rich card.

## PART L — PERFORMANCE PLAN
- Hero particles on `<canvas>`, not hundreds of DOM nodes.
- Lattice is a single inline SVG re-used via one component, `will-change: transform` only while animating, removed after.
- Images (map static image, OG image) served via `next/image`, `priority` only on the Hero background.
- Audio lazy-loaded via Howler only after first user interaction (autoplay policies + performance).
- Target Lighthouse: Performance ≥90 mobile, CLS ~0, LCP < 2.0s on Hero.

## PART M — TECHNICAL ARCHITECTURE
- **Framework:** Next.js 15, App Router, TypeScript strict mode.
- **Styling:** Tailwind CSS with a custom token theme (colors/fonts from Part B wired into `tailwind.config.ts`), no default Tailwind palette left reachable.
- **Animation:** Framer Motion for React-driven transitions/scroll transforms; GSAP for fine-grained SVG stroke choreography (the lattice) — each tool used for what it's better at, not overlapping.
- **Audio:** Howler.js behind a small `AudioProvider` context; a single toggle controls a looping nasheed/instrumental track.
- **Icons:** `react-icons` (`Fi`/`Pi` sets) for map pin, mute icon, calendar icon — no icon images.
- **State:** Local component state + one small context for audio; no global store needed for a six-section static experience.
- **Data:** All event-specific content (names, date, venue, credentials) centralized in `lib/config.ts` so the whole site is re-themeable for any couple by editing one file.
- **Deployment:** Vercel, zero-config for Next.js 15; `vercel.json` included for header/cache tuning of static assets.

---

*End of Phase 1 blueprint. Phase 2 implements this exactly — no code was written above.*
