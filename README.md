# NEXUS — Immersive 3D Landing Page

A high-performance, visually striking 3D landing page built to showcase expertise in modern 3D web development.

## Live Demo

> Deployed on Vercel — [link to be added after deployment]

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | App Router, SSR/SSG, SEO optimization |
| **React Three Fiber** | Declarative Three.js in React |
| **@react-three/drei** | Pre-built 3D helpers (materials, controls, effects) |
| **@react-three/postprocessing** | Bloom, chromatic aberration, visual effects |
| **Framer Motion** | Scroll-triggered UI animations |
| **Tailwind CSS** | Utility-first styling with custom design tokens |
| **TypeScript** | Full type safety |

## 3D Features

- **Morphing Blob** — Organic sphere with `MeshDistortMaterial` noise displacement, reacting to mouse position
- **Orbital Particle Rings** — Three concentric rings of glowing particles orbiting at different speeds and angles
- **Floating Wireframe Shapes** — Polyhedra scattered in 3D space with transparency and emissive glow
- **Interactive Torus Knot** — Glass-like transmission material with iridescence, user-controllable via OrbitControls
- **Data Node Cloud** — Spherical distribution of glowing points orbiting the showcase model
- **Persistent Star Field** — Full-page particle background with depth-based fade
- **Post-Processing Pipeline** — Bloom and chromatic aberration for cinematic quality

## Design Approach

- **Dark aesthetic** with cyan/purple accent palette for a futuristic feel
- **Glassmorphism cards** with subtle borders and backdrop blur
- **Scroll-reveal animations** using Framer Motion's `useInView`
- **Fully responsive** — adapted for mobile, tablet, and desktop
- **SEO-optimized** — semantic HTML, proper heading hierarchy, OpenGraph metadata
- **Performance-conscious** — dynamic imports with `ssr: false` for 3D components, optimized DPR, efficient geometries

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy instantly on Vercel:

```bash
npx vercel
```

Or connect the GitHub repo to Vercel for automatic deployments.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Tailwind + custom utilities
├── components/
│   ├── Navbar.tsx           # Responsive navigation with glass effect
│   ├── Hero.tsx             # Hero section with 3D scene overlay
│   ├── Features.tsx         # Feature cards with inline 3D shapes
│   ├── Showcase.tsx         # Interactive 3D showcase section
│   ├── Contact.tsx          # Contact form with info cards
│   ├── Footer.tsx           # Footer with link groups
│   └── three/
│       ├── BackgroundCanvas.tsx  # Persistent star/particle background
│       ├── HeroScene.tsx         # Main hero 3D scene
│       ├── ShowcaseScene.tsx     # Interactive torus knot showcase
│       └── FeatureShape.tsx      # Individual 3D shapes for features
```
