import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, skillGroups, type Project } from '../data/portfolio';
import { EASE, Section, SectionHeading } from './fx';

export default function Skills({ onOpen }: { onOpen: (p: Project) => void }) {
  const [cat, setCat] = useState(0);
  const [active, setActive] = useState(skillGroups[0].skills[0].name);
  const group = skillGroups[cat];
  const skill = group.skills.find((s) => s.name === active) ?? group.skills[0];
  const used = projects.filter((p) => skill.keys?.some((k) => p.stack.includes(k)));

  const pick = (i: number) => { setCat(i); setActive(skillGroups[i].skills[0].name); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowRight') pick((i + 1) % skillGroups.length);
    if (e.key === 'ArrowLeft') pick((i - 1 + skillGroups.length) % skillGroups.length);
  };

  return (
    <Section id="skills">
      <SectionHeading title="Skills" text="Pick a group, then a skill. Skills used in a showcased project link straight to it." />
      <div className="gutter">
        <div role="tablist" aria-label="Skill groups" className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0">
          {skillGroups.map((g, i) => (
            <button key={g.id} role="tab" aria-selected={i === cat} tabIndex={i === cat ? 0 : -1} onKeyDown={(e) => onKey(e, i)} onClick={() => pick(i)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 font-semibold transition ${i === cat ? 'text-ink' : 'text-mist hover:text-bone'}`}>
              {i === cat && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-volt" transition={{ duration: 0.45, ease: EASE }} />}
              <span className="relative">{g.title}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul key={group.id} role="tabpanel" initial="hidden" animate="show" exit={{ opacity: 0 }} transition={{ staggerChildren: 0.07 }}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.skills.map((s) => {
              const on = s.name === skill.name;
              return (
                <motion.li key={s.name} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                  <button onClick={() => setActive(s.name)} aria-pressed={on}
                    className={`relative w-full overflow-hidden rounded-xl p-6 text-left ring-1 transition duration-300 ${on ? 'bg-panel-2 ring-volt/70 shadow-[0_0_40px_-12px_rgba(124,255,107,0.5)]' : 'bg-panel ring-white/10 hover:ring-white/30'}`}>
                    <motion.span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-volt to-crimson"
                      initial={{ scaleX: 0 }} animate={{ scaleX: on ? 1 : 0.18 }} transition={{ duration: 0.6, ease: EASE }} />
                    <span className="font-display text-4xl font-extrabold uppercase leading-none">{s.name}</span>
                    <span className="mt-3 block text-sm text-mist">{group.title}</span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>

        <div aria-live="polite" className="mt-6 min-h-16">
          {used.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-mist">{skill.name} is used in</span>
              {used.map((p) => (
                <button key={p.id} onClick={() => onOpen(p)} className="rounded-full border border-volt/40 px-4 py-1.5 text-sm text-volt transition hover:bg-volt hover:text-ink">{p.title}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
