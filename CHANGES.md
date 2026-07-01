# Portfolio — Motion & 3D Upgrade Notes

## What changed
Every section now has scroll-triggered, staggered, and 3D-tilt motion. Nothing in your
content, layout structure, or copy was altered — only the animation layer.

| Section | Effects added |
|---|---|
| **Header** | GSAP drop-in entrance on load, auto-compacts on scroll |
| **Hero** | GSAP entrance timeline (image → headline → stats), scroll-linked parallax (image drifts one way, text the other), 3D tilt on the profile photo |
| **Skills** | GSAP ScrollTrigger stagger reveal, 3D tilt-on-hover per tech card |
| **Work Experience** | Scroll-linked vertical timeline that fills in as you scroll, staggered 3D card reveal, subtle tilt, `react-icons` `FaBuilding` icon |
| **Certifications** | Staggered 3D reveal, tilt-on-hover, `react-icons` `FaAward` icon |
| **Articles** | Staggered 3D reveal, tilt-on-hover cards, GSAP entrance animation for the full-screen image modal |
| **Contact** | Scroll reveal, `react-icons` (`FaEnvelope`, `FaPhoneAlt`, `FaMapMarkerAlt`) replacing inline SVGs |
| **Connect** | Staggered 3D reveal, tilt-on-hover social cards |
| **Footer** | Scroll reveal for each column |
| **Parallax background** | Depth-based GSAP scroll parallax layered under the existing floating-circle CSS animation |
| **3D galaxy background** | Mouse-follow + scroll-linked tilt on the whole Three.js scene (in addition to its existing auto-rotation) |

## New building blocks
- `src/gsapSetup.js` — registers GSAP + ScrollTrigger once, app-wide.
- `src/hooks/useScrollReveal.js` — reusable hook: pass a container ref + a CSS
  selector, get a staggered 3D scroll reveal for free.
- `src/components/TiltCard/TiltCard.js` — reusable wrapper that gives any card
  (or link, via `as="a"`) a GSAP-driven 3D tilt-toward-cursor effect with a glare
  highlight.

## New dependencies
Added to `package.json`:
- `gsap` — ScrollTrigger-driven scroll animation, timelines, 3D tilt
- `react-icons` — replaces a few emoji/inline-SVG icons with crisp vector icons

(`framer-motion`, `three`, `@react-three/fiber`, `@react-three/drei` were already
in the project and are still used for the entrance fade and the 3D starfield.)

## Running it

```bash
cd portfolio
npm install       # pulls in gsap, react-icons, and everything else (~30s)
npm start         # dev server
# or
npm run build     # production build (already verified to compile cleanly)
```

`node_modules` was intentionally **not** included in this zip — shipping it
would have made the download ~650MB. `npm install` regenerates it in seconds
from `package-lock.json`, which is included and already verified to work with
this exact project.

A **pre-built `build/` folder is included** in this zip, so you can also just
open `build/index.html` via a static server (e.g. `npx serve -s build`) without
running `npm install` at all if you just want to preview it.
