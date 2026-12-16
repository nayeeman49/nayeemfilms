import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type Plan = { title: string; group: string; sub: string; price: string; items: string[]; featured?: boolean };

const plans: Plan[] = [
  {
    group: 'events',
    title: 'Half day',
    sub: 'Afternoon events: hackathons, meetups, talks, launches, promos',
    price: '£225',
    items: [
      'Up to 4 hours of video and photography',
      'Highlight film',
      'Vertical reel for Instagram, TikTok and Shorts',
      'Edited photo gallery',
      'Delivered in 7 working days',
    ],
  },
  {
    group: 'events',
    title: 'Full day',
    sub: 'Hackathons, conferences, corporate meetings, tech and promo events',
    price: '£450',
    featured: true,
    items: [
      'Up to 8 hours of video and photography',
      'Highlight film',
      'Interviews with organisers, teams and winners',
      'Multiple vertical reels for social',
      'Edited photo gallery',
      'Delivered in 7 working days',
    ],
  },
  {
    group: 'weddings',
    title: 'Wedding day',
    sub: 'Ceremony, nikkah, portraits, speeches and reception',
    price: '£450',
    items: [
      'Up to 8 hours of video and photography',
      'Cinematic highlight film',
      'Full ceremony and speeches films',
      'Vertical reels for Instagram and TikTok',
      'Edited photo gallery and 2 rounds of revisions',
      'Delivered in 2 weeks',
    ],
  },
];

const goContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

export function Rates() {
  return (
    <section id="rates" className="relative overflow-hidden bg-[var(--nf-bg)] py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="03"
          label="rates"
          title={<>Simple <span className="nf-accent-text">rates</span></>}
          aside="Video and photography in one booking, with clear prices for events and weddings."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div
                className={`nf-card h-full p-8 flex flex-col ${p.featured ? '!border-[var(--nf-accent)]/70' : ''}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-nf text-xs text-[var(--nf-muted)]">// {p.group}</span>
                  {p.featured && (
                    <span className="font-mono-nf text-[0.7rem] font-semibold rounded-md bg-[var(--nf-accent)] text-[var(--nf-charcoal)] px-2.5 py-1">
                      best value
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl tracking-tight mb-2">{p.title}</h3>
                <p className="text-sm font-light text-[var(--nf-muted)] leading-relaxed min-h-[2.8rem]">{p.sub}</p>
                <p className="font-display text-5xl tracking-tight my-6">{p.price}</p>
                <ul className="border-t border-[var(--nf-line)] pt-5 space-y-2.5 text-sm font-light text-[var(--nf-text)]/90">
                  {p.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="font-mono-nf text-[var(--nf-accent)]">&gt;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="nf-card mt-5 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-mono-nf text-xs text-[var(--nf-muted)]">// partnerships</span>
              <h3 className="font-display text-2xl md:text-3xl tracking-tight mt-3 mb-3">
                Brand and social media partnerships
              </h3>
              <p className="text-sm font-light text-[var(--nf-muted)] leading-relaxed">
                Strategic brand partnerships, ongoing content and social media growth across YouTube, TikTok and
                Instagram. Shaped around your goals, so the rate is agreed together.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
              <p className="font-display text-4xl tracking-tight nf-accent-text">Negotiable</p>
              <button onClick={goContact} className="nf-btn">
                Let's talk <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 text-xs font-light text-[var(--nf-muted)] leading-relaxed">
          Prices in GBP. Travel to any event within 10 miles of central London is included, beyond that commuting
          charges apply. Balance due on delivery.
        </p>
      </div>
    </section>
  );
}
