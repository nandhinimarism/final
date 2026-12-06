import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { viewerProfiles, type ProfileId } from '../data/portfolio';
import { EASE } from './fx';

export default function ProfileSelect({ onPick }: { onPick: (id: ProfileId) => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= viewerProfiles.length) onPick(viewerProfiles[n - 1].id);
      if (e.key === 'Escape') onPick('explorer');
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onPick]);

  return (
    <motion.div
      role="dialog"
      aria-label="Choose how to explore"
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-y-auto bg-ink px-5 py-16"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(124,255,107,0.12),transparent)]" />
      <h1 className="relative text-center font-display text-5xl font-extrabold uppercase leading-none sm:text-7xl">How would you like to explore?</h1>
      <p className="relative mt-4 max-w-md text-center text-mist">The view only changes what comes first. Everything stays in the portfolio.</p>

      <ul className="relative mt-12 grid w-full max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {viewerProfiles.map((p, i) => (
          <motion.li key={p.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: EASE }}>
            <button autoFocus={i === 0} onClick={() => onPick(p.id)}
              className="group flex w-full flex-col items-center gap-4 rounded-2xl p-3 text-center transition hover:bg-white/[0.04]">
              <span className="grid aspect-square w-full place-items-center rounded-xl ring-2 ring-transparent transition duration-300 group-hover:scale-105 group-hover:ring-bone group-focus-visible:ring-bone"
                style={{ background: `linear-gradient(145deg, ${p.color}33, #0b0f0d 85%)` }}>
                <p.icon className="h-1/3 w-1/3" style={{ color: p.color }} strokeWidth={1.5} />
              </span>
              <span>
                <span className="block font-display text-2xl font-bold uppercase tracking-wide">{p.name}</span>
                <span className="mt-1 block text-sm text-mist">{p.blurb}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
      <p className="relative mt-10 hidden text-sm text-smoke sm:block">Press 1 to 4 to choose, or Esc for the full story.</p>
    </motion.div>
  );
}
