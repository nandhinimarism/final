import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { sectionMeta, viewerProfiles, type ProfileId, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

export default function Navbar({ order, profileId, onSwitch }: { order: SectionId[]; profileId: ProfileId; onSwitch: () => void }) {
  const { scrollTo } = useSmoothScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const current = viewerProfiles.find((p) => p.id === profileId)!;

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const go = (id: string) => { setOpen(false); window.setTimeout(() => scrollTo(`#${id}`), open ? 250 : 0); };
  const links = [...order.map((id) => ({ id, label: sectionMeta[id].label })), { id: 'contact', label: 'Contact' }];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${solid ? 'bg-ink/80 backdrop-blur-xl' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}>
      <motion.div aria-hidden style={{ scaleX: bar }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-crimson to-volt" />
      <nav aria-label="Primary" className="gutter flex h-16 items-center justify-between">
        <button onClick={() => scrollTo(0)} aria-label="Back to top" className="flex items-center gap-2 font-display text-2xl font-black tracking-wide">
          <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden><path d="M6 36h12l6-18 8 30 6-22 4 10h16" fill="none" stroke="#7CFF6B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          NANDHINI
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}><button onClick={() => go(l.id)} className="rounded-full px-4 py-2 text-sm text-mist transition hover:bg-white/5 hover:text-bone">{l.label}</button></li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onSwitch} aria-label={`Viewing as ${current.name}. Change view`} className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-sm text-mist transition hover:border-volt/60 hover:text-bone">
            <current.icon className="h-4 w-4" style={{ color: current.color }} />
            <span className="hidden sm:inline">{current.name}</span>
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-full lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="gutter overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden">
            {links.map((l) => (
              <li key={l.id}><button onClick={() => go(l.id)} className="block w-full py-4 text-left font-display text-3xl font-bold uppercase">{l.label}</button></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
