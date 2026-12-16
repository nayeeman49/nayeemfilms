import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import portrait from '../../imports/590405332_18547739671028874_7435867602656436346_n.jpg';

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[var(--nf-bg)] py-24 md:py-32">
      <div className="nf-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 md:gap-20 items-center">
          <div>
            <SectionHeader index="01" label="about" title={<>Meet <span className="nf-accent-text">Nayeem</span></>} />
            <Reveal delay={0.1}>
              <p className="-mt-4 text-base md:text-lg font-light leading-[1.85] text-[var(--nf-muted)] max-w-lg">
                Nayeem Films is a videographer and photographer making cinematic visual
                narratives that capture the essence of every moment. With years of experience
                across weddings, events, commercial work and travel, the goal is simple: footage and
                photos that look great, but also connect, engage and get shared.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <button className="nf-btn mt-10" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Work with me <span aria-hidden>→</span>
              </button>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-3 rounded-2xl border border-[var(--nf-line)]" aria-hidden />
              <div className="absolute -right-3 -top-3 h-10 w-10 rounded-tr-2xl border-r-2 border-t-2 border-[var(--nf-accent)]" aria-hidden />
              <div className="absolute -left-3 -bottom-3 h-10 w-10 rounded-bl-2xl border-l-2 border-b-2 border-[var(--nf-blue)]" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <img src={portrait} alt="Nayeem" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -left-4 md:-left-14 top-10 px-4 py-3"
              >
                <p className="font-mono-nf text-sm font-semibold text-[var(--nf-accent)]">video_</p>
                <p className="font-mono-nf text-[0.6rem] tracking-[0.12em] text-[var(--nf-muted)] mt-1">WEDDINGS &amp; EVENTS</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -right-4 md:-right-12 bottom-12 px-4 py-3"
              >
                <p className="font-mono-nf text-sm font-semibold text-[var(--nf-blue)]">photo_</p>
                <p className="font-mono-nf text-[0.6rem] tracking-[0.12em] text-[var(--nf-muted)] mt-1">TRAVEL &amp; BRANDS</p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
