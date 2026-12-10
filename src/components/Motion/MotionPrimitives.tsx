import React, { useEffect, useRef, useState } from 'react';
import { MotionLevel } from '../../hooks/useTheme';

export const SPRING_EASE = [0.16, 1, 0.3, 1] as const;

function isDesktopFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useIntersectionReveal(
  ref: React.RefObject<HTMLElement | null>,
  disabled: boolean,
  rootMargin = '160px 0px'
): boolean {
  const [visible, setVisible] = useState<boolean>(disabled);

  useEffect(() => {
    if (disabled) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 180) {
      setVisible(true);
      return;
    }

    const fallback = window.setTimeout(() => setVisible(true), 450);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          window.clearTimeout(fallback);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [ref, disabled, rootMargin]);

  return visible;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  motionLevel?: MotionLevel;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const disabled = motionLevel === 'minimal' || prefersReducedMotion();
  const visible = useIntersectionReveal(ref, disabled);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  const offset = motionLevel === 'reduced' ? 6 : 14;
  const hiddenTransform =
    direction === 'up'
      ? `translate3d(0, ${offset}px, 0)`
      : direction === 'down'
      ? `translate3d(0, -${offset}px, 0)`
      : direction === 'left'
      ? `translate3d(${offset}px, 0, 0)`
      : direction === 'right'
      ? `translate3d(-${offset}px, 0, 0)`
      : 'none';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `opacity ${motionLevel === 'reduced' ? 200 : 380}ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.round(
          Math.min(delay, 0.12) * 1000
        )}ms, transform ${motionLevel === 'reduced' ? 200 : 380}ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.round(
          Math.min(delay, 0.12) * 1000
        )}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  motionLevel?: MotionLevel;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const disabled = motionLevel === 'minimal' || prefersReducedMotion();
  const visible = useIntersectionReveal(ref, disabled);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      data-revealed={visible ? '1' : '0'}
      className={className}
    >
      {children}
    </div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={className}>{children}</div>
);

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  motionLevel?: MotionLevel;
}

export const ClipReveal: React.FC<ClipRevealProps> = ({
  children,
  className = '',
  delay = 0,
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const disabled = motionLevel !== 'full' || prefersReducedMotion();
  const visible = useIntersectionReveal(ref, disabled);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={{
        clipPath: visible
          ? 'inset(0% 0% 0% 0% round 16px)'
          : 'inset(6% 0% 6% 0% round 16px)',
        transition: `clip-path 420ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.round(
          Math.min(delay, 0.1) * 1000
        )}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
};

interface SplitTextRevealProps {
  text: string;
  className?: string;
  motionLevel?: MotionLevel;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  motionLevel = 'full',
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isStatic = motionLevel !== 'full' || prefersReducedMotion();
  const revealed = useIntersectionReveal(containerRef, isStatic, '220px 0px');

  if (isStatic) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      <span className="sr-only">{text}</span>
      <span ref={containerRef} aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em]">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
            <span
              className="inline-block"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 65%, 0)',
                transition: `opacity 480ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(idx * 45, 220)}ms, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(idx * 45, 220)}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
};

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  motionLevel?: MotionLevel;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.28,
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (motionLevel !== 'full' || !ref.current || !isDesktopFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transition = 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)';
    ref.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)';
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </div>
  );
};

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  motionLevel?: MotionLevel;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const tiltEnabled = motionLevel === 'full' && !prefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !ref.current || !isDesktopFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - ny) * 10).toFixed(2);
    const ry = ((nx - 0.5) * 10).toFixed(2);
    ref.current.style.transition = 'transform 120ms ease-out';
    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = '0.55';
      glareRef.current.style.background = `radial-gradient(360px circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255,255,255,0.12), transparent 65%)`;
    }
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transition = 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)';
      ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltEnabled ? { transformStyle: 'preserve-3d' } : undefined}
      className={`relative ${className}`}
    >
      {children}
      {tiltEnabled && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{ opacity: 0 }}
        />
      )}
    </div>
  );
};

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  motionLevel?: MotionLevel;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  suffix = '',
  motionLevel = 'full',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const disabled = motionLevel === 'minimal' || prefersReducedMotion();
  const isInView = useIntersectionReveal(ref, disabled);
  const [value, setValue] = useState(disabled ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (disabled) {
      setValue(target);
      return;
    }

    const duration = motionLevel === 'reduced' ? 300 : 650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, motionLevel, disabled]);

  return (
    <span ref={ref}>
      {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
      {suffix}
    </span>
  );
};
