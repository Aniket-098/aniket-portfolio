# Development Journey — Aniket Bhondve Portfolio

This document records the actual architecture, implementation stages, debugging findings, and refinement passes carried out while building and polishing this portfolio with **Google Antigravity**, based strictly on the existing codebase.

---

## 1. Project Concept and Initial Planning

The portfolio was conceived as a single-page, scroll-driven experience tailored for Entry-Level Data Analyst recruiting—combining a high-contrast black, crimson (`#c81018`), and off-white (`#f3efe6`) data-ink visual theme inspired by editorial storytelling sites with clear, scannable sections for bio, education, skills, projects, resume, and contact.

---

## 2. Portfolio Structure and Architecture

To separate content updates from UI code, all editable copy, academic credentials, skill categories, project metadata, chart previews, and contact configuration were centralized in `src/data/portfolioData.js`. Visual styling was split into three plain CSS3 files (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/scenes.css`) without external UI component frameworks.

---

## 3. Initial Project Setup Using React and Vite

The project was initialized as a **React 18 + Vite** ES module application (`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`). `vite.config.js` uses `base: './'` so relative paths resolve properly on both Netlify root deployments and GitHub Pages subpaths.

---

## 4. Component-Based Development

The single-page layout was structured into modular components inside `src/components/`:
- `Loader.jsx` — Opening progress preloader
- `CustomCursor.jsx` — Desktop data-ink cursor reticle
- `Navbar.jsx` — Sticky header, live scene indicator, and mobile drawer
- `HeroScene.jsx` — Primary identity, role focus, academic metrics, and SVG trendline visual
- `AboutScene.jsx` — Background narrative, analytical pillars, and education cards
- `SkillsScene.jsx` — Categorized analytical toolkit and supporting background
- `ProjectScene.jsx` & `ProjectChart.jsx` — Case study sections and interactive Chart.js views
- `ContactFooter.jsx` — Resume CTA, email copy utility, and social/contact links

---

## 5. UI and Visual Design Implementation

Typography pairs **Syne** (display headings), **Space Grotesk** (body copy), and **JetBrains Mono** (scene codes, axis labels, badges) loaded via Google Fonts in `index.html`. Background grid overlays (`data-grid-bg`), sharp `2px` borders, crimson accent bars, and SVG line illustrations reinforce the analytical notebook aesthetic across desktop, tablet, and mobile viewports.

---

## 6. Animation Implementation Using GSAP

**GSAP** and **GSAP ScrollTrigger** power:
- The preloader bar and upward curtain reveal (`Loader.jsx`).
- SVG `strokeDashoffset` line drawing and academic highlight counters (`HeroScene.jsx`).
- Scroll-triggered section entrance reveals and subtle parallax offsets (`AboutScene.jsx`, `SkillsScene.jsx`, `ProjectScene.jsx`).
- Active scene tracking (`[data-scene]`) synced to `Navbar.jsx`.

---

## 7. Smooth Scrolling Using Lenis

**Lenis** is initialized inside `App.jsx` (only when `prefers-reduced-motion` is not enabled) and synchronized directly with `ScrollTrigger.update` via `gsap.ticker`, ensuring scroll animations and anchor navigation (`lenis.scrollTo`) remain aligned.

---

## 8. Data Visualization Using Chart.js

`ProjectChart.jsx` registers tree-shaken **Chart.js** controllers and elements (`LineController`, `BarController`, `CategoryScale`, `LinearScale`, `PointElement`, `LineElement`, `BarElement`, `Filler`, `Tooltip`, `Legend`) and triggers chart creation once scrolled into view.

During the refinement pass, chart panels were explicitly labeled as **illustrative structure previews** with disclaimers so conceptual wireframes are never mistaken for actual dataset outputs while repositories and screenshots are still being finalized.

---

## 9. Custom Cursor Implementation and Debugging

### Bug Identified
During code inspection of the initial `CustomCursor.jsx`, three root issues prevented the cursor from appearing and behaving reliably:
1. **React Mount Lifecycle Race:** `enabled` defaulted to `false`, causing `CustomCursor` to return `null` on the first render (`cursorRef.current === null`). The `useEffect(..., [])` hook called `setEnabled(true)`, immediately added `body.has-custom-cursor` (`cursor: none`), and then returned early because `el` was `null`. Since the dependency array was empty, the effect never re-ran after `enabled` updated—hiding the native cursor while leaving the custom cursor uninitialized.
2. **CSS vs. GSAP Transform Conflict:** `.custom-cursor` used CSS `transform: translate(-50%, -50%)`, which `gsap.quickTo(el, 'x')` overwrites on motion.
3. **Nested Element Hover Flicker:** Using separate `mouseover` and `mouseout` listeners caused hover states to drop when moving across nested child nodes inside links or buttons.

### Solution Implemented
- Synchronized initial `enabled` state with `window.matchMedia('(pointer: fine) and (hover: hover)')` and `(prefers-reduced-motion: reduce)` listeners so the DOM node mounts immediately when supported.
- Applied centering via `gsap.set(el, { xPercent: -50, yPercent: -50 })` and revealed the cursor (`has-custom-cursor` + `opacity: 1`) only after `mousemove` fires.
- Consolidated hover detection inside `onMove` using `e.target instanceof Element && e.target.closest(...)` across links, buttons, tabs, and interactive cards, with click press feedback and automatic hiding on `mouseleave` / `blur`.

---

## 10. Responsive Design, Honesty, and Accessibility Improvements

A final refinement pass addressed recruiter clarity, factual accuracy, and accessibility:
- **Hero:** Added explicit `Data Analytics`, `SQL`, `Python`, and `Power BI` focus tags and concise identity framing.
- **Skills:** Removed arbitrary percentage scores and radial percentage rings; replaced them with categorized skill blocks and discrete 4-tier visual proficiency meters (`Foundational`, `Working`, `Intermediate`, `Advanced`).
- **Projects:** Added explicit status badges (`Core Analysis Completed · Links Pending` vs. `In Development`), dataset source fields, methodology blocks, screenshot placeholder slots, and clear disclaimers on illustrative Chart.js previews.
- **Resume & Contact:** Added runtime `HEAD` + `application/pdf` validation in `App.jsx` so resume download links activate only when `public/resume.pdf` actually exists, falling back cleanly to an email request action otherwise. Made phone number visibility configurable via `contact.showPhone`.
- **Accessibility & SEO:** Added a keyboard **Skip to content** link, `Escape`-key drawer close with focus restoration, `aria-current`/`aria-controls`/`aria-controls` tab wiring, `public/favicon.svg`, and Open Graph/meta tags in `index.html`.

---

## 11. Testing and Production Build

The project is verified with `npm run build` (`vite build`) and browser testing across desktop, tablet, and mobile viewports.

---

## 12. GitHub Preparation and Planned Next Steps

### Currently Implemented
- Complete React + Vite source code, `.gitignore`, `README.md`, and `docs/` documentation.

### Planned / Remaining User Actions
- Upload actual `public/resume.pdf`.
- Add project GitHub URLs, live dashboard URLs, dataset source links, and screenshots into `src/data/portfolioData.js` and `public/screenshots/`.
- Complete predictive modeling on the EV Mobility Analytics Dashboard.
- Push commits to GitHub (`Aniket-098`) and deploy via Netlify or GitHub Pages.
