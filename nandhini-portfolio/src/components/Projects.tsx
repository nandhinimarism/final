import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { Section, SectionHeading, Tilt } from './fx';
import Poster from './Poster';

export default function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const rail = useRef<HTMLUListElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 8);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const page = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' });
  const arrow = 'absolute top-1/3 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/80 ring-1 ring-white/15 backdrop-blur transition hover:bg-volt hover:text-ink [@media(hover:hover)]:grid';

  return (
    <Section id="projects">
      <SectionHeading title="Projects" text="Six builds across healthcare, wearables, communication, simulation, computer vision and embedded systems. Open any poster for details." />
      <div className="group/rail relative">
        {canLeft && <button aria-label="Scroll projects left" onClick={() => page(-1)} className={`${arrow} left-3`}><ChevronLeft /></button>}
        {canRight && <button aria-label="Scroll projects right" onClick={() => page(1)} className={`${arrow} right-3`}><ChevronRight /></button>}
        <ul ref={rail} className="rail poster-rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-4 sm:gap-6">
          {projects.map((p) => (
            <li key={p.id} className="poster w-[68vw] shrink-0 snap-start sm:w-[300px] lg:w-[320px]">
              <button onClick={() => onOpen(p)} aria-label={`Open details for ${p.title}`} className="block w-full text-left">
                <Tilt className="rounded-xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(124,255,107,0.35)]">
                  <Poster project={p} layoutId={`poster-${p.id}`} className="aspect-[2/3] w-full ring-1 ring-white/10 transition group-hover/tilt:ring-volt/60" />
                </Tilt>
                <p className="mt-4 text-sm leading-relaxed text-mist">{p.short}</p>
                <span className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => <span key={s} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-bone/80">{s}</span>)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
