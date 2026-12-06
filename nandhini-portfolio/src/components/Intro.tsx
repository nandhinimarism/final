import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE } from './fx';

const LINE = 'M0 110 H430 L470 110 L500 50 L535 180 L565 20 L600 110 H640 L670 80 L700 110 H1200';
const SPIKE = 'M470 110 L500 50 L535 180 L565 20 L600 110';

/** Opening: a flat line, one surge of current, then the name resolves out of the signal. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = window.setTimeout(() => setReady(true), reduce ? 200 : 4300);
    const auto = window.setTimeout(onDone, reduce ? 1800 : 8500);
    const key = (e: KeyboardEvent) => { if (['Enter', 'Escape', ' '].includes(e.key)) onDone(); };
    window.addEventListener('keydown', key);
    return () => { clearTimeout(show); clearTimeout(auto); window.removeEventListener('keydown', key); };
  }, [onDone, reduce]);

  const d = reduce ? 0 : 1;
  return (
    <motion.div
      role="dialog"
      aria-label="Opening animation"
      className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-ink"
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(14px)' }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <button onClick={onDone} className="absolute right-5 top-5 rounded-full px-4 py-2 text-sm text-mist transition hover:text-bone sm:right-8 sm:top-8">
        Skip intro
      </button>

      <div className="w-full max-w-6xl px-5">
        <svg viewBox="0 0 1200 220" className="w-full overflow-visible" aria-hidden>
          <motion.path d={LINE} pathLength={1} fill="none" stroke="#7CFF6B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 8px rgba(124,255,107,0.8))', strokeDasharray: 1 }}
            initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2 * d, delay: 0.3 * d, ease: 'easeInOut' }} />
          <motion.path d={SPIKE} pathLength={1} fill="none" stroke="#FF3B4F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 10px rgba(255,59,79,0.9))', strokeDasharray: 1 }}
            initial={{ strokeDashoffset: 1, opacity: 0 }} animate={{ strokeDashoffset: 0, opacity: 1 }} transition={{ duration: 0.5 * d, delay: 1.1 * d }} />
        </svg>

        <h1 aria-label={profile.name} className="mt-4 flex flex-wrap justify-center font-display text-[clamp(2.6rem,9vw,7.5rem)] font-black uppercase leading-none tracking-tight">
          {profile.name.split('').map((ch, i) => (
            <motion.span key={i} aria-hidden
              initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7 * d, delay: (2.2 + i * 0.045) * d, ease: EASE }}>
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </h1>

        <motion.p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-base text-mist sm:text-lg"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.4 * d, duration: 0.8 * d }}>
          {profile.tagline.map((t, i) => (
            <span key={t} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden className="text-crimson">|</span>}
              {t}
            </span>
          ))}
        </motion.p>

        <div className="mt-10 flex h-12 justify-center">
          {ready && (
            <motion.button autoFocus onClick={onDone}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              className="rounded-full bg-volt px-8 py-3 font-semibold text-ink shadow-[0_0_30px_rgba(124,255,107,0.45)]">
              Enter portfolio
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
