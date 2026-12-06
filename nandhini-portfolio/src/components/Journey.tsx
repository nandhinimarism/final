import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { education, experience, type TimelineItem } from '../data/portfolio';
import { Section, SectionHeading } from './fx';

function Lane({ title, items }: { title: string; items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <div ref={ref}>
      <h3 className="mb-8 font-display text-3xl font-bold uppercase">{title}</h3>
      <div className="relative pl-9">
        <span aria-hidden className="absolute bottom-1 left-[7px] top-1 w-px bg-white/10" />
        <motion.span aria-hidden style={{ height }} className="absolute left-[7px] top-1 w-px bg-volt shadow-[0_0_12px_#7CFF6B]" />
        <ul className="space-y-10">
          {items.map((it) => (
            <li key={it.id} className="relative">
              <span aria-hidden className="absolute -left-9 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-volt bg-ink"><span className="h-1.5 w-1.5 rounded-full bg-volt" /></span>
              {it.period && <p className="text-sm font-semibold text-crimson">{it.period}</p>}
              <h4 className="mt-0.5 flex items-start gap-2 text-xl font-semibold leading-snug"><it.icon className="mt-1 h-5 w-5 shrink-0 text-volt" aria-hidden />{it.title}</h4>
              <p className="mt-1 text-mist">{it.org}</p>
              {it.badge && <span className="mt-3 inline-block rounded-full bg-volt/10 px-3 py-1 text-sm font-semibold text-volt">{it.badge}</span>}
              {it.note && <p className="mt-2 max-w-md text-sm text-mist">{it.note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <Section id="journey">
      <SectionHeading title="Journey" text="Where I study, and where I have trained and interned." />
      <div className="gutter grid gap-16 md:grid-cols-2">
        <Lane title="Education" items={education} />
        <Lane title="Experience" items={experience} />
      </div>
    </Section>
  );
}
