# Abhinex — Where Technology Meets Simplicity & Trust

An immersive 3D landing page built for Abhinex, showcasing **10+ distinct 3D techniques** that embody the company's philosophy of human-centered, simple, and trustworthy technology.

## Live Demo

> Deployed on Vercel — [link to be added]

## 3D Techniques Demonstrated

| # | Technique | Location | Technology |
|---|---|---|---|
| 1 | **3D Mouse Parallax Tracking** | Entire page | CSS transforms + React Context |
| 2 | **3D Text Depth Layering** | Hero section | CSS `translateZ` + `perspective` |
| 3 | **3D Scroll Z-Reveal** | Philosophy, Promise, Contact | Framer Motion + CSS perspective |
| 4 | **3D Perspective Tilt Cards** | Differentiators | CSS `rotateX/Y` on mouse move |
| 5 | **3D Floating Word Sphere** | Philosophy section | DOM manipulation + sphere projection |
| 6 | **Canvas 2D Rotating Globe** | Vision section | Canvas 2D + spherical geometry |
| 7 | **3D Character Wave Animation** | Promise section | Per-character `rotateX` with stagger |
| 8 | **3D Perspective Grid Floor** | Hero background | CSS perspective transform on grid |
| 9 | **3D Mouse Cursor Glow** | Entire page (desktop) | CSS radial-gradient follows cursor |
| 10 | **3D Card Light Reflection** | Differentiators | Dynamic `radial-gradient` on hover |
| 11 | **WebGL Particle Field** | Hero background | React Three Fiber + Three.js |
| 12 | **3D Form Tilt** | Contact section | CSS perspective on mouse position |

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | App Router, SSR/SSG, SEO optimization |
| **React Three Fiber** | WebGL 3D scenes (with graceful fallback) |
| **@react-three/drei** | View system for single WebGL context |
| **Framer Motion** | Scroll-triggered animations, entry transitions |
| **Canvas 2D API** | Globe visualization (no WebGL dependency) |
| **CSS 3D Transforms** | Text parallax, card tilts, perspective effects |
| **Tailwind CSS** | Utility-first styling with custom design tokens |
| **TypeScript** | Full type safety |

## Architecture Highlights

- **Single WebGL Context** — Uses drei's `View` + `View.Port` pattern to share one WebGL renderer across all 3D scenes, preventing context exhaustion
- **WebGL Detection** — Graceful fallback to CSS animations when WebGL is unavailable
- **Hybrid 3D Approach** — Combines WebGL, Canvas 2D, and CSS 3D transforms for maximum compatibility and visual impact
- **Mouse-Driven Interactivity** — RAF-throttled mouse tracking context provides smooth 3D parallax across every section
- **Performance-First** — Direct DOM manipulation for word sphere, optimized Canvas 2D for globe, CSS transitions for smooth transforms

## Design Philosophy

The page reflects Abhinex's core values:
- **Human-Centered** — Every 3D effect serves a purpose (the globe shows global reach, the word sphere shows values, tilt cards invite exploration)
- **Simplicity** — Clean dark aesthetic, focused typography, no visual noise
- **Trust** — Blue/violet/amber palette conveys professionalism and warmth
- **Innovation** — 12 distinct 3D techniques demonstrate technical mastery

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

```bash
npx vercel
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout + Abhinex metadata
│   ├── page.tsx                # Page composition with MouseProvider
│   └── globals.css             # Tailwind + 3D CSS utilities
├── components/
│   ├── MouseTracker.tsx        # Mouse context + cursor glow
│   ├── Navbar.tsx              # Abhinex navigation
│   ├── Hero.tsx                # 3D parallax text + perspective grid
│   ├── Philosophy.tsx          # 3D word sphere + scroll reveal
│   ├── Differentiators.tsx     # 3D tilt cards + light reflection
│   ├── Vision.tsx              # Canvas 2D globe
│   ├── Promise.tsx             # 3D text assembly + character wave
│   ├── Contact.tsx             # 3D form tilt + info
│   ├── Footer.tsx              # Footer
│   ├── SceneCanvas.tsx         # Single WebGL Canvas + View.Port
│   └── three/
│       └── HeroScene.tsx       # WebGL particles + floating shapes
```
