import { Camera, Film, Award } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const services = [
  { icon: Film, title: 'Videography', text: 'Cinematic wedding films, event highlights, commercial production, documentaries and vlogs.' },
  { icon: Camera, title: 'Photography', text: 'Authentic moments captured with artistic vision and technical precision.' },
  { icon: Award, title: 'Professional', text: 'High-quality results delivered with attention to detail, creativity and care.' },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[var(--nf-surface)] py-24 md:py-32 border-y border-[var(--nf-line)]">
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="02"
          label="services"
          title={<>What I <span className="nf-accent-text">do</span></>}
          aside="Film and photo for people and brands, from the first idea to the final grade."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="nf-card group h-full p-8 md:p-9">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--nf-accent)]/10 text-[var(--nf-accent)] transition-colors duration-500 group-hover:bg-[var(--nf-accent)] group-hover:text-[var(--nf-charcoal)]">
                    <s.icon size={22} strokeWidth={1.6} />
                  </div>
                  <span className="font-mono-nf text-xs text-[var(--nf-muted)]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-2xl mb-3 tracking-tight">{s.title}</h3>
                <p className="text-sm font-light text-[var(--nf-muted)] leading-[1.8]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
