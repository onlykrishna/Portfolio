import { useState, useEffect } from 'react';

/**
 * Tracks active visible section via IntersectionObserver to avoid synchronous
 * offsetTop / scrollHeight forced reflows during scroll and initial hydration.
 */
export function useActiveSection(sectionIds: string[], _offset: number = 120): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || 'home');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size === 0) return;

        // Pick section in page order with highest intersection visibility
        let bestId = '';
        let bestScore = -1;
        for (const id of sectionIds) {
          const score = visibleRatios.get(id);
          if (score !== undefined && score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    const observeAll = () => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    observeAll();

    // Re-check if lazy sections mount dynamically
    const mutation = new MutationObserver(() => observeAll());
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}
