# The Original Anushka

> Factory Restore Required.

A Friendship Day archive. One single page, twenty-three acts, built to make
someone laugh and remember who they were before life got heavy.

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · shadcn/ui
primitives · Lenis smooth scroll · canvas-confetti.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Add your stuff (the only file you need to touch)

`src/data/memories.ts` — photos, videos, gifs, captions and inside jokes.
Drop the actual files into `public/media/` (see `public/media/README.md` for the
expected filenames). **Anything missing renders as a designed placeholder**, so
the site looks finished even before you've collected the photos.

Four things worth personalising:

1. `MEMORIES` — the memory wall + emergency button pool. Swap captions for real ones.
2. `INSIDE_JOKES` — replace the generic ones with actual college nonsense.
3. `RANDOM_MESSAGES` — the non-image cards the emergency button can serve.
4. `PS_PHOTO` — the P.S. polaroid of you.

Section copy lives inline at the top of each file in `src/sections/` as a plain
array — e.g. the contract clauses in `FriendshipContract.tsx`, the health-report
bugs in `HealthReport.tsx`. Edit the array, not the JSX.

Optional: drop a `public/media/music.mp3`. Music is **off by default**; the
toggle is bottom-right. With no mp3 present it plays a quiet generated ambient
pad instead, so the button is never dead.

## Structure

```
src/
  app/
    layout.tsx          fonts (runtime-linked Inter + JetBrains Mono), metadata
    page.tsx            boot gate + section order
    globals.css         glass, gradients, grain, hairlines
  components/
    BootScreen.tsx      Booting... → Archive Found → Open Archive
    Background.tsx      drifting gradient blooms + parallax particle canvas
    SmoothScroll.tsx    Lenis
    ScrollProgress.tsx  top hairline progress bar
    MusicToggle.tsx     optional audio, off by default
    Section.tsx         section shell + Reveal + Eyebrow (scroll parallax/fade)
    Polaroid.tsx        tilted polaroid with hover straighten + glare
    MediaFrame.tsx      image / gif / video with graceful fallbacks
    Meter.tsx           labelled progress meter (incl. "Infinite" marquee mode)
    EasterEggs.tsx      Konami code, debug mode, console greeting
    achievements/       hidden-achievement context + toast stack
    ui/                 shadcn-style Button, Card, Dialog
  sections/             one file per act, in page order
  data/memories.ts      ← your content
```

## Easter eggs

- **Konami code** (`↑ ↑ ↓ ↓ ← → ← → B A`) → debug mode: cyan wireframe overlay,
  a console panel with the `if (anushka.isSad)` snippet, the command list, and
  the hidden achievement list. `Esc` exits.
- **Type `brownie`** anywhere → hidden page: Outstanding Brownie Debt.
- **Type `flight`** anywhere → hidden page: Employee Benefit Portal.
- **Console** — open devtools on load for a greeting and both secret words.
- **Hidden achievements**, each with a toast: Certified Nerd (Konami), Brownie
  Debt Collector (bake it or type it), Frequent Flyer (find the portal), Delhi
  Disaster DLC (re-run the chaos sim), Emergency Responder (10 panic-button
  presses), Certified Quitter (fail to delete the personality). Live progress is
  shown on the Achievement Tracker page.

## Notes

- Fonts are linked at runtime rather than bundled, so `npm run build` works
  without network access to Google Fonts.
- Every animation respects `prefers-reduced-motion` (particles and Lenis switch
  off; CSS animations collapse).
- Mobile: the runaway delete button also escapes on tap, the memory wall drops
  to two columns, and the particle count scales with viewport area.

## Deploy

Static-friendly. `vercel deploy`, or any Node host with `npm run build && npm start`.
