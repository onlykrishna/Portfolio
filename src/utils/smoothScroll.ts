import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { sceneRigState } from '../components/HeroScene3D/sceneRigState';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let tickerHandler: ((time: number) => void) | null = null;

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function initSmoothScroll(reducedMotion: boolean): () => void {
  if (typeof window === 'undefined') return () => {};

  const triggers: ScrollTrigger[] = [];

  const updateProgressBar = (progress: number) => {
    const bar = document.getElementById('scroll-progress-bar');
    if (bar) {
      bar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }
  };

  if (!reducedMotion) {
    // Master ScrollTrigger scrubbing camera rig, cluster morph, and section contrast dimming without React re-renders
    const mainTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        const p = self.progress;
        sceneRigState.scrollProgress = p;
        updateProgressBar(p);

        // Mobile / lite tier gets simplified scroll motion only
        if (sceneRigState.isLite) {
          sceneRigState.camZ = 9.2 - smoothStep(0, 0.6, p) * 0.8 + smoothStep(0.6, 1, p) * 1.1;
          sceneRigState.sectionDim = smoothStep(0.12, 0.28, p) * 0.82;
          sceneRigState.rotYOffset = p * 1.1;
          sceneRigState.morphFactor = 0;
        } else {
          // Desktop: Hero (0..0.2) -> Selected Work (0.2..0.44) -> How I Build 5-cluster morph (0.44..0.68) -> Contact (0.68..1)
          const enterWork = smoothStep(0.14, 0.28, p);
          const enterBuild = smoothStep(0.38, 0.52, p);
          const exitBuild = smoothStep(0.66, 0.8, p);

          sceneRigState.morphFactor = Math.max(0, enterBuild - exitBuild * 0.55);
          sceneRigState.sectionDim = Math.max(
            0.05,
            enterWork * 0.84 - (enterBuild - exitBuild) * 0.72
          );
          sceneRigState.camZ = 7.8 + enterWork * 0.7 - enterBuild * 1.45 + exitBuild * 1.65;
          sceneRigState.camX = -enterWork * 0.45 + enterBuild * 0.85 - exitBuild * 0.4;
          sceneRigState.camY = enterBuild * 0.2 - exitBuild * 0.45;
          sceneRigState.rotYOffset = p * 2.4;
        }

        sceneRigState.invalidate?.();
      },
    });
    triggers.push(mainTrigger);
  }

  const onSectionMounted = () => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };
  window.addEventListener('km:section-mounted', onSectionMounted);

  if (reducedMotion) {
    // Still track thin progress bar statically without Lenis/camera scrub
    const onNativeScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      updateProgressBar(window.scrollY / max);
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    onNativeScroll();
    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('km:section-mounted', onSectionMounted);
      triggers.forEach((t) => t.kill());
    };
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  activeLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  // Allow keyboard scroll keys (Home/End/PageUp/PageDown/Space) to preempt active Lenis inertia immediately
  const onKeyboardScroll = (e: KeyboardEvent) => {
    if (e.key === 'Home' || e.key === 'End' || e.key === 'PageUp' || e.key === 'PageDown' || e.key === ' ') {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !(document.activeElement as HTMLElement)?.isContentEditable) {
        lenis.reset();
      }
    }
  };
  window.addEventListener('keydown', onKeyboardScroll, { capture: true, passive: true });

  tickerHandler = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerHandler);
  gsap.ticker.lagSmoothing(0);

  return () => {
    window.removeEventListener('keydown', onKeyboardScroll, { capture: true });
    window.removeEventListener('km:section-mounted', onSectionMounted);
    triggers.forEach((t) => t.kill());
    if (tickerHandler) {
      gsap.ticker.remove(tickerHandler);
      tickerHandler = null;
    }
    lenis.destroy();
    activeLenis = null;
  };
}

export function pauseSmoothScroll() {
  activeLenis?.stop();
}

export function resumeSmoothScroll() {
  activeLenis?.start();
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

export function scrollToY(top: number, immediate = false) {
  if (activeLenis) {
    activeLenis.scrollTo(top, { immediate });
  } else {
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  }
}
