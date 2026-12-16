import { ArrowUpRight, Instagram, Youtube, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import logoFull from '../../assets/logo-full.svg';
import { FloatingMark } from './FloatingMark';

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-[var(--nf-accent)]/15 blur-[140px]" />
      <FloatingMark className="-right-32 -bottom-20" size={420} speed={0.12} opacity={0.12} />
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <Reveal><p className="nf-eyebrow mb-4">Contact</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-7xl text-white">
            Let&apos;s create <span className="text-[var(--nf-accent)]">together</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-base font-light leading-relaxed text-white/60 max-w-xl mx-auto">
            Have a project in mind? Let&apos;s discuss how we can bring your vision to life through
            compelling videography and photography.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href="mailto:contact.nayeemfilms@gmail.com"
            className="group mt-12 inline-flex items-center gap-3 border-b border-white/30 pb-2 text-xl md:text-3xl font-light tracking-tight text-white hover:border-[var(--nf-accent)] transition-colors break-all"
          >
            contact.nayeemfilms@gmail.com
            <ArrowUpRight className="shrink-0 text-[var(--nf-accent)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={28} />
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[
              { href: 'tel:+447498840388', icon: Phone, label: '+44 7498 840388' },
              { href: 'https://www.instagram.com/nayeemfilms/', icon: Instagram, label: 'Instagram', external: true },
              { href: 'https://www.youtube.com/@NayeemFilms', icon: Youtube, label: 'YouTube', external: true },
            ].map(({ href, icon: Icon, label, external }) => (
              <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="nf-pill !px-7 !py-3 !text-sm">
                <Icon size={17} />
                {label}
              </a>
            ))}
          </div>
        </Reveal>

        <img src={logoFull} alt="Nayeem Films" className="mx-auto mt-24 w-40 opacity-90" />
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-white/50">
          <p>© 2026 NayeemFilms. All rights reserved.</p>
          <p>Videography &amp; Photography</p>
        </div>
      </div>
    </section>
  );
}
