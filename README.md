# Shaharukh Portfolio Premium

Ultra-premium animated developer portfolio built with:

- React (Vite)
- Tailwind CSS
- Framer Motion
- React Router
- React Icons
- Three.js

## Features

- Dark cinematic theme with glassmorphism and neon accents
- Black & white world map background overlay (`opacity: 0.07`)
- Subtle Three.js animated particle + light background
- Smooth route/page transitions with Framer Motion
- Smooth scrolling and section snapping
- Cinematic hero split layout with typewriter text
- 3D orbit skill system with tooltip + Wikipedia links
- Animated experience timeline
- Premium project cards with 3D tilt and Live Demo / GitHub actions
- Freelancing service grid with animated counters
- Certification glow cards with actions
- Resume preview with ripple download action + modal
- Animated contact form (floating labels, validation, email-client handoff)
- Custom cursor and top scroll progress bar
- SEO-friendly meta tags

## Project Structure

```text
src/
  components/
    effects/
    layout/
    sections/
    ui/
  data/
  hooks/
  pages/
  utils/
```

## Setup

1. Open terminal in project folder:
   `C:\Users\ShahrukhKhan\Desktop\shaharukh-portfolio-premium`
2. Install dependencies:
   `npm.cmd install`
3. Start dev server:
   `npm.cmd run dev`
4. Build production bundle:
   `npm.cmd run build`
5. Preview production build:
   `npm.cmd run preview`

## Vercel Deployment

The project is linked to the existing Vercel project
`shaharukh-khan-premium-portfolio` and deploys from
`https://github.com/Rkshah123/My-portfolio-` (branch `main`).

1. Push changes to `main`.
2. Vercel builds with `npm run build` and serves `dist`.
3. Production URL: `https://shaharukh-khan-premium-portfolio.vercel.app/`

`vercel.json` rewrites all routes to the SPA entry point. No environment
variables are required.

