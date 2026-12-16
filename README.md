# Aniket Bhondve — Data Analyst Portfolio

A scroll-driven, data-ink personal portfolio website built to present analytical case studies, core BI/data skills, academic background, and recruiter contact points in a single high-contrast narrative page.

---

## 1. About the Developer

**Aniket Bhondve** is an aspiring **Data Analyst** based in **Pune, Maharashtra, India** (with a long-term career goal of growing into **Data Science**).

- **Current Education:** Master of Computer Applications (MCA), 2026–Present — JSPM's Rajarshi Shahu College of Engineering, Tathawade, Pune (MCA CET: 98.27 percentile)
- **Undergraduate:** B.Sc. Computer Science — Balbhim College, Beed (80.6%)
- **Core Focus:** Data Analytics, SQL / MySQL, Python (Pandas, NumPy, Matplotlib, scikit-learn), Power BI, Excel, and Tableau

---

## 2. Project Objectives

- Present Aniket's Data Analyst profile, education, and target role clearly above the fold.
- Organize analytical skills honestly by category and proficiency tier (`Intermediate`) rather than arbitrary percentage ratings.
- Present each project as a structured case study (dataset source, business problem, methodology, findings/scope, status badge, and repository/dashboard links) while clearly distinguishing completed analysis from work in development.
- Deliver a responsive, accessible, scroll-animated interface inspired by editorial ink-and-crimson storytelling.

---

## 3. Features and Functionality

- **Animated Preloader (`Loader.jsx`)**: Progress counter and upward curtain reveal that automatically skips when `prefers-reduced-motion: reduce` is enabled.
- **Sticky Navigation (`Navbar.jsx`)**: Live scroll-scene indicator, active section highlighting, accessible mobile drawer (`Escape` key closes drawer), and dynamic Resume CTA.
- **Data-Ink Hero (`HeroScene.jsx`)**: Highlights Data Analytics, SQL, Python, and Power BI alongside animated SVG trendlines, academic highlights, and direct navigation to case studies.
- **Background & Education (`AboutScene.jsx`)**: Scroll-revealed narrative, analytical workflow pillars, and academic credentials.
- **Categorized Skills Matrix (`SkillsScene.jsx`)**: Grouped by *Database & Querying*, *Programming & Data Analysis*, and *BI & Spreadsheet Reporting* with 4-tier visual indicators and a secondary section for supporting technical background.
- **Project Case Studies & Conceptual Chart Previews (`ProjectScene.jsx`, `ProjectChart.jsx`)**: Status badges (`Core Analysis Completed · Links Pending` vs. `In Development`), dataset source fields, methodology steps, findings/scope cards, screenshot slots, and clearly labeled illustrative Chart.js wireframes.
- **Resume Verification & Contact (`App.jsx`, `ContactFooter.jsx`)**: Checks via `HEAD` request and `application/pdf` content-type validation whether `public/resume.pdf` is present before enabling direct PDF downloads; falls back cleanly to email request when missing. Phone number visibility is configurable in `src/data/portfolioData.js`.
- **Custom Data-Ink Cursor (`CustomCursor.jsx`)**: Smooth GSAP `quickTo` reticle on fine-pointer desktops with interactive hover expansion, press feedback, and automatic fallback to the native cursor on touch devices or reduced-motion preferences.

---

## 4. Technologies and Libraries Used

- **React.js** (`react`, `react-dom` v18.3.1) — Component architecture and UI state
- **Vite** (`vite` v6.x, `@vitejs/plugin-react`) — Development server and production bundler
- **JavaScript (ES Modules)** — Application logic and centralized data configuration
- **GSAP** (`gsap` v3.12.7) — Timeline animations, SVG stroke drawing, and smooth cursor tracking (`quickTo`)
- **GSAP ScrollTrigger** — Scroll-triggered section reveals, parallax layers, and active-scene tracking
- **Lenis Smooth Scroll** (`lenis` v1.2.3) — Smooth wheel scrolling synchronized with GSAP's ticker
- **Chart.js** (`chart.js` v4.4.8) — Responsive line and bar chart previews inside project scenes
- **CSS3** — Custom properties (`tokens.css`), CSS Grid/Flexbox layouts, media queries, and reduced-motion rules

---

## 5. Project Folder Structure

```text
aniket-portfolio/
├── docs/
│   ├── DEVELOPMENT_JOURNEY.md
│   └── TECHNICAL_ARCHITECTURE.md
├── public/
│   ├── favicon.svg
│   └── resume-placeholder.txt
├── src/
│   ├── components/
│   │   ├── AboutScene.jsx
│   │   ├── ContactFooter.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── HeroScene.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectChart.jsx
│   │   ├── ProjectScene.jsx
│   │   └── SkillsScene.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── scenes.css
│   │   └── tokens.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## 6. Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/Aniket-098/aniketx-portfolio.git
   cd aniketx-portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `npm.cmd install`.)*

---

## 7. Commands to Run Locally

```bash
# Start local development server (default: http://localhost:5173)
npm run dev

# Build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

*(Replace `npm` with `npm.cmd` in Windows PowerShell if script execution is restricted.)*

---

## 8. Build and Deployment Instructions

`vite.config.js` configures `base: './'`, allowing the production `dist/` output to run cleanly both at a root domain (Netlify) and on a subpath (GitHub Pages).

### Option A: Netlify (Drag & Drop or Git Integration)
1. Run `npm run build` to generate `dist/`.
2. Sign in to [Netlify](https://app.netlify.com), choose **Add new site → Deploy manually**, and upload the `dist/` folder—or connect your GitHub repository with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Option B: GitHub Pages
1. Push the repository to GitHub (`Aniket-098/aniketx-portfolio`).
2. Install `gh-pages` (`npm install -D gh-pages`) or configure a GitHub Actions workflow to build and publish `dist/`.
3. Enable **Settings → Pages** pointing to your deployed branch/workflow output.

---

## 9. Screenshots (Placeholders)

Actual application and dashboard screenshots have not been committed yet. Once captured, store them in `public/screenshots/` and replace the placeholders below:

- `[Placeholder: Hero & Navigation Desktop Screenshot — public/screenshots/hero-desktop.png]`
- `[Placeholder: Skills Matrix & About Section Screenshot — public/screenshots/skills-section.png]`
- `[Placeholder: Retail Sales Intelligence Case Study Screenshot — public/screenshots/retail-case-study.png]`
- `[Placeholder: EV Mobility Analytics Dashboard Screenshot — public/screenshots/ev-case-study.png]`

---

## 10. Future Improvements

- Upload `public/resume.pdf` so the resume download buttons activate automatically.
- Add real Power BI / Tableau dashboard screenshots and live repository links for both projects in `src/data/portfolioData.js`.
- Replace conceptual Chart.js mockup datasets with exported aggregate data once final project repositories are published.
- Complete the predictive adoption modeling module planned for the EV Mobility Analytics Dashboard.

---

## 11. Developer Contact Information

- **Name:** Aniket Bhondve
- **Location:** Pune, Maharashtra, India
- **Email:** [aniketb1407@gmail.com](mailto:aniketb1407@gmail.com)
- **LinkedIn:** [linkedin.com/in/aniket-bhondve-695200338](https://www.linkedin.com/in/aniket-bhondve-695200338)
- **GitHub:** [github.com/Aniket-098](https://github.com/Aniket-098)

---

## 12. License

This project is open source and available under the **MIT License**. Feel free to reference the structure while keeping personal portfolio content and branding attributed appropriately.
