import { Camera, Film, Award } from 'lucide-react';
import { Reveal } from './Reveal';

const features = [
  {
    icon: Film,
    title: 'Videography',
    description: 'Compelling visual stories that resonate, from weddings and events to commercial and documentary work.',
  },
  {
    icon: Camera,
    title: 'Photography',
    description: 'Authentic moments captured with artistic vision and technical precision.',
  },
  {
    icon: Award,
    title: 'Professional',
    description: 'High-quality results delivered with attention to detail, creativity and care.',
  },
];

const marquee = ['Weddings', 'Commercial', 'Documentary', 'Travel', 'Events', 'Photography', 'Vlogs'];

export function About() {
  return (
    <>
      <div className="border-y border-white/10 overflow-hidden py-5 bg-[var(--nf-surface)]">
        <div className="nf-marquee flex w-max gap-12 whitespace-nowrap">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((item, i) => (
            <span key={i} className="font-display text-3xl text-white/40 flex items-center gap-12">
              {item}
              <span className="text-[var(--nf-accent)] text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="py-28 md:py-40 bg-[var(--nf-bg)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="nf-eyebrow mb-6">About</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl leading-[1.02] text-white">
                Cinematic visual narratives that capture the{' '}
                <span className="italic text-[var(--nf-accent)]">essence</span> of every moment.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 text-lg text-white/60 max-w-xl leading-relaxed">
                With years of experience in both videography and photography, I bring a cinematic
                eye and a calm, collaborative approach to every project — big or small.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 0.12}>
                <div className="group flex gap-6 py-8 border-t border-white/10 last:border-b transition-colors hover:border-[var(--nf-accent)]/60">
                  <feature.icon
                    size={28}
                    className="shrink-0 text-white/40 transition-colors group-hover:text-[var(--nf-accent)]"
                    strokeWidth={1.4}
                  />
                  <div>
                    <h3 className="font-display text-3xl text-white mb-2">{feature.title}</h3>
                    <p className="text-white/55 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
