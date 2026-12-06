import { leadership } from '../data/portfolio';
import { Section, SectionHeading, Tilt } from './fx';

export default function Leadership() {
  return (
    <Section id="leadership">
      <SectionHeading title="Leadership" text="Roles I hold across my college, department and the National Cadet Corps." />
      <ul className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-6 [perspective:1200px]">
        {leadership.map((l, i) => (
          <li key={l.id} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
            <Tilt max={5} className="h-full rounded-2xl">
              <article className="flex h-full min-h-44 flex-col justify-between rounded-2xl bg-panel p-6 ring-1 ring-white/10 transition duration-300 group-hover/tilt:ring-crimson/60">
                <l.icon className="h-8 w-8 text-crimson" strokeWidth={1.5} aria-hidden />
                <div className="mt-8">
                  <h3 className="font-display text-3xl font-extrabold uppercase leading-none">{l.role}</h3>
                  <p className="mt-2 text-mist">{l.org}</p>
                </div>
              </article>
            </Tilt>
          </li>
        ))}
      </ul>
    </Section>
  );
}
