import { Camera, Film, Scissors, Smartphone, Share2, Megaphone } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TypeText } from './TypeText';

const services = [
  { icon: Film, title: 'Videography', text: 'Weddings, events, promo films, documentaries and vlogs, shot cinematic on full-frame cameras.' },
  { icon: Camera, title: 'Photography', text: 'Portraits, events and product shots, captured with an eye for light and detail.' },
  { icon: Scissors, title: 'Video editing', text: 'Your footage cut, colour graded, captioned and sound mixed, ready to publish.' },
  { icon: Smartphone, title: 'Short-form content', text: 'Reels, Shorts and TikToks built to hook in the first second and keep people watching.' },
  { icon: Share2, title: 'Social media management', text: 'Content plans, posting and growth across YouTube, TikTok and Instagram, done for you.' },
  { icon: Megaphone, title: 'Ad campaigns', text: 'Video ads for Meta, TikTok and YouTube, from concept and shoot to launch.' },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[var(--nf-surface)] py-24 md:py-32 border-y border-[var(--nf-line)]">
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="02"
          label="services"
          title={<>What I <span className="nf-accent-text">do</span></>}
          aside="Film, photo and social content for people and brands, from the first idea to the final post."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.12}>
              <div className="nf-card group h-full p-8 md:p-9">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--nf-accent)]/10 text-[var(--nf-accent)] transition-colors duration-500 group-hover:bg-[var(--nf-accent)] group-hover:text-[var(--nf-charcoal)]">
                    <s.icon size={22} strokeWidth={1.6} />
                  </div>
                  <span className="font-mono-nf text-xs text-[var(--nf-muted)]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-2xl mb-3 tracking-tight">{s.title}</h3>
                <TypeText delay={0.25 + (i % 3) * 0.12} duration={1} className="text-sm font-light text-[var(--nf-muted)] leading-[1.6]" text={s.text} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
