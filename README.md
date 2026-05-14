# ORVA

Scroll-driven WebGL experience for ORVA — a regenerative science brand. A DNA double helix built from 70,000 GPU-rendered particles morphs into a human silhouette as the user scrolls.

**Live:** https://orva-app-eosin.vercel.app

---

## What it does

The animation runs in four stages driven entirely by scroll position:

| Stage | Visual |
|---|---|
| 0 | DNA double helix — two backbones + base-pair rungs |
| 1 | Cellular breakdown — particles scatter outward |
| 2 | Structural formation — loose human silhouette |
| 3 | Emergence — tight A-pose human with glowing inner spine |

Transitions are handled by a custom GLSL vertex shader that linearly interpolates between four pre-computed position arrays on the GPU.

---

## Tech stack

| | |
|---|---|
| **React 19** | Component structure, refs, state |
| **Three.js 0.184** | WebGL renderer, scene, camera, geometry |
| **Custom GLSL** | Vertex + fragment shaders for particle morphing |
| **Tailwind CSS v4** | Utility styles via `@tailwindcss/vite` |
| **Vite 8** | Build tool and dev server |

---

## Project structure

```
src/
├── components/
│   ├── Header.jsx          # Logo, nav links, CTA
│   ├── StageOverlay.jsx    # Per-stage text panels
│   └── ProgressBar.jsx     # Right-edge stage indicator
├── hooks/
│   └── useScene.js         # Three.js setup, animation loop, scroll handler
├── lib/
│   ├── config.js           # Shared constants
│   ├── particles.js        # Particle position generation for all 4 morph states
│   └── shaders.js          # GLSL vertex and fragment shader strings
├── App.jsx
├── main.jsx
└── index.css
```

---

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 and scroll to see the full animation.

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

---

## Deployment

Deployed to Vercel. To redeploy:

```bash
npx vercel --prod
```
