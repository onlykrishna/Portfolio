# Phase 0 Audit — `https://krishnamaurya.tech/`

Generated read-only before any Phase 1 code modifications.

---

## 1. Existing Technology Stack & Deployment Architecture

| Layer | Observed Implementation | Verification Source |
|---|---|---|
| **Framework** | React `^18.3.1` + TypeScript `^5.7.3` | [package.json](file:///Users/aeo/StudioProjects/Personal/Portfolio/package.json#L14-L28), [tsconfig.json](file:///Users/aeo/StudioProjects/Personal/Portfolio/tsconfig.json) |
| **Bundler & Build** | Vite `^6.0.7` + `@vitejs/plugin-react` + build-time HTML snapshot & `llms.txt` SSR plugin (`prerenderPortfolioSnapshot`) | [vite.config.ts](file:///Users/aeo/StudioProjects/Personal/Portfolio/vite.config.ts) |
| **Styling & Fonts** | Tailwind CSS `^3.4.17`, CSS Custom Properties (`#05070B` dark base), Google Fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`) | [tailwind.config.js](file:///Users/aeo/StudioProjects/Personal/Portfolio/tailwind.config.js), [src/styles/index.css](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/styles/index.css), [index.html](file:///Users/aeo/StudioProjects/Personal/Portfolio/index.html#L71-L84) |
| **Animation & Graphics** | `framer-motion` `^15.0.1`, CSS transitions/keyframes, custom Canvas2D scenes (`HeroCanvas`, `NeuralGlobe`, `CrowdScene`). **Note:** `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, and `lenis` are **not currently installed**. | [package.json](file:///Users/aeo/StudioProjects/Personal/Portfolio/package.json#L11-L16), [NeuralGlobe.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ThreeGlobe/NeuralGlobe.tsx) |
| **Testing** | `@playwright/test` + `playwright` (`tests/e2e/portfolio.spec.ts`) | [package.json](file:///Users/aeo/StudioProjects/Personal/Portfolio/package.json#L19-L29), [playwright.config.ts](file:///Users/aeo/StudioProjects/Personal/Portfolio/playwright.config.ts) |
| **Deploy Target** | GitHub Pages (`krishnamaurya.tech` custom domain via `public/CNAME`) deployed on push to `main` | [.github/workflows/deploy.yml](file:///Users/aeo/StudioProjects/Personal/Portfolio/.github/workflows/deploy.yml), [CNAME](file:///Users/aeo/StudioProjects/Personal/Portfolio/public/CNAME) |

---

## 2. Inventory of Existing Sections, Views & Components

Single-page Vite SPA ([App.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/App.tsx)) with `#project/<id>` hash-synced modal routing:

1. **Global Shell & Overlays**
   - Skip link & spotlight background (`src/App.tsx:129-140`)
   - [Navbar.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/Navbar/Navbar.tsx) (440 lines — floating pill nav, mobile drawer `< 1280px`, Theme/Accent/Motion preferences popover)
   - [CommandPalette.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/CommandPalette/CommandPalette.tsx) (283 lines — `Ctrl/Cmd+K` dialog)
   - [CustomCursor.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/CustomCursor/CustomCursor.tsx) (116 lines — desktop `(hover: hover) and (pointer: fine)` trailing ring + cursor dot)
   - [PortfolioAssistant.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/PortfolioAssistant/PortfolioAssistant.tsx) (381 lines — floating grounded retrieval chatbot)
   - [ProjectModal.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ProjectModal/ProjectModal.tsx) (335 lines — case study modal with architecture diagram & Prev/Next controls)
2. **Page Sections (9 Total)**
   - `#home` — [Hero.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Hero/Hero.tsx) (378 lines) + [HeroCanvas.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/HeroCanvas/HeroCanvas.tsx) + Canvas2D [NeuralGlobe.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ThreeGlobe/NeuralGlobe.tsx)
   - `#about` — [About.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/About/About.tsx) (254 lines)
   - `#expertise` — [Expertise.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Expertise/Expertise.tsx) (447 lines — interactive SVG node constellation)
   - `#projects` — [Projects.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Projects/Projects.tsx) (237 lines) + [ProjectCard.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ProjectCard/ProjectCard.tsx) + [ProjectVisual.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/ProjectCard/ProjectVisual.tsx) (8 projects)
   - `#experience` — [Experience.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Experience/Experience.tsx) (128 lines) + [Timeline.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/Timeline/Timeline.tsx)
   - `#achievements` — [Achievements.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Achievements/Achievements.tsx) (133 lines)
   - `#terminal` — [DeveloperTerminal.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Terminal/DeveloperTerminal.tsx) (435 lines)
   - `#github` — [GitHubSection.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/GitHub/GitHubSection.tsx) (265 lines — live `api.github.com/users/onlykrishna` + 30m cache + fallback)
   - `#contact` — [Contact.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/sections/Contact/Contact.tsx) (330 lines — `mailto:` form & direct links)
   - `<footer>` — [Footer.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/Footer/Footer.tsx) (123 lines) + [CrowdScene.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/Footer/CrowdScene.tsx) (376 lines)
3. **Unused Legacy Code**
   - [HeroCodeBackground.tsx](file:///Users/aeo/StudioProjects/Personal/Portfolio/src/components/HeroCodeBackground/HeroCodeBackground.tsx) (302 lines) — dead/unimported component.

---

## 3. Matches Against the "REMOVE / FIX" Checklist (`file:line`)

### Content, Clichés, Skill Walls & Project Audit
- **Cliché copy:** `index.html:97` (`"Software Engineer passionate about building intelligent..."` in JSON-LD `Person.description`).
- **Simulated / unverified metrics rendered on project cards (`ProjectVisual.tsx`):**
  - `src/components/ProjectCard/ProjectVisual.tsx:32` (`LATENCY: 42ms`), `:51` (`Score: 9.4/10`)
  - `src/components/ProjectCard/ProjectVisual.tsx:66` (`INTEGRITY: 99.2%`), `:78` (`GAZE: CENTER (0.02)`), `:80` (`Faces: 1 | Audio Noise: -42dB`)
  - `src/components/ProjectCard/ProjectVisual.tsx:97-98` (`34ms`, `28.4 tokens/sec [Local NPU]`)
  - `src/components/ProjectCard/ProjectVisual.tsx:137` (`12 Events Near You`)
  - `src/components/ProjectCard/ProjectVisual.tsx:156-164` (`5:12/km`, `850 m`, `24 Live`)
  - `src/components/ProjectCard/ProjectVisual.tsx:192` (`HR: 142 BPM | HRV: 68ms`)
  - `src/components/ProjectCard/ProjectVisual.tsx:264-272` (`99 / 100`, `< 0.8s LCP` — agency claim for `scalvicon.in`)
  - *Action:* Replace synthetic HUD readouts with real, defensible outcomes (or `TODO:` entries in `QUESTIONS.md`).
- **Technology spread exceeds interview cap & lacks target 5-group structure:**
  - `src/data/skills.ts:3-100` lists ~47 skills across 6 categories (including `Bootstrap` at `:65`).
  - `src/sections/Expertise/Expertise.tsx:29-65` defines 20 nodes across 6 groups (`Mobile`, `AI & ML`, `Backend`, `Database`, `Frontend`, `Dev & Cloud`) rather than the 5 requested clusters (`AI/ML`, `Mobile`, `Backend`, `Data/Infra`, `Frontend`).
- **Project count (`8`) exceeds flagship cap (`4 to 6`) & weak repo link:**
  - `src/data/projects.ts:3-338` contains 8 projects. Client agency/store builds (`Dhun Musicals` `:135-174`, `Scalvicon` `:176-213`) should be trimmed or condensed so 5–6 strongest AI/Mobile/Full-Stack engineering systems remain (`AI Launch Path`, `AI Interview Platform`, `Offline AI Assistant`, `Lollipop`, `Runmate`, `LOTEW`).
  - `src/data/projects.ts:333`: `LOTEW` links to the generic profile `https://github.com/onlykrishna` instead of a project repo, live demo, or dedicated write-up.
- **Timeline dates verified:** Employment dates (`August 2026 – Present`, `August 2025 – July 2026`, `March 2025 – August 2025`, `January 2025 – March 2025`) reflect current career timeline (`2026-12-10`) and remain unchanged.
- **Oversized Hero copy:** `src/sections/Hero/Hero.tsx:178-182` renders a 3-line summary on narrower screens (Phase 2 rule: `<= 2 lines`).
- **Redundant decorative UI copy & unused assets:**
  - `src/components/Footer/Footer.tsx:114` (`"Finally, some traffic on my website."`).
  - `src/components/HeroCodeBackground/HeroCodeBackground.tsx:1-302` (unused leftover file).
  - `public/krishna_linkedin.jpg` (`82 KB`) and `public/krishna_profile.jpg` (`82 KB`) are unused duplicates alongside `krishna_portrait*.jpg`.
  - **Self-reported positioning check:** Portfolio currently leads with `"Building Intelligent Products / Software Engineer"` without immediately putting **AI engineering (LLMs, RAG)** front-and-center backed by Flutter & backend shipping.

### Metadata & Asset Fixes (`index.html`, `public/`)
- **Mismatched `<title>` and `og:title` / `twitter:title`:**
  - `index.html:51`: `"Krishna Maurya | Software Engineer | AI, Flutter & Full-Stack Developer"`
  - `index.html:59` & `:66`: `"Krishna Maurya | Software Engineer | AI & Full-Stack Developer"` (missing `Flutter`).
- **Obsolete `<meta name="keywords">`:** `index.html:53` must be removed.
- **Oversized OG preview image:** `public/og-image.png` is `488 KB` (exceeds `< 300 KB` budget).
- **External Google Fonts dependency:** `index.html:71-84` loads fonts from `fonts.googleapis.com` instead of self-hosted WOFF2 with `font-display: swap`.
- **Clean already (no defect):** `lang="en"` (`index.html:2`), no `---` delimiters in `<head>`, `rel="noopener noreferrer"` present on all `target="_blank"` anchors, `canonical`, `Person` JSON-LD, `sitemap.xml`, `robots.txt`, and `favicon` set present.

### Privacy, Backend & UX Anti-Patterns
- **Plaintext un-obfuscated email in DOM & HTML source:**
  - `index.html:98`, `src/sections/Hero/Hero.tsx:246`, `src/sections/Contact/Contact.tsx:36,145,148`, `src/components/Footer/Footer.tsx:74,77`, `src/sections/Terminal/DeveloperTerminal.tsx:246`, `src/data/knowledgeBase.ts:53`, `src/utils/staticSnapshot.ts:194`, `public/llms.txt:11`. (Verified clean: zero phone numbers, WhatsApp links, street address, DOB, API keys, or `.env` secrets exist.)
- **Contact form has no backend or spam protection:**
  - `src/sections/Contact/Contact.tsx:48-83` builds a `mailto:` redirect instead of posting to a form backend with honeypot/spam protection.
- **Body typography `< 16px`:**
  - Sub-16px classes (`text-xs` `12px`, `text-sm` `14px`) are used for body paragraphs in `src/sections/Hero/Hero.tsx:178,331,341,351`, `src/sections/About/About.tsx:37,143`, `src/sections/Projects/Projects.tsx:100`, `src/components/ProjectCard/ProjectCard.tsx:80`, `src/components/Timeline/Timeline.tsx:129`, `src/sections/Achievements/Achievements.tsx:43,102`, `src/sections/Contact/Contact.tsx:107`, `src/components/Footer/Footer.tsx:45`, and `src/components/ProjectModal/ProjectModal.tsx:182,194,204`.
- **Smooth scroll / Stack alignment:** Native scrolling uses CSS `scroll-behavior: smooth`; no Lenis smooth scroll yet, and GSAP + ScrollTrigger + React Three Fiber are not yet integrated.

---

## 4. Mobile Lighthouse & Performance Baseline (`https://krishnamaurya.tech/`)

Measured on `2026-12-09` via Chrome DevTools MCP (`device: "mobile"`, `mode: "navigation"`, `390×844`, DPR `3`):

| Category | Score | Notes |
|---|---:|---|
| **Performance** | *Unreported by MCP* | Chrome DevTools MCP `lighthouse_audit` omits the Performance score; official CLI `lighthouse` exited because `/Users/aeo/.nodejs/bin/node` is `x64` under Rosetta on an `arm64` Mac, and PageSpeed Insights API returned HTTP `429` (`rateLimitExceeded`). Simulated mobile (`4x CPU`, `Slow 4G`) + unthrottled (`1x CPU`) Performance Traces are recorded below. |
| **Accessibility** | **100** | 55 passed, 0 failed |
| **Best Practices** | **100** | 0 console errors |
| **SEO** | **100** | Canonical, robots, sitemap, structured data valid |
| **Agentic Browsing** | **100** | `llms.txt` valid (`12 KB`) |

**Mobile Performance Trace Comparison (`390×844`, `reload: true`, `ignoreCache: true`):**

| Metric / Insight | Throttled (`4x CPU`, `Slow 4G`) | Unthrottled (`1x CPU`, `none`) |
|---|---|---|
| **LCP (Total)** | **3,880 ms** (`krishna_portrait.jpg`) | **1,296 ms** (`krishna_portrait.jpg`) |
| — TTFB | `565 ms` (14.6%) | `106 ms` (8.2%) |
| — Resource Load Delay | `48 ms` (1.2%) | `9 ms` (0.7%) |
| — Resource Load Duration | `2,170 ms` (55.9%) | `162 ms` (12.5%) |
| — Element Render Delay | `1,097 ms` (28.3%) | `1,019 ms` (78.6%) |
| **CLS** | **`0.00`** (`0.0001` worst cluster) | **`0.00`** (`0.0001` worst cluster) |
| **Forced Reflow** | `265 ms` (`motion-vendor-Bs9VZTHG.js`) | `589 ms` (`motion-vendor-Bs9VZTHG.js`) |
| **Large Layout / Style Recalcs (> 50 ms)** | `116 ms` + `160 ms` layouts; `105 ms` style recalc (`5,784` elements) | `559 ms` style recalc (`5,784` elements) |
| **Render-Blocking CSS** | `index-CEdYx5O_.css` (`835 ms`) | `index-CEdYx5O_.css` (`441 ms`) |
| **DOM Complexity** | `3,281` nodes (depth `18`) | `3,281` nodes (depth `18`) |

*(Note: DevTools trace did not emit a separate `LongTasks` insight bucket; main-thread layout, style recalc, and `framer-motion` reflow slices exceeding 50 ms are logged explicitly above.)*

### Comparable Local `vite preview` Baseline (`390×844` Mobile): `main` vs `feat/3d-portfolio` (Phase 2)
Because live CDN/server TTFB varies across runs, both `main` (`2ec893f`) and `feat/3d-portfolio` Phase 2 (`b2e4b5b`) were benchmarked under identical local `npx vite preview` + Chrome DevTools conditions (`390×844`, `deviceScaleFactor: 3`, `ignoreCache: true`, `reload: true`):

| Metric (`390×844` Mobile) | `main` (`2ec893f`, Unthrottled) | Phase 2 (`b2e4b5b`, Unthrottled) | `main` (`2ec893f`, `4x CPU / Slow 4G`) | Phase 2 (`b2e4b5b`, `4x CPU / Slow 4G`) |
|---|---:|---:|---:|---:|
| **LCP** | `249 ms` (`krishna_portrait.jpg`) | **`141 ms`** (`krishna_portrait.webp`) | `3,719 ms` (`krishna_portrait.jpg`) | **`1,644 ms`** (`krishna_portrait.webp`) |
| **CLS** | `0.00` | `0.00` | `0.00` | `0.00` |
| **Forced Reflow** | `37 ms` | `0 ms` (none flagged) | `206 ms` (`motion-vendor`) | **`52 ms`** (`motion-vendor`) |
| **Large Layout / Style Recalc** | `400 ms` (`4,335` nodes) | None flagged | `96+119 ms` layout / `86 ms` style (`5,784` els) | `92 ms` layout (`363` nodes) |
| **Initial DOM Elements** | `3,286` (depth `18`) | **`293`** (depth `14`) | `3,286` (depth `18`) | **`293`** (depth `14`) |
| **Lighthouse A11y / BP / SEO** | — | — | `100 / 96 / 100` | **`100 / 100 / 100`** |

*(Main's Best Practices `96` stemmed from eager `api.github.com` 403 console errors on initial page load; `LazySection` deferred off-screen sections cleanly in Phase 2.)*

### Phase 3a Measurement (`390×844` Mobile, Post-Install R3F + GSAP + Lenis)
- **Unthrottled (`1x CPU`)**: LCP **`175 ms`** (`krishna_portrait.webp`), CLS **`0.00`**, `0` ForcedReflow flags.
- **Throttled (`4x CPU / Slow 4G`)**: LCP **`1,700 ms`** (`krishna_portrait.webp`), CLS **`0.00`**, DOM **`296`** elements, ForcedReflow **`80 ms`** (`motion-vendor-C66aMWIi.js` — `motion-vendor` removal scoped to **3c**).
- **Bundle Budgets**: Initial JS gzip **`160.68 kB`** (`-0.11 kB` vs Phase 2 `160.79 kB` — `<= +40 kB` target met); lazy `HeroScene3D` R3F chunk **`239.68 kB` gzip** (`<= 300 kB` budget); lazy `smoothScroll` (`GSAP + ScrollTrigger + Lenis`) **`52.15 kB` gzip**.

### Pre-3b Baseline (`load + requestIdleCallback` Deferred Loading, Slow 4G / FPS / TBT / INP)
- **Slow 4G Resource Waterfall (`390×844`, `4x CPU`)**: Fonts CSS completed **`458.3 ms`**, portrait WebP completed **`708.3 ms`** (LCP **`720 ms`**), `window.loadEventEnd` **`1,794.5 ms`**, deferred `HeroScene3D` download started **`1,988.2 ms`**, `smoothScroll` started **`1,995.7 ms`** (proving portrait + fonts finish cleanly before 3D download starts).
- **FPS (`1500 ms` rAF probe)**: Desktop `1440×900` (`1x CPU`) **`58.7 FPS`** avg (`29.9 FPS` min); Mobile `390×844` (`4x CPU`) **`60.0 FPS`** avg (`59.5 FPS` min).
- **Long Tasks & TBT (`390×844`, `4x CPU / Slow 4G`)**: `3` long tasks, total **`460 ms`**, **TBT `310 ms`**.
- **INP-Style Interaction Latency (while 3D running)**: Desktop `Cmd+K` palette **`270.1 ms`**; `4x CPU` mobile `ProjectModal` **`142.0 ms`**; `4x CPU` mobile first lazy `Cmd+K` palette **`459.5 ms`**.

### Phase 3b Final Measurement (`frameloop="demand"`, Persistent Fixed R3F + ScrollTrigger Morph + 3D Orbit)
- **Chrome DevTools (`390×844`)**: Unthrottled LCP **`121 ms`**, Throttled (`4x CPU / Slow 4G`) LCP **`1,699 ms`**, CLS **`0.00`**, ForcedReflow **`46 ms`**, DOM **`297`** elements; Lighthouse Accessibility **`100`**, Best Practices **`100`**, SEO **`100`** (`0` contrast/accessibility failures over canvas + CSS scrim).
- **Slow 4G Waterfall (`390×844`, `4x CPU`)**: Fonts CSS completed **`507.8 ms`**, portrait WebP completed **`730.0 ms`** (LCP **`740 ms`**), `window.loadEventEnd` **`1,822.5 ms`**, `HeroScene3D` started **`2,004.5 ms`**, `smoothScroll` started **`2,014.7 ms`**.
- **FPS, Long Tasks, TBT & INP (`3b`)**:
  - Desktop `1440×900` (`1x CPU`): **`60.0 FPS`** avg (`59.5 FPS` min); `Cmd+K` palette **`143.8 ms`**.
  - Mobile `390×844` (`4x CPU / Slow 4G`): **`60.0 FPS`** avg (`59.5 FPS` min); `2` long tasks totaling **`325 ms`** (**TBT `225 ms`**, `-85 ms` vs Pre-3b); `ProjectModal` **`190.2 ms`**, first lazy `Cmd+K` palette **`396.4 ms`**.
- **3b Bundle Sizes**: Initial critical JS gzip **`161.75 kB`** (`index` `93.67 kB` + `motion-vendor` `62.44 kB` + `icons` `5.64 kB`); lazy `HeroScene3D` **`240.48 kB` gzip** (`<= 300 kB`); lazy `smoothScroll` **`52.80 kB` gzip**.

### Phase 3c Final Measurement (Self-Hosted WOFF2 Fonts + `framer-motion` Removed)
- **Chrome DevTools (`390×844` Mobile)**: Unthrottled LCP **`115 ms`** (`CLS 0.00`), Throttled (`4x CPU / Slow 4G`) LCP **`1,609 ms`**, CLS **`0.00`**, ForcedReflow **`46 ms`**, DOM **`297`** elements; Lighthouse Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**; **`0`** third-party Google Font requests.
- **Slow 4G Waterfall (`390×844`, `4x CPU`)**: Self-hosted hero font `/fonts/space-grotesk-latin-700-normal.woff2` completed **`608.9 ms`**, portrait WebP completed **`694.5 ms`** (LCP **`712 ms`**), `window.loadEventEnd` **`1,535.4 ms`**, deferred `HeroScene3D` started **`1,669.3 ms`**, `smoothScroll` started **`1,679.1 ms`**.
- **FPS, Long Tasks, TBT & INP (`3c`)**:
  - Desktop `1440×900` (`1x CPU`): **`59.3 FPS`** avg (`29.9 FPS` min during initial 1.5s startup transient); settled **`60.0 FPS`** (`59.5 FPS` min, `0` drops) once WebGL shader upload, initial FPS probe, and idle chunk prefetch finish; `Cmd+K` palette **`161.9 ms`**.
  - Mobile `390×844` (`4x CPU / Slow 4G`): **`60.0 FPS`** avg (`59.5 FPS` min); **`1` long task totaling `258 ms`** (**TBT `208 ms`**, down `-17 ms` vs `3b` and `-102 ms` vs `Pre-3b`); `ProjectModal` **`143.9 ms`**. After restricting `backdrop-blur` to `md:` and desktop viewports, real in-browser `4x CPU` Event Timing INP for first `Cmd+K` open is **`72 ms`** (`50.9 ms` click-to-`rAF1`, **`<= 200 ms`** target met; prior `271.4 ms` figure included Playwright CDP IPC overhead).
- **3c Final Bundle Sizes**: Initial critical JS gzip **`102.63 kB`** (`index` `94.25 kB` + `icons` `8.38 kB`; **`-59.12 kB` gzip** via `framer-motion` removal); lazy `HeroScene3D` **`240.46 kB` gzip** (`<= 300 kB`); lazy `smoothScroll` **`52.78 kB` gzip**; lazy `CommandPalette` **`5.67 kB` gzip**.

### Root Cause Investigation of 589 ms Forced Reflow (Documented for Phase 3)
Code inspection & scroll/mount profiling identified four stacked causes behind the baseline `265–589 ms` Forced Reflow + `559 ms` style recalculation:
1. **`WaveText.tsx` DOM inflation (~1,500–2,000 extra `<span>` nodes):** Wrapping every character of nav/button labels in 4 nested spans inflated total DOM nodes to `3,281`, making initial CSS style resolution inspect `5,784` elements. *(Resolved in Phase 2 by simplifying `WaveText` to a single accessible inline element.)*
2. **`useActiveSection.ts` synchronous scroll/mount reads:** Executed `document.documentElement.scrollHeight` and `el.offsetTop` on initial mount and every scroll event right alongside Framer Motion setup. *(Resolved in Phase 2 by switching to `IntersectionObserver`.)*
3. **`useScrollProgress.ts` uncached `scrollHeight` polling:** Read `document.documentElement.scrollHeight` synchronously on every scroll tick. *(Resolved in Phase 2 by caching height inside `ResizeObserver` + `requestAnimationFrame`.)*
4. **`Timeline.tsx` (`framer-motion` `useScroll`) + eager `whileInView` hydration:** All 9 sections mounted simultaneously on first paint while Framer Motion measured layout boxes across `motion-vendor`. *(Partially mitigated in Phase 2 via `LazySection` `IntersectionObserver` mounting; remaining `useScroll` / `MotionPrimitives` layout reads will be replaced cleanly by GSAP `ScrollTrigger` batching in Phase 3 without CSS `content-visibility` interference.)*

---

## 5. Current Bundle Size & Largest Assets

### Production JS/CSS Output (`dist/assets/`, built `2026-12-10`)
| Asset | Uncompressed Size | Role |
|---|---:|---|
| `index-BNsib289.js` | `347 KB` (`354.82 kB`, `99.54 kB` gzip) | Main React app + sections + terminal + assistant |
| `motion-vendor-Bs9VZTHG.js` | `174 KB` (`177.93 kB`, `62.59 kB` gzip) | `framer-motion` (to replace with GSAP + ScrollTrigger) |
| `index-CEdYx5O_.css` | `46 KB` (`47.57 kB`, `9.50 kB` gzip) | Tailwind CSS + theme tokens |
| `icons-BTIqJFIb.js` | `27 KB` (`27.29 kB`, `6.01 kB` gzip) | `lucide-react` icons |
| `NeuralGlobe-D_URT2Yc.js` | `3.8 KB` (`3.84 kB`, `1.97 kB` gzip) | Lazy Canvas2D globe |

### Largest Static Public Assets (`public/` & `public/footer/`)
| Asset | Disk Size | Audit Status |
|---|---:|---|
| `public/footer/crowd-01..07.webp` + `person-standing.webp` | `1.54 MB` total (`186–230 KB` × 7 + `97 KB`) | Lazy-loaded canvas crowd sprites (`crowd-05.webp` is `230 KB`) |
| `public/og-image.png` | `488 KB` | **Exceeds 300 KB limit** — needs compression |
| `public/Krishna_Maurya_Resume.pdf` | `106 KB` | Keep / verify current |
| `public/krishna_linkedin.jpg` + `public/krishna_profile.jpg` | `82 KB` × 2 (`164 KB`) | Unused duplicate JPEGs |
| `public/krishna_portrait.jpg` + `krishna_portrait_sm.jpg` | `67 KB` + `35 KB` | Convert to AVIF/WebP |

---

## 6. Approved Execution Plan (`feat/3d-portfolio` Branch)

1. **Branch Setup & Phase 1 (Cleanse & Metadata on `feat/3d-portfolio`):**
   - Fix `<title>` / `og:title` / `twitter:title` parity, remove `<meta name="keywords">`, remove `"passionate"` cliché, compress `og-image.png` `< 300 KB`, obfuscate email in DOM only (keeping JSON-LD & `llms.txt`), update Contact form to hosted service pattern + honeypot (`TODO` in `QUESTIONS.md`), remove dead `HeroCodeBackground.tsx` & unused duplicate portrait JPGs, replace synthetic `ProjectVisual.tsx` metrics with illustrative labels, organize 6 flagship projects + `"Client Work"` row (`Dhun Musicals`, `Scalvicon`), mark `LOTEW` as `"In development"`, enforce `>= 16px` body paragraphs, cap/group skills to 5 target clusters (`AI/ML`, `Mobile`, `Backend`, `Data/Infra`, `Frontend`), remove footer joke caption, and record gaps in `QUESTIONS.md`. Keep `framer-motion` intact during Phase 1.
2. **Phase 2 (AI-First Positioning & Streamlined Structure):**
   - Sharpen Hero copy (`<= 2` lines) leading with **AI Engineering (LLMs, RAG, intelligent systems)** + Flutter/Backend delivery, with two clear CTAs (**View work** + **Contact / Download resume**).
   - Streamline sections (Hero, Selected Work, How I Build, Experience / Education, Condensed Achievements, Open Source, Contact; lazy `PortfolioAssistant`, fold `DeveloperTerminal` into `Cmd/Ctrl+K` palette) inside ~`1200px` 8px grid.
3. **Phase 3 (Single R3F WebGL Canvas + GSAP ScrollTrigger + Lenis):**
   - Install `three`, `@types/three`, `@react-three/fiber@^8`, `@react-three/drei@^9`, `gsap`, and `lenis` (build with `framer-motion` untouched first; remove `framer-motion` only in a separate final cleanup commit if zero modal/nav regressions occur).
   - Single lazy-loaded R3F hero/scroll neural constellation (additive-blended sprites & fog, no `@react-three/postprocessing`), replacing Canvas2D `HeroCanvas`/`NeuralGlobe` and SVG `Expertise` graph (interactive 3D skill orbit with full keyboard/SR parity), GSAP ScrollTrigger camera + cluster morphing, Lenis `stop()`/`start()` on `#project/<id>` modal open/close, CSS 3D tilt cards, `<= 1s` skippable intro, adaptive DPR/hardware/FPS scaling, disposal, WebGL fallback, and `prefers-reduced-motion` static mode.
4. **Phases 4 & 5 (Visual Polish, Self-Hosted Fonts, Verification & Deliverables):**
   - Self-host Display + Sans fonts (`font-display: swap`) + preload hero font, convert portraits to AVIF/WebP, capture desktop & mobile screenshots (3D active + reduced-motion), document `CHANGELOG.md` + `QUESTIONS.md`, keep `prerenderPortfolioSnapshot` + `llms.txt` + Playwright tests passing, and verify **no regression vs baseline (`LCP <= 1.5s`, `CLS < 0.1`, `Accessibility >= 95`, `SEO/BP 100`, initial JS `< 250 KB` gzipped excluding lazy 3D chunk)**.
