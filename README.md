# Asfand Khan — 3D Data Galaxy Portfolio

An interactive WebGL portfolio for a Data Scientist / Engineer. A dotted "data
globe" of the Earth (with live arcs radiating from Lahore) sits at the center of
a galaxy; each project is a planet orbiting it. Scroll flies the camera through
six sections; hovering a project card flares its planet.

**Stack:** React + TypeScript · Vite · Three.js · @react-three/fiber + drei ·
postprocessing (bloom) · Framer Motion · Lenis smooth-scroll · Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # type-checks, then outputs static files to dist/
npm run preview  # serve the production build locally
```

## Deploy to GitHub Pages

`vite.config.ts` uses `base: "./"`, so the build works from any path.

**Option A — project page (`asfand5214.github.io/Asfand-Portfolio`):**
push this repo, then run `npm run build` and publish the `dist/` folder to a
`gh-pages` branch (e.g. with the `gh-pages` npm package or a GitHub Action).

**Option B — drop-in:** copy everything inside `dist/` into the repo that backs
your existing GitHub Pages site.

## Editing content

All text — projects, experience, skills, certifications, links — lives in one
typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts). Each project's
`orbit` / `size` / `speed` / `phase` / `incline` control its planet in the 3D
scene, and `domain` sets its color. Change copy there and everything (cards +
planets) updates together.

## Structure

```
src/
  data/portfolio.ts     # single source of truth for all content
  store.ts              # tiny zustand store (scroll, section, hover, mouse)
  hooks/useScrollSync   # Lenis smooth scroll + scroll progress + section spy
  three/                # Scene, Galaxy, Earth, ProjectPlanets, CameraRig
  sections/             # Hero, About, Experience, Projects, Skills, Contact
  ui/                   # Nav, Loader, ProjectModal, shared bits
```
