import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let tickerHandler: ((time: number) => void) | null = null;

export function initSmoothScroll(reducedMotion: boolean): () => void {
  if (typeof window === 'undefined') return () => {};

  const onSectionMounted = () => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };
  window.addEventListener('km:section-mounted', onSectionMounted);

  if (reducedMotion) {
    return () => {
      window.removeEventListener('km:section-mounted', onSectionMounted);
    };
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  activeLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  tickerHandler = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerHandler);
  gsap.ticker.lagSmoothing(0);

  return () => {
    window.removeEventListener('km:section-mounted', onSectionMounted);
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
