# Changelog — Portfolio 3D & Performance Transformation (`feat/3d-portfolio`)

All notable changes implemented across Phases 1–3c on branch `feat/3d-portfolio` (never merged to `main`).

## Phase 3c — Self-Hosted Fonts, Asset Compression & `framer-motion` Removal (`6f6cd36`, `fb4cbd3`)
- **Removed:**
  - `framer-motion` dependency (`-443` modules, `-59.12 kB` initial JS gzip: `161.75 kB` → `102.63 kB`).
  - External Google Fonts `<link>` / `preconnect` dependencies in `index.html` (`0` third-party font network requests).
  - Unnecessary `WaveText` multi-span CSS keyframes.
- **Added / Improved:**
  - Self-hosted subset `latin` `.woff2` font faces (`Inter` 400/500/600/700, `Space Grotesk` 500/600/700, `JetBrains Mono` 400/600) in `public/fonts/` with `font-display: swap` and single hero display font preload (`/fonts/space-grotesk-latin-700-normal.woff2`).
  - Replaced `framer-motion` primitives, modals, popovers, drawers, rotating hero title, and timeline scroll fill with lightweight CSS transitions, `IntersectionObserver`, and GPU `transform` updates in `MotionPrimitives.tsx`, `ProjectModal.tsx`, `CommandPalette.tsx`, `PortfolioAssistant.tsx`, `Navbar.tsx`, `Timeline.tsx`, and `Hero.tsx`.
  - Compressed lazy footer sprite WebPs (`public/footer/*.webp`: `1.58 MB` → `1.32 MB`).
  - Prefetched `CommandPalette` chunk after `load + requestIdleCallback` and on hover/focus/touchstart of CLI buttons.
  - Reduced `#how-i-build` (`Expertise`) canvas dim (`0.08`–`0.12`) and added a live 5-cluster Mini Orbital Ring Indicator beside cluster cards for unmistakable highlight visibility across breakpoints.
  - Fixed `SplitTextReveal` accessibility (`<span className="sr-only">` full heading + `aria-hidden="true"` visual words + fallback timer).

## Phase 3b — Demand-Driven Persistent 3D Canvas, ScrollTrigger Choreography & 3D Orbit (`63687b7`)
- **Removed:** Static `<svg role="img">` constellation in `Expertise.tsx`.
- **Added / Improved:**
  - Persistent full-viewport `HeroScene3D` using `frameloop="demand"` (invalidated only on scroll, throttled pointer moves, cluster changes, and slow ambient ticks) and direct mutable `sceneRigState` (zero React re-renders per scroll event).
  - `ScrollTrigger.create({ scrub: 0.45 })` camera choreography, 5-cluster morphing (`AI / ML`, `Mobile`, `Backend`, `Data / Infra`, `Frontend`), section opacity dimming, and fixed `.canvas-contrast-scrim` (`>= 4.5:1` contrast).
  - Interactive **3D Skill Orbit** cluster cards + accessible skill directory list + cross-section project card highlighting in `Projects.tsx`.
  - Desktop fine-pointer CSS 3D card tilt + glare, desktop-only `Magnetic` CTAs, word-level `SplitTextReveal`, and GPU `scaleX` top scroll-progress bar.
  - Added `load + requestIdleCallback` deferral (`networkHints.ts`), `navigator.connection` `saveData`/2G/3G 3D bypass, `html.lenis { scroll-behavior: auto !important; }`, `lenis.reset()` keyboard preemption, `SceneErrorBoundary`, and Playwright tests for `WEBGL_lose_context` fallback (Test 6) & Lenis keyboard scrolling (Test 7).

## Phase 3a — R3F + GSAP + Lenis Infrastructure (`194c375`)
- **Removed:** Canvas2D `HeroCanvas.tsx` from the live path.
- **Added / Improved:**
  - Installed `three`, `@types/three`, `@react-three/fiber@^8`, `gsap`, and `lenis` (`@react-three/drei` omitted to keep the lazy 3D chunk at `~240 kB` gzip).
  - Single lazy R3F constellation (`InstancedMesh`, `LineSegments`, `AdditiveBlending` sprite `Points`, `fogExp2`, DPR capped at `1.5`, `hardwareConcurrency` + `380 ms` FPS probe tiering, GPU disposal), falling back exclusively to static/Canvas2D `NeuralGlobe` under `prefers-reduced-motion` or WebGL failure.
  - Lenis + GSAP ticker integration (`smoothScroll.ts`) with modal/palette scroll locking, env-overridable CI-ready `playwright.config.ts`, responsive `LazySection` min-height reservations + `ScrollTrigger.refresh()`, `#github` added to crawler `dist/index.html`, Engineer Bio/Location/Availability card, and mobile `CLI` button with WCAG label parity.

## Phase 2 — Positioning, WebP LCP & DOM Optimization (`b2e4b5b`)
- Converted hero portrait to WebP (`krishna_portrait.webp`, `20.7 KB`) with `fetchPriority="high"` and `<link rel="preload">`.
- Simplified `WaveText.tsx` and moved scroll spies to `IntersectionObserver` / `ResizeObserver`, cutting initial DOM elements from `3,286` down to `~293` and throttling LCP from `3,719 ms` (`main`) down to `< 1.7 s`.
- Restructured into 6 sections (`Hero`, `Selected Work`, `How I Build`, `Experience & Education`, `Open Source`, `Contact`), surfaced Problem/Role/Outcome on cards, folded `DeveloperTerminal` into `Cmd+K` `CommandPalette`, and wired `VITE_CONTACT_FORM_ENDPOINT` into `.github/workflows/deploy.yml`.

## Phase 1 — Content, Privacy & Metadata Cleanse (`0d2d0f6`, `369c215`)
- Unified `<title>`, `og:title`, and `twitter:title`; removed obsolete `<meta name="keywords">`; compressed `public/og-image.png` (`488 KB` → `179 KB`).
- Obfuscated email in DOM only (`ObfuscatedEmail.tsx`, keeping JSON-LD & `llms.txt`), enforced `>= 16px` body copy, trimmed to 6 flagships + compact Client Work row, marked `LOTEW` as `In development`, removed synthetic visual metrics, grouped skills into 5 target clusters, and added clipboard `execCommand` fallback + form `noValidate`.
