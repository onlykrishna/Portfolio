import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MotionLevel } from '../../hooks/useTheme';

export const SPRING_EASE = [0.16, 1, 0.3, 1] as const;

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
  if (motionLevel === 'minimal') {
    return <div className={className}>{children}</div>;
  }

  const offset = motionLevel === 'reduced' ? 6 : 14;
  const initialOffset =
    direction === 'up'
      ? { y: offset }
      : direction === 'down'
      ? { y: -offset }
      : direction === 'left'
      ? { x: offset }
      : direction === 'right'
      ? { x: -offset }
      : {};

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.02, margin: '120px 0px' }}
      transition={{
        duration: motionLevel === 'reduced' ? 0.2 : 0.38,
        delay: motionLevel === 'reduced' ? 0 : Math.min(delay, 0.12),
        ease: SPRING_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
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
  staggerDelay = 0.09,
  motionLevel = 'full',
}) => {
  if (motionLevel === 'minimal') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.02, margin: '120px 0px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: motionLevel === 'reduced' ? 0.02 : Math.min(staggerDelay, 0.05),
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 12 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: SPRING_EASE },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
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
  if (motionLevel !== 'full') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(8% 0% 8% 0% round 16px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, amount: 0.04, margin: '120px 0px' }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.1), ease: SPRING_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

function isDesktopFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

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
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isStatic = motionLevel !== 'full' || prefersReduced;

  const [revealed, setRevealed] = useState<boolean>(isStatic);

  useEffect(() => {
    if (isStatic) {
      setRevealed(true);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 180) {
      setRevealed(true);
      return;
    }

    const fallbackTimer = window.setTimeout(() => setRevealed(true), 450);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          window.clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px', threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [isStatic]);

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
            <motion.span
              className="inline-block"
              initial={{ y: '65%', opacity: 0 }}
              animate={revealed ? { y: '0%', opacity: 1 } : { y: '65%', opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.045, 0.22),
                ease: SPRING_EASE,
              }}
            >
              {word}
            </motion.span>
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
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (motionLevel !== 'full' || !ref.current || !isDesktopFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={motionLevel === 'full' ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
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
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [glare, setGlare] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (motionLevel !== 'full' || !ref.current || !isDesktopFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    setGlare({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const tiltEnabled =
    motionLevel === 'full' &&
    typeof window !== 'undefined' &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tiltEnabled
          ? { rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }
          : undefined
      }
      className={`relative ${className}`}
    >
      {children}
      {tiltEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            opacity: glare.active ? 0.55 : 0,
            background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.12), transparent 65%)`,
          }}
        />
      )}
    </motion.div>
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
  const isInView = useInView(ref, { once: true, amount: 0.05, margin: '160px 0px' });
  const [value, setValue] = useState(motionLevel === 'minimal' ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (motionLevel === 'minimal') {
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
  }, [isInView, target, motionLevel]);

  return (
    <span ref={ref}>
      {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
      {suffix}
    </span>
  );
};
