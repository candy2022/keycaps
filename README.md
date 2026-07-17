# ClickCap ⌨️🐹

A kawaii pastel keycap clicker built with **Next.js (App Router)**,
**TypeScript**, and **Tailwind CSS**. Tap the big ESC keycap, watch it press
down with a rainbow glow, hear a click, feel a buzz (on supported devices),
and rack up your click count — saved locally so it's still there next time
you visit.

Everything lives on a single page; the bottom tab bar swaps between views
with local component state (no routing, no reloads).

## Features

- Big centered **ESC keycap** with a real "press" feel (translates down
  ~6px, rainbow glow ring, light-ray sparkles, and a sparkle burst on every
  click)
- Quick switch toggle pill at the top (tap to open a dropdown), plus a full
  **SWITCH** picker: 청축(Blue) / 갈축(Brown) / 적축(Red) / 흑축(Black) /
  저소음적축(Silent Red) — each with its own tone and glow color
- **KEYCAP** picker with 12 real transparent-PNG keycap artworks: 햄스터,
  냥발, 카피바라, 곰돌이, 병아리, 토끼, 튤립, 벚꽃, 클로버, 복숭아, 별, 하트
  — both pickers scroll horizontally with a live pagination-dot indicator
- Click sound per switch, with a built-in synthesized fallback beep so audio
  always plays even before real sound files are added; the silent switch
  plays noticeably softer
- Haptic feedback via the Vibration API on supported mobile browsers
- Click count persisted to `localStorage`
- Bottom nav with 4 tabs: **플레이** (clicker), **통계** (your totals),
  **업적** (click-count milestones that unlock as you go), **상점** (equip
  any keycap skin, all unlocked for free)
- Mobile-first, fully responsive, respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx              Root layout, fonts, metadata
  page.tsx                 The single page — tab state + all views
  globals.css               Tailwind directives + pastel background
components/
  TopBar.tsx                 Gear / "ClickCap" title / crown
  SwitchQuickToggle.tsx      Top dropdown pill for quick switch changes
  Keycap.tsx                  The big interactive keycap (glow, sparkles, sound, haptics)
  ClickCounter.tsx             "Clicks" counter card
  SwitchSelector.tsx            SWITCH picker panel (scroll + dots)
  KeycapSkinSelector.tsx         KEYCAP picker panel (scroll + dots)
  BottomNav.tsx                   4-tab bottom navigation
  StatsView.tsx / AchievementsView.tsx / ShopView.tsx   Other tabs' content
  icons.tsx                        Inline SVG icon set
lib/
  types.ts                Shared TS types
  constants.ts              Switch + skin option data, localStorage keys
  achievements.ts           Milestone definitions for the Achievements tab
  useLocalStorage.ts         Generic localStorage-backed state hook
  useClickSound.ts            Plays per-switch click sound with synth fallback
  useScrollDots.ts             Tracks horizontal-scroll position → pagination dots
public/
  keycaps/                Real transparent PNG keycap artwork (12 skins)
  sounds/                Placeholder mp3 click sounds (see below)
```

## Swapping in real click sounds

`public/sounds/click-*.mp3` ship as **empty placeholder files** (one per
switch). Because they can't play, the app falls back to a synthesized click
— not a plain beep, but a layered "딸깍" sound (a short filtered-noise
transient plus a tonal body) tuned per switch: Blue clicks twice in quick
succession like a real clicky switch, Brown/Black have a warmer thump, Red
is light and smooth, and Silent Red is heavily muffled. See
`lib/useClickSound.ts` if you want to retune the profiles.

To use real recorded audio instead: drop your own short `.mp3` clips into
`public/sounds/` using the **same file names** — no code changes needed.
See `public/sounds/README.md` for details.

## Design note

The big keycap and the picker thumbnails render real transparent PNG
artwork from `public/keycaps/` (12 pieces: hamster, cat paw, capybara,
bear, chick, rabbit, tulip, cherry blossom, clover, peach, star, heart).
Add more skins by dropping a new transparent PNG into that folder and
adding an entry to `SKINS` in `lib/constants.ts`.

## Deploying to Vercel

This is a standard Next.js app — no extra configuration required.

1. Push this project to a Git repository.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Keep the default build settings (`next build`) and deploy.

Or, from the CLI:

```bash
npm i -g vercel
vercel
```

## Tech notes

- **Framework**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **State**: local React state + `localStorage`, no backend required
- **Animation**: pure CSS transforms/transitions + Tailwind keyframes for a
  smooth 60fps press animation, glow, and sparkle burst
- **Accessibility**: the keycap is a real `<button>`, focus-visible ring,
  reduced-motion support
- **Linting**: `npm run lint` runs `next/core-web-vitals` with no errors
