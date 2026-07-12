# Pulse — Analytics that feels alive

A dark-mode SaaS experience built as a front-end showcase. Pulse is a
fictional realtime product-analytics tool; every page is an excuse to
demonstrate layout, animation and form craft.

**Stack:** React 19 · TypeScript · Vite · React Router · Tailwind CSS v4 · Framer Motion · Lucide icons

## Pages

| Route | What it shows |
|-------|---------------|
| `/` | The full landing experience (sections below) |
| `/checkout` | Buying flow: plan picker + billing toggle synced to an order summary with VAT, live-rendering card preview, formatted card/expiry inputs with Luhn validation, fake processing state, animated success screen. Clearly labelled demo — nothing leaves the browser. |
| `/signup` | Split-layout auth page with live password strength meter and animated success state |
| `/signin` | Matching sign-in with validation and loading state |

Pricing cards deep-link into the checkout with the chosen plan and billing
period as URL params (`/checkout?plan=pro&billing=yearly`).

## Landing sections

| Section | Technique |
|---------|-----------|
| Hero | Canvas aurora (3 drifting radial blobs + dot grid), word-by-word headline reveal, parallax dashboard mockup with a live canvas line chart |
| Navbar | Floating pill, hides on scroll down / returns on scroll up, blur backdrop, animated mobile menu |
| Logo strip | Infinite CSS marquee with masked edges, pauses on hover |
| Bento grid | 6 feature cards with cursor-tracked glow; each card has a live mini-visualisation (streaming event log, animated funnel bars, spring toggles, pulsing world dots, count-up uptime) |
| How it works | 300vh pinned section — vertical scroll drives the card track horizontally via `useScroll` + `useTransform`, with a progress rail |
| Stats band | Ease-out count-up numbers triggered by `useInView` |
| Testimonials | Auto-scrolling vertical columns (up/down), masked edges, pause on hover |
| Pricing | Spring toggle morphs monthly/yearly prices with enter/exit animation |
| Footer | Giant outlined wordmark, classic link columns |
| Global | Custom cursor glow (fine pointers only), scroll progress bar, scroll-triggered reveals everywhere |

## Accessibility & performance

- `prefers-reduced-motion` respected globally: canvases freeze, the pinned
  horizontal section falls back to a plain grid, count-ups jump to final values
- Animations stick to `transform`/`opacity`; canvases cap devicePixelRatio at 2
- Semantic landmarks, aria labels on icon buttons, visible focus rings,
  44px touch targets
- No chart library — the live charts are ~80 lines of raw canvas each

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy (Vercel)

```bash
# from this folder
npx vercel       # accept defaults — Vite is auto-detected
```

Or push to GitHub and import the repo at vercel.com — no config needed.

## Resume bullets (pick 2–3)

- Built and deployed an animated multi-page SaaS experience (landing, checkout,
  auth) in React 19 + TypeScript with Tailwind CSS and Framer Motion, including
  a scroll-driven pinned horizontal section, cursor-tracked bento grid and
  three custom requestAnimationFrame canvas visualisations
- Implemented a polished checkout flow with live card preview, input
  auto-formatting, Luhn card validation and animated order summary, plus auth
  pages with a realtime password strength meter
- Implemented full `prefers-reduced-motion` fallbacks, semantic landmarks and
  keyboard-visible focus states while keeping all animation on
  transform/opacity for 60fps scrolling
- Shipped a 117KB-gzip production bundle with zero runtime errors and
  responsive layouts from 375px to 1600px

---

Concept project — designed & built by Saiyed (Sam) Madni.
