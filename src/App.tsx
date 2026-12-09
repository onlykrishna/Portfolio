import React, { Suspense, lazy, useEffect, useState, useCallback } from 'react';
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

const CommandPalette = lazy(() =>
  import('./components/CommandPalette/CommandPalette').then((m) => ({ default: m.CommandPalette }))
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

  const openPalette = useCallback((mode: PaletteMode = 'search') => {
    setPaletteMode(mode);
    setIsPaletteOpen(true);
  }, []);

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

  // Support shareable #project/<id> URLs & section aliases
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        requestMountSection('projects');
        const id = hash.replace('#project/', '');
        const match = projects.find((p) => p.id === id);
        if (match) setSelectedProject(match);
      } else if (hash === '#terminal') {
        openPalette('terminal');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [openPalette]);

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
          window.scrollTo({
            top: targetId === 'home' ? 0 : elementRect - bodyRect - offset,
            behavior: 'smooth',
          });
        }
      });
    },
    [openPalette]
  );

  return (
    <MotionConfig reducedMotion={motionLevel === 'minimal' ? 'always' : 'user'}>
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-hidden selection:bg-[var(--accent)]/25 selection:text-[var(--accent-ink)] transition-colors duration-300">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[150] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent)] focus:text-[var(--accent-contrast)] focus:font-semibold focus:text-xs"
        >
          Skip to content
        </a>

        {/* Custom Desktop Cursor */}
        <CustomCursor motionLevel={motionLevel} />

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

        {/* Main Sections (Strict Phase 2 Ordering + Lazy Mounted Below Fold) */}
        <main className="relative z-10">
          <Hero
            theme={theme}
            accent={accent}
            motionLevel={motionLevel}
            onOpenTerminal={() => openPalette('terminal')}
          />

          <LazySection id="projects" minHeight="780px">
            <Projects motionLevel={motionLevel} onSelectProject={handleSelectProject} />
          </LazySection>

          <LazySection id="how-i-build" aliasIds={['about', 'expertise']} minHeight="680px">
            <Expertise motionLevel={motionLevel} onSelectProject={handleSelectProject} />
          </LazySection>

          <LazySection id="experience" aliasIds={['achievements']} minHeight="720px">
            <Experience motionLevel={motionLevel} />
          </LazySection>

          <LazySection id="github" minHeight="560px">
            <GitHubSection motionLevel={motionLevel} />
          </LazySection>

          <LazySection id="contact" minHeight="560px">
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
