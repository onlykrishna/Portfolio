import { useState, useEffect, useCallback } from 'react';

export type ThemeMode = 'dark' | 'light' | 'system';
export type ResolvedTheme = 'dark' | 'light';
export type Theme = ResolvedTheme;
export type AccentColor = 'cyan' | 'blue' | 'violet' | 'mono' | 'lime';
export type MotionLevel = 'full' | 'reduced' | 'minimal';

const THEME_KEY = 'km-theme-mode';
const ACCENT_KEY = 'km-accent-color';
const MOTION_KEY = 'km-motion-level';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialThemeMode(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const v = window.localStorage.getItem(THEME_KEY);
    if (v === 'dark' || v === 'light' || v === 'system') return v;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function getInitialAccent(): AccentColor {
  if (typeof window === 'undefined') return 'cyan';
  try {
    const v = window.localStorage.getItem(ACCENT_KEY);
    if (v === 'cyan' || v === 'blue' || v === 'violet' || v === 'mono' || v === 'lime') {
      return v;
    }
  } catch {
    // ignore
  }
  return 'cyan';
}

function getInitialMotionLevel(): MotionLevel {
  if (typeof window === 'undefined') return 'full';
  try {
    const v = window.localStorage.getItem(MOTION_KEY);
    if (v === 'full' || v === 'reduced' || v === 'minimal') return v;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'reduced';
    }
  } catch {
    // ignore
  }
  return 'full';
}

export function useTheme() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);
  const [accent, setAccent] = useState<AccentColor>(getInitialAccent);
  const [motionLevel, setMotionLevel] = useState<MotionLevel>(getInitialMotionLevel);

  const theme: ResolvedTheme = themeMode === 'system' ? systemTheme : themeMode;

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'light' : 'dark');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    root.setAttribute('data-accent', accent);
    root.setAttribute('data-motion', motionLevel);

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#05070B' : '#F8FAFC');
    }

    try {
      window.localStorage.setItem(THEME_KEY, themeMode);
      window.localStorage.setItem(ACCENT_KEY, accent);
      window.localStorage.setItem(MOTION_KEY, motionLevel);
    } catch {
      // ignore
    }
  }, [theme, themeMode, accent, motionLevel]);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => {
      const resolved = prev === 'system' ? getSystemTheme() : prev;
      return resolved === 'dark' ? 'light' : 'dark';
    });
  }, []);

  return {
    theme,
    themeMode,
    setThemeMode,
    toggleTheme,
    accent,
    setAccent,
    motionLevel,
    setMotionLevel,
  };
}
