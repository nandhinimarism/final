import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageIcon, X } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import Poster from './Poster';

export default function ProjectModal({ project, onClose, onSwitch }: { project: Project; onClose: () => void; onSwitch: (p: Project) => void }) {
  useScrollLock(true);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const idx = projects.findIndex((p) => p.id === project.id);
  const go = (d: number) => onSwitch(projects[(idx + d + projects.length) % projects.length]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    return () => prev?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          onClick={(e) => e.stopPropagation()}
          className="relative mx-auto min-h-full max-w-5xl bg-panel p-5 sm:my-8 sm:min-h-0 sm:rounded-2xl sm:p-8"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => go(1)} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
            </div>
            <button ref={closeBtn} onClick={onClose} aria-label="Close project details" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-crimson"><X className="h-5 w-5" /></button>
          </div>

          <div className="grid gap-8 md:grid-cols-[300px_1fr]">
            <Poster project={project} layoutId={`poster-${project.id}`} className="mx-auto aspect-[2/3] w-full max-w-[300px] ring-1 ring-white/10 md:mx-0" />

            <motion.div key={project.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
              <p className="text-sm font-semibold text-crimson">{project.category}</p>
              <h2 id="project-title" className="mt-1 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">{project.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-mist">{project.blurb}</p>

              <h3 className="mt-8 font-display text-2xl font-bold uppercase">What it does</h3>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-bone/90"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />{h}</li>
                ))}
              </ul>

              <h3 className="mt-8 font-display text-2xl font-bold uppercase">Built with</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((s) => <li key={s} className="rounded-full border border-volt/40 px-3 py-1 text-sm text-volt">{s}</li>)}
              </ul>

              {project.links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 font-semibold text-ink transition hover:scale-105">
                      {l.label} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[1, 2].map((n) => (
              <div key={n} className="grid aspect-video place-items-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-sm text-smoke">
                <span className="flex items-center gap-2"><ImageIcon className="h-4 w-4" /> Project image placeholder</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
