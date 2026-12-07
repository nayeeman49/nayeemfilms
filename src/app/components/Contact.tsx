import { ArrowUpRight, Instagram, Youtube, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-300/25 blur-[140px]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal><p className="nf-eyebrow mb-6 !text-sky-200">Contact</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1] text-white max-w-5xl">
            Let&apos;s create <span className="text-cyan-200">together.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-lg text-blue-100 max-w-xl">
            Have a project in mind? Let&apos;s discuss how we can bring your vision to life through
            compelling videography and photography.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href="mailto:nayeemannoor@gmail.com"
            className="group mt-14 inline-flex items-center gap-4 border-b border-white/25 pb-3 text-2xl md:text-4xl text-white hover:border-white transition-colors break-all"
          >
            nayeemannoor@gmail.com
            <ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-cyan-200" size={32} />
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap gap-3">
            {[
              { href: 'tel:+447498840388', icon: Phone, label: '+44 7498 840388' },
              { href: 'https://www.instagram.com/nayeemfilms/', icon: Instagram, label: 'Instagram', external: true },
              { href: 'https://www.youtube.com/@TheAnnoor', icon: Youtube, label: 'YouTube', external: true },
            ].map(({ href, icon: Icon, label, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm text-white hover:bg-white hover:text-blue-700 transition-colors"
              >
                <Icon size={17} />
                {label}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-28 border-t border-white/20 pt-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-blue-200">
          <p>© 2026 NayeemFilms. All rights reserved.</p>
          <p>Videography &amp; Photography</p>
        </div>
      </div>
    </section>
  );
}
