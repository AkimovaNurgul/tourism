# GoKyrgyz

Premium, cinematic, dark-first tourism UI concept for Kyrgyzstan—built with React + Vite + TypeScript + Tailwind (v4).

## Run locally

```bash
npm install
npm run dev
```

## Design language (implemented)

- **Dark-first** near-black backgrounds, high-contrast white text
- **Cinematic hero** with full-bleed media + soft gradient overlays
- **Rounded cards** with large radii (20–28px) + subtle borders
- **Horizontal carousels** for discovery (scroll-snap + minimal controls)
- **Floating controls** (pill chips + circular buttons)
- **Premium motion** (slow, smooth transitions; respects reduced motion)

## Structure

- `src/pages/Home.tsx`: Inspire → Explore → Plan → Engage flow
- `src/components/*`: reusable UI blocks (Hero, Carousel, MediaCard, PlannerModule, Header, Footer)
- `src/content/home.ts`: destination + experience content
