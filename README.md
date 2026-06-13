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
- Premium project cards with 3D tilt and download confirmation modal
- Freelancing service grid with animated counters
- Certification glow cards with actions
- Resume preview with ripple download action + modal
- Animated contact form (floating labels, loader, success state)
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

## Netlify Deployment

### Option A: Netlify CLI

1. Install CLI:
   `npm.cmd install -g netlify-cli`
2. Login:
   `netlify login`
3. Deploy production:
   `netlify deploy --build --prod`

Build command: `npm run build`
Publish directory: `dist`

### Option B: Netlify UI

1. Push this folder to GitHub.
2. In Netlify, choose **Add new site > Import from Git**.
3. Build command: `npm run build`
4. Publish directory: `dist`

`public/_redirects` is already included for React Router:

```text
/* /index.html 200
```
