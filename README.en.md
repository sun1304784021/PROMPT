# prmpt — Archive Collection Landing

[中文](README.md)

A full-screen, scroll-driven fashion archive landing page featuring a dual-video hero, scattered gallery grid, and outro sequence.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- GSAP 3.15 + ScrollTrigger
- Motion (Framer Motion) 12

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

GitHub Actions deploys automatically on every push to `master`.

### First-time setup

1. Open the repo: **Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. After pushing this config, check the **Actions** tab for a successful Deploy run
4. Site URL:

```
https://sun1304784021.github.io/PROMPT/
```

### Local build

```bash
npm run build
```

Output is in `dist/`. The Vite `base: '/PROMPT/'` must match the repository name.

## Page Structure

### Hero Phase (first 100vh)

- Dual-video background: cursor-scrubbed on desktop with a center dead zone; alternating autoplay on touch devices
- Custom cursor on desktop (`mix-blend-mode: exclusion`)
- Staggered entry for logo, caption, navigation, and product info
- Black panel slides up over the video on scroll

### Gallery Phase

- Scattered grid of 10 archive images on a black panel
- Cards scale in/out as they enter and leave the viewport
- White overlay fades in at the end with a "View" CTA and footer

## Configurable Parameters

| File | Description |
|------|-------------|
| `src/config/motion.ts` | Entry animations, scroll scaling, video dead zone, symbol throttle |
| `src/config/assets.ts` | Video and gallery image URLs |
| `src/config/copy.ts` | Page copy (Chinese) |

### Key fields in `motion.ts`

- `MOTION`: entry duration, easing curve, layer delays
- `SCROLL`: card enter/exit scale ranges, outro progress denominator
- `VIDEO`: cursor dead zone min pixels and width ratio
- `SYMBOL`: circle symbol randomization throttle (ms)

## Responsive Breakpoints

| Tier | Width |
|------|-------|
| Mobile | < 640px |
| Tablet | 640px – 1024px |
| Desktop | ≥ 1024px |

## Project Structure

```
src/
├── components/     # UI components (Hero, Gallery, Outro)
├── config/         # Motion params, assets, copy
├── hooks/          # Scroll driver, viewport detection
└── lib/            # Gallery layout algorithm
```

## License

MIT
