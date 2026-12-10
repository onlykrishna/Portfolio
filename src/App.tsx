import React, { Suspense, lazy, useEffect, useRef, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { projects } from './data/projects';
import { Project } from './types';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { PaletteMode } from './components/CommandPalette/CommandPalette';
import { LazySection, requestMountSection } from './components/Common/LazySection';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';
import { Expertise } from './sections/Expertise/Expertise';
import { Experience } from './sections/Experience/Experience';
import { GitHubSection } from './sections/GitHub/GitHubSection';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ProjectModal } from './components/ProjectModal/ProjectModal';
import { PortfolioAssistant } from './components/PortfolioAssistant/PortfolioAssistant';
import { afterLoadIdle } from './utils/networkHints';
import { ClusterId, sceneRigState } from './components/HeroScene3D/sceneRigState';

const loadCommandPalette = () => import('./components/CommandPalette/CommandPalette');

const CommandPalette = lazy(() =>
  loadCommandPalette().then((m) => ({ default: m.CommandPalette }))
);

const SECTION_IDS = [
  'home',
  'projects',
  'how-i-build',
  'experience',
  'github',
  'contact',
];

const SECTION_ALIASES: Record<string, string> = {
  about: 'how-i-build',
  expertise: 'how-i-build',
  achievements: 'experience',
};

type SmoothScrollModule = typeof import('./utils/smoothScroll');

export const App: React.FC = () => {
  const activeSection = useActiveSection(SECTION_IDS, 110);
  const {
    theme,
    themeMode,
    setThemeMode,
    accent,
    setAccent,
    motionLevel,
    setMotionLevel,
  } = useTheme();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [paletteMode, setPaletteMode] = useState<PaletteMode>('search');
  const [highlightedCluster, setHighlightedCluster] = useState<ClusterId | null>(null);
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([]);
  const smoothScrollRef = useRef<SmoothScrollModule | null>(null);

  const handleHighlightCluster = useCallback(
    (cluster: ClusterId | null, projectIds: string[]) => {
      setHighlightedCluster(cluster);
      setHighlightedProjectIds(projectIds);
    },
    []
  );

  const clearClusterHighlight = useCallback(() => {
    setHighlightedCluster(null);
    setHighlightedProjectIds([]);
    sceneRigState.activeCluster = null;
    sceneRigState.invalidate?.();
  }, []);

  const openPalette = useCallback((mode: PaletteMode = 'search') => {
    setPaletteMode(mode);
    setIsPaletteOpen(true);
  }, []);

  // Defer Lenis + GSAP ScrollTrigger load until after window.load + requestIdleCallback
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const prefersReduced =
      motionLevel === 'minimal' ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const cancelIdle = afterLoadIdle(() => {
      import('./utils/smoothScroll').then((mod) => {
        if (cancelled) return;
        smoothScrollRef.current = mod;
        cleanup = mod.initSmoothScroll(prefersReduced);
      });
      // Prefetch lazy CommandPalette after load + idle so first open is <200 ms on mobile
      loadCommandPalette().catch(() => {});
    }, 500);

    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, [motionLevel]);

  // Lock Lenis smooth scroll whenever ProjectModal or CommandPalette is open
  useEffect(() => {
    const api = smoothScrollRef.current;
    if (!api) return;
    if (selectedProject !== null || isPaletteOpen) {
      api.pauseSmoothScroll();
    } else {
      api.resumeSmoothScroll();
    }
  }, [selectedProject, isPaletteOpen]);

  // Mouse spotlight CSS coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteMode('search');
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = useCallback(
    (rawId: string) => {
      if (rawId === 'terminal') {
        openPalette('terminal');
        return;
      }
      const targetId = SECTION_ALIASES[rawId] || rawId;
      requestMountSection(targetId);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const offset = 88;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const top = targetId === 'home' ? 0 : elementRect - bodyRect - offset;
          if (smoothScrollRef.current) {
            smoothScrollRef.current.scrollToY(top);
          } else {
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      });
    },
    [openPalette]
  );

  // Support shareable #project/<id> URLs & section hash anchors
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      if (hash.startsWith('#project/')) {
        requestMountSection('projects');
        const id = hash.replace('#project/', '');
        const match = projects.find((p) => p.id === id);
        if (match) setSelectedProject(match);
      } else if (hash === '#terminal') {
        openPalette('terminal');
      } else {
        const rawSection = hash.replace('#', '');
        const targetId = SECTION_ALIASES[rawSection] || rawSection;
        if (SECTION_IDS.includes(targetId)) {
          scrollToSection(targetId);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [openPalette, scrollToSection]);

  const handleSelectProject = useCallback((project: Project) => {
    requestMountSection('projects');
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project/${project.id}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const idx = projects.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % projects.length
          : (idx - 1 + projects.length) % projects.length;
      handleSelectProject(projects[nextIdx]);
    },
    [selectedProject, handleSelectProject]
  );

  return (
    <MotionConfig reducedMotion={motionLevel === 'minimal' ? 'always' : 'user'}>
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-clip selection:bg-[var(--accent)]/25 selection:text-[var(--accent-ink)] transition-colors duration-300">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[150] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent)] focus:text-[var(--accent-contrast)] focus:font-semibold focus:text-xs"
        >
          Skip to content
        </a>

        {/* Custom Desktop Cursor */}
        <CustomCursor motionLevel={motionLevel} />

        {/* Subtle CSS Scrim ensuring >=4.5:1 text contrast over persistent fixed canvas */}
        <div className="fixed inset-0 canvas-contrast-scrim z-[1] pointer-events-none" aria-hidden="true" />

        {/* Interactive Cursor Ambient Spotlight */}
        <div className="fixed inset-0 spotlight-overlay z-30 pointer-events-none" aria-hidden="true" />

        {/* Floating Glass Navigation */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          themeMode={themeMode}
          onSetThemeMode={setThemeMode}
          accent={accent}
          onSetAccent={setAccent}
          motionLevel={motionLevel}
          onSetMotionLevel={setMotionLevel}
          onOpenCommandPalette={() => openPalette('search')}
          onPrefetchCommandPalette={() => {
            loadCommandPalette().catch(() => {});
          }}
          onNavigate={scrollToSection}
        />

        {/* Lazy Command Palette + CLI Terminal (Ctrl+K / Cmd+K) */}
        {isPaletteOpen && (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isPaletteOpen}
              initialMode={paletteMode}
              onClose={() => setIsPaletteOpen(false)}
              onSelectProject={handleSelectProject}
              onNavigate={scrollToSection}
              onSetThemeMode={setThemeMode}
              onSetAccent={setAccent}
            />
          </Suspense>
        )}

        {/* Main Sections (Reserved Responsive Heights + Lazy Mounted Below Fold) */}
        <main className="relative z-10">
          <Hero
            theme={theme}
            accent={accent}
            motionLevel={motionLevel}
            onOpenTerminal={() => openPalette('terminal')}
            onPrefetchCommandPalette={() => {
              loadCommandPalette().catch(() => {});
            }}
            onNavigate={scrollToSection}
          />

          <LazySection
            id="projects"
            minHeightClass="min-h-[5272px] md:min-h-[3400px] lg:min-h-[2844px]"
          >
            <Projects
              motionLevel={motionLevel}
              onSelectProject={handleSelectProject}
              highlightedCluster={highlightedCluster}
              highlightedProjectIds={highlightedProjectIds}
              onClearClusterHighlight={clearClusterHighlight}
            />
          </LazySection>

          <LazySection
            id="how-i-build"
            aliasIds={['about', 'expertise']}
            minHeightClass="min-h-[1836px] md:min-h-[1300px] lg:min-h-[1110px]"
          >
            <Expertise
              motionLevel={motionLevel}
              onSelectProject={handleSelectProject}
              highlightedCluster={highlightedCluster}
              onHighlightCluster={handleHighlightCluster}
              onNavigate={scrollToSection}
            />
          </LazySection>

          <LazySection
            id="experience"
            aliasIds={['achievements']}
            minHeightClass="min-h-[5153px] md:min-h-[3400px] lg:min-h-[2764px]"
          >
            <Experience motionLevel={motionLevel} />
          </LazySection>

          <LazySection
            id="github"
            minHeightClass="min-h-[1929px] md:min-h-[1200px] lg:min-h-[955px]"
          >
            <GitHubSection motionLevel={motionLevel} />
          </LazySection>

          <LazySection
            id="contact"
            minHeightClass="min-h-[1590px] md:min-h-[1150px] lg:min-h-[1002px]"
          >
            <Contact motionLevel={motionLevel} />
          </LazySection>
        </main>

        <Footer theme={theme} />

        {/* Project Case Study View / Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
          onNavigateProject={handleNavigateProject}
        />

        {/* Grounded AI Portfolio Assistant */}
        <PortfolioAssistant />
      </div>
    </MotionConfig>
  );
};

export default App;
