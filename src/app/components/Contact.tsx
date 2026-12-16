import { ArrowUpRight, Instagram, Youtube, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TypeText } from './TypeText';
import { Wordmark } from './Logo';

const links = [
  { href: 'tel:+447498840388', icon: Phone, label: '+44 7498 840388' },
  { href: 'https://www.instagram.com/nayeemfilms/', icon: Instagram, label: 'Instagram', external: true },
  { href: 'https://www.youtube.com/@NayeemFilms', icon: Youtube, label: 'YouTube', external: true },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--nf-bg)] pt-24 md:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(32,224,160,0.14),rgba(77,159,255,0.08)_45%,transparent_70%)] blur-2xl" />
      <div className="nf-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <SectionHeader
          center
          index="05"
          label="contact"
          title={<>Let&apos;s create <span className="nf-gradient-text">together</span></>}
        />
        <TypeText
          delay={0.3}
          className="-mt-6 text-base font-light leading-relaxed text-[var(--nf-muted)] max-w-xl mx-auto"
          text="Have a project in mind? Let's discuss how we can bring your vision to life through compelling videography and photography."
        />

        <Reveal delay={0.3}>
          <a
            href="mailto:contact.nayeemfilms@gmail.com"
            className="group mt-12 inline-flex max-w-full items-center gap-3 rounded-xl border border-[var(--nf-line)] bg-[var(--nf-charcoal)] px-5 py-4 md:px-7 md:py-5 font-mono-nf text-sm sm:text-base md:text-2xl text-[var(--nf-text)] hover:border-[var(--nf-accent)] transition-colors"
          >
            <span className="text-[var(--nf-accent)]" aria-hidden>&gt;</span>
            <span className="break-all">contact.nayeemfilms@gmail.com</span>
            <ArrowUpRight className="shrink-0 text-[var(--nf-accent)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {links.map(({ href, icon: Icon, label, external }) => (
              <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="nf-pill">
                <Icon size={16} />
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <footer className="relative z-10 mt-28 border-t border-[var(--nf-line)] bg-[var(--nf-charcoal)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <Reveal>
            <Wordmark className="block text-[clamp(2.2rem,9vw,7rem)]" />
          </Reveal>
          <div className="mt-10 flex flex-col sm:flex-row justify-between gap-2 font-mono-nf text-xs text-[var(--nf-muted)]">
            <p>© 2026 NayeemFilms. All rights reserved.</p>
            <p>Videography &amp; Photography · UK</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
