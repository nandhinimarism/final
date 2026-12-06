import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';

interface Ctx { scrollTo: (target: string | number) => void; lock: () => void; unlock: () => void }
const SmoothCtx = createContext<Ctx>({ scrollTo: () => {}, lock: () => {}, unlock: () => {} });

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.current = l;
    let raf = 0;
    const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null; };
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    if (lenis.current) lenis.current.scrollTo(target, { offset: typeof target === 'string' ? -56 : 0, duration: 1.4 });
    else if (typeof target === 'number') window.scrollTo({ top: target });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const lock = useCallback(() => {
    if (locks.current++ === 0) { lenis.current?.stop(); document.body.style.overflow = 'hidden'; }
  }, []);
  const unlock = useCallback(() => {
    if (--locks.current <= 0) { locks.current = 0; lenis.current?.start(); document.body.style.overflow = ''; }
  }, []);

  const value = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);
  return <SmoothCtx.Provider value={value}>{children}</SmoothCtx.Provider>;
}

export const useSmoothScroll = () => useContext(SmoothCtx);

export function useScrollLock(active: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}
