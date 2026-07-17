# 🐹 ClickCap ⌨️
A cute mechanical keycap clicker web app.

## Play Online

👉 **[Click Here to Play](https://keycaps-peach.vercel.app/)**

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



## Tech notes

- **Framework**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **State**: local React state + `localStorage`, no backend required
- **Animation**: pure CSS transforms/transitions + Tailwind keyframes for a
  smooth 60fps press animation, glow, and sparkle burst
- **Accessibility**: the keycap is a real `<button>`, focus-visible ring,
  reduced-motion support
- **Linting**: `npm run lint` runs `next/core-web-vitals` with no errors
