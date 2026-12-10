interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g' | string;
}

export function isConstrainedConnection(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  const t = (conn.effectiveType || '').toLowerCase();
  return t === 'slow-2g' || t === '2g' || t === '3g';
}

/**
 * Waits until `window` 'load' completes and a subsequent `requestIdleCallback`
 * (with timeout fallback) fires so hero LCP image and web fonts finish before
 * secondary JS chunks (R3F / GSAP / Lenis) begin downloading.
 */
export function afterLoadIdle(callback: () => void, idleTimeoutMs = 400): () => void {
  if (typeof window === 'undefined') return () => {};
  let cancelled = false;
  let idleHandle: number | null = null;
  let timerHandle: number | null = null;

  const scheduleIdle = () => {
    if (cancelled) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      idleHandle = w.requestIdleCallback(
        () => {
          if (!cancelled) callback();
        },
        { timeout: idleTimeoutMs }
      );
    } else {
      timerHandle = window.setTimeout(() => {
        if (!cancelled) callback();
      }, 180);
    }
  };

  const onLoad = () => {
    scheduleIdle();
  };

  if (document.readyState === 'complete') {
    scheduleIdle();
  } else {
    window.addEventListener('load', onLoad, { once: true });
  }

  return () => {
    cancelled = true;
    window.removeEventListener('load', onLoad);
    const w = window as Window & { cancelIdleCallback?: (id: number) => void };
    if (idleHandle !== null && typeof w.cancelIdleCallback === 'function') {
      w.cancelIdleCallback(idleHandle);
    }
    if (timerHandle !== null) {
      window.clearTimeout(timerHandle);
    }
  };
}
