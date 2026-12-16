# Technical Architecture

This document explains the application structure, component responsibilities, data flow, and animation/scroll coordination in `aniket-portfolio`.

---

## 1. High-Level Architecture

The application is a single-page **React 18** app bundled with **Vite**. It follows a unidirectional data-driven pattern:

```text
src/data/portfolioData.js   (Single source of truth for text, skills, projects, contact)
          │
          ▼
     src/App.jsx            (Lenis + GSAP ScrollTrigger orchestration, resume PDF check, active scene state)
     ├── CustomCursor.jsx   (Fine-pointer desktop reticle via GSAP quickTo)
     ├── Loader.jsx         (Opening progress counter + curtain reveal)
     ├── Navbar.jsx         (Sticky navigation, active scene indicator, mobile drawer, resume CTA)
     ├── HeroScene.jsx      (Primary identity, SVG line chart animation, academic highlights)
     ├── AboutScene.jsx     (Background story, process pillars, education timeline)
     ├── SkillsScene.jsx    (Categorized skills with 4-tier visual meters + secondary stack)
     ├── ProjectScene.jsx   (Case study layout, status badges, methodology, findings, screenshots)
     │      └── ProjectChart.jsx  (Tree-shaken Chart.js wrapper triggered on scroll)
     └── ContactFooter.jsx  (Resume fallback/download, copyable email, verified external links)
```

---

## 2. Core Systems & Interactions

### Centralized Data (`src/data/portfolioData.js`)
All portfolio copy, education records, categorized skill items, project metadata, illustrative Chart.js datasets, and contact configuration (`showPhone`, email, LinkedIn, GitHub) live in one exported object (`portfolioData`). Components remain purely presentational and reactive to edits in this file.

### Smooth Scroll & ScrollTrigger Synchronization (`src/App.jsx`)
1. On mount, `App.jsx` checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
2. When motion is allowed, it creates a `Lenis` instance, forwards Lenis scroll events to `ScrollTrigger.update`, and drives `lenis.raf()` from `gsap.ticker` with `gsap.ticker.lagSmoothing(0)` so scroll animations stay frame-synced.
3. `[data-scene]` sections register `ScrollTrigger` observers that update `activeScene` and `activeSectionId` in `App` state, keeping `Navbar.jsx` synchronized with the user's scroll position.
4. `document.fonts?.ready` and `Loader`'s `onComplete` callback trigger `ScrollTrigger.refresh()` so layout measurements remain accurate after web fonts load and the preloader exits.

### Resume PDF Verification (`src/App.jsx` → `Navbar`, `HeroScene`, `ContactFooter`)
Vite's dev server and SPA static hosts often return `200 OK` with `text/html` for missing files. To avoid false positives:
- `App.jsx` executes a `fetch(portfolioData.profile.resumeUrl, { method: 'HEAD' })` check on mount.
- `resumeAvailable` becomes `true` **only** when `res.ok` is true and the `content-type` header includes `application/pdf`.
- All three resume buttons share this state and gracefully fall back to a `mailto:` resume request link when `public/resume.pdf` is not yet uploaded.

### Custom Cursor (`src/components/CustomCursor.jsx`)
- Evaluates `(pointer: fine) and (hover: hover)` and `(prefers-reduced-motion: reduce)` synchronously in initial state and listens for media-query changes.
- Uses `gsap.set(el, { xPercent: -50, yPercent: -50 })` + `gsap.quickTo` for GPU-accelerated tracking.
- Applies `body.has-custom-cursor` (`cursor: none`) only after an active `mousemove` confirms the cursor is tracking, and removes it cleanly on cleanup or pointer capability change.
- Evaluates `e.target.closest(INTERACTIVE_SELECTOR)` inside `mousemove` to expand the ring without nested-element flicker.

### Chart Lifecycle (`src/components/ProjectChart.jsx`)
- Registers only the required Chart.js controllers/scales/elements (`LineController`, `BarController`, `CategoryScale`, `LinearScale`, `PointElement`, `LineElement`, `BarElement`, `Filler`, `Tooltip`, `Legend`).
- Waits for a `ScrollTrigger` enter event (`once: true`) before instantiating the Chart.js canvas, and destroys any prior `Chart` instance before re-creating on tab switch or unmount to prevent canvas memory leaks.

### Styling (`src/styles/`)
- `tokens.css`: Palette (`#08080a` ink black, `#c81018` crimson, `#f3efe6` off-white paper), typography (`Syne`, `Space Grotesk`, `JetBrains Mono`), container width, and z-index layers.
- `global.css`: Box-sizing reset, Lenis smooth-scroll rules, skip-link, button variants, custom cursor styles, and global `@media (prefers-reduced-motion: reduce)` overrides.
- `scenes.css`: Mobile-first responsive CSS Grid layouts for every scene, skill tier meters, project status badges, screenshot slots, and Chart.js panels.
