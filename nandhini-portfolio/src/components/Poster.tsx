import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';

const ACCENT = {
  volt: ['#7CFF6B', '#0d2e14'],
  crimson: ['#FF3B4F', '#33090f'],
  bone: ['#F1F4EF', '#1c211e'],
} as const;

/** Poster art. Uses project.image when provided, otherwise a generated placeholder. */
export default function Poster({ project, layoutId, className = '' }: { project: Project; layoutId?: string; className?: string }) {
  const [a, b] = ACCENT[project.accent];
  const Icon = project.icon;
  return (
    <motion.div layoutId={layoutId} className={`relative isolate overflow-hidden rounded-xl ${className}`} style={{ background: `linear-gradient(160deg, ${b}, #080A09 88%)` }}>
      {project.image ? (
        <img src={project.image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      ) : (
        <>
          <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-[0.16]">
            <defs>
              <pattern id={`trace-${project.id}`} width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M0 24H14L22 32H48M24 0V14L32 22V48" fill="none" stroke={a} strokeWidth="1" />
                <circle cx="22" cy="32" r="2" fill={a} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#trace-${project.id})`} />
          </svg>
          <Icon aria-hidden className="absolute -right-8 top-[18%] -z-10 h-[62%] w-[62%] opacity-25" style={{ color: a }} strokeWidth={0.9} />
        </>
      )}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      <div className="flex h-full flex-col justify-between p-4 sm:p-5">
        <span className="w-fit rounded border px-2 py-0.5 text-xs font-semibold" style={{ borderColor: `${a}88`, color: a }}>{project.category}</span>
        <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.95] sm:text-[2rem]">{project.title}</h3>
      </div>
    </motion.div>
  );
}
