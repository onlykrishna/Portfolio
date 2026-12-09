import React, { useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  id: string;
  minHeight?: string;
  children: React.ReactNode;
  aliasIds?: string[];
}

export function requestMountSection(id: string) {
  window.dispatchEvent(new CustomEvent('km:mount-section', { detail: { id } }));
}

/**
 * Defers mounting of heavy below-the-fold React subtrees until the placeholder
 * approaches the viewport (or is explicitly jumped to via nav/hash/Cmd+K),
 * keeping initial DOM size well under ~1,200 nodes while preserving Phase 3
 * ScrollTrigger compatibility (intentionally avoids CSS content-visibility).
 */
export const LazySection: React.FC<LazySectionProps> = ({
  id,
  minHeight = '420px',
  children,
  aliasIds = [],
}) => {
  const [shouldMount, setShouldMount] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const hash = window.location.hash.replace('#', '');
    if (hash === id || aliasIds.includes(hash)) return true;
    return false;
  });
  const anchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldMount) return;

    const handleForceMount = (e: Event) => {
      const targetId = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!targetId || targetId === id || aliasIds.includes(targetId)) {
        setShouldMount(true);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === id || aliasIds.includes(hash)) {
        setShouldMount(true);
      }
    };

    window.addEventListener('km:mount-section', handleForceMount);
    window.addEventListener('hashchange', handleHashChange);

    if (!('IntersectionObserver' in window) || !anchorRef.current) {
      setShouldMount(true);
      return () => {
        window.removeEventListener('km:mount-section', handleForceMount);
        window.removeEventListener('hashchange', handleHashChange);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '650px 0px' }
    );

    observer.observe(anchorRef.current);

    return () => {
      observer.disconnect();
      window.removeEventListener('km:mount-section', handleForceMount);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [shouldMount, id, aliasIds]);

  if (shouldMount) {
    return <>{children}</>;
  }

  return (
    <div
      id={id}
      ref={anchorRef}
      style={{ minHeight }}
      className="w-full"
      aria-busy="true"
    />
  );
};
