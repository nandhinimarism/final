import { Trophy } from 'lucide-react';
import { achievements } from '../data/portfolio';
import { Section, SectionHeading } from './fx';

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading title="Achievements" text="Hackathons, innovation challenges and recognition." />
      <div className="gutter">
        {achievements.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a) => (
              <li key={a.id} className="rounded-2xl bg-panel p-6 ring-1 ring-white/10">
                <Trophy className="h-7 w-7 text-volt" aria-hidden />
                <h3 className="mt-6 font-display text-3xl font-extrabold uppercase leading-none">{a.title}</h3>
                <p className="mt-2 text-mist">{a.event}</p>
                {a.note && <p className="mt-3 text-sm text-mist">{a.note}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-white/20 p-8 sm:flex-row sm:items-center">
            <Trophy className="h-10 w-10 shrink-0 text-volt" strokeWidth={1.5} aria-hidden />
            <div>
              <h3 className="font-display text-3xl font-bold uppercase">Hackathons and challenges</h3>
              <p className="mt-1 max-w-xl text-mist">I enjoy taking part in innovation challenges. Participation and awards will be listed here.</p>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
