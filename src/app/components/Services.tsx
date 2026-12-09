import { Camera, Film, Award } from 'lucide-react';
import { Reveal } from './Reveal';

const services = [
  { icon: Film, title: 'Videography', text: 'Cinematic wedding films, event highlights, commercial production, documentaries and vlogs.' },
  { icon: Camera, title: 'Photography', text: 'Authentic moments captured with artistic vision and technical precision.' },
  { icon: Award, title: 'Professional', text: 'High-quality results delivered with attention to detail, creativity and care.' },
];

export function Services() {
  return (
    <section id="services" className="bg-black py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-16">
          <p className="nf-eyebrow mb-4">What I do</p>
          <h2 className="font-display text-4xl md:text-6xl text-white">Services</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="nf-card h-full p-10 text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--nf-accent)]/50 text-[var(--nf-accent)]">
                  <s.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl mb-3 tracking-tight">{s.title}</h3>
                <p className="text-sm font-light text-white/60 leading-[1.8]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
