import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, FileText } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Tilt } from './fx';
import Waveform from './Waveform';

function Line({ children, delay, className = '' }: { children: string; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className={`block ${className}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay, ease: EASE }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(70%_60%_at_75%_30%,rgba(124,255,107,0.10),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(255,59,79,0.12),transparent)]" />
      <Waveform className="absolute inset-x-0 top-1/2 -z-10 h-[50vh] -translate-y-1/2 opacity-70" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="gutter grid w-full items-center gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <motion.div style={{ y, opacity: fade }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-6 flex flex-wrap gap-2 text-sm">
            <span className="rounded border border-crimson/70 px-2 py-0.5 font-semibold text-crimson">Final year</span>
            <span className="rounded border border-white/15 px-2 py-0.5 text-mist">{profile.degreeShort}</span>
            <span className="rounded border border-white/15 px-2 py-0.5 text-mist">CGPA {profile.cgpa}</span>
          </motion.div>

          <h1 aria-label={profile.name} className="font-display text-[clamp(3.6rem,12vw,10.5rem)] font-black uppercase leading-[0.85] tracking-tight">
            <Line delay={0.35}>{profile.firstLine}</Line>
            <Line delay={0.5} className="outline-text">{profile.secondLine}</Line>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-x-4 font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            {profile.tagline.map((t, i) => (
              <span key={t} className="flex items-center gap-4">{i > 0 && <span aria-hidden className="text-crimson">|</span>}{t}</span>
            ))}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="mt-4 max-w-xl text-lg leading-relaxed text-mist">
            {profile.intro}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollTo('#projects')} className="rounded-full bg-volt px-7 py-3 font-semibold text-ink shadow-[0_0_30px_rgba(124,255,107,0.35)] transition hover:scale-105 active:scale-95">
              See projects
            </button>
            <button onClick={() => scrollTo('#contact')} className="rounded-full border border-white/20 px-7 py-3 font-semibold transition hover:border-volt hover:text-volt">
              Contact me
            </button>
            {profile.resume && (
              <a href={profile.resume} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-mist transition hover:text-bone">
                <FileText className="h-4 w-4" /> Resume
              </a>
            )}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 1, ease: EASE }} className="mx-auto w-full max-w-xs lg:max-w-sm">
          <Tilt max={9} className="aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/15">
            {profile.photo ? (
              <img src={profile.photo} alt="Nandhini Mari M" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center bg-[linear-gradient(160deg,#10301a,#080A09_75%)]">
                <div className="text-center">
                  <span className="font-display text-[6.5rem] font-black leading-none text-volt/80">NM</span>
                  <span className="mt-2 flex items-center justify-center gap-2 text-sm text-mist"><Camera className="h-4 w-4" /> Photo placeholder</span>
                </div>
              </div>
            )}
            <span aria-hidden className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-crimson" />
            <span aria-hidden className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-volt" />
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
