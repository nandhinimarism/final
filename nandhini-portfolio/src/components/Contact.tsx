import { useState } from 'react';
import { ArrowUp, Check, Copy, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { contact, profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { Section } from './fx';
import Waveform from './Waveform';

export default function Contact({ onReplay }: { onReplay: () => void }) {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  const channels = [
    contact.email && { label: 'Email me', href: `mailto:${contact.email}`, icon: Mail, external: false },
    contact.linkedin && { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin, external: true },
    contact.github && { label: 'GitHub', href: contact.github, icon: Github, external: true },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail; external: boolean }[];

  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <>
      <Section id="contact" className="overflow-hidden !pb-16">
        <Waveform className="absolute inset-x-0 top-1/2 -z-10 h-72 -translate-y-1/2 opacity-30" />
        <div className="gutter">
          <h2 id="contact-title" className="max-w-4xl font-display text-[clamp(3rem,9vw,8rem)] font-black uppercase leading-[0.9] tracking-tight">
            Have a project or challenge in mind? <span className="outline-text">Let&apos;s talk.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {channels.map((c) => (
              <a key={c.label} href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="flex items-center gap-2 rounded-full bg-volt px-7 py-3.5 font-semibold text-ink shadow-[0_0_30px_rgba(124,255,107,0.3)] transition hover:scale-105 active:scale-95">
                <c.icon className="h-5 w-5" /> {c.label}
              </a>
            ))}
            {contact.email && (
              <button onClick={copy} className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:border-volt hover:text-volt">
                {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />} {copied ? 'Copied' : 'Copy email'}
              </button>
            )}
          </div>
          {channels.length === 0 && (
            <p className="mt-6 max-w-md rounded-xl border border-dashed border-white/20 p-5 text-mist">
              Add your email, LinkedIn and GitHub in <code className="text-volt">src/data/portfolio.ts</code> and the buttons appear here.
            </p>
          )}
        </div>
      </Section>

      <footer className="gutter flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-mist">
        <p>© {new Date().getFullYear()} {profile.name}. {profile.college}.</p>
        <div className="flex gap-2">
          <button onClick={onReplay} className="flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/5 hover:text-bone"><RotateCcw className="h-4 w-4" /> Replay opening</button>
          <button onClick={() => scrollTo(0)} className="flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/5 hover:text-bone"><ArrowUp className="h-4 w-4" /> Back to top</button>
        </div>
      </footer>
    </>
  );
}
