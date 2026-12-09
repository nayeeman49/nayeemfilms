import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { FloatingMark } from './FloatingMark';
import portrait from '../../imports/590405332_18547739671028874_7435867602656436346_n.jpg';

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-black py-24 md:py-32">
      <FloatingMark className="-right-40 top-10" size={520} speed={0.08} />
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-24 md:mb-32">
          <p className="text-[clamp(1.4rem,4vw,2.6rem)] font-extralight leading-snug tracking-[0.5em] uppercase text-white">
            Nayeem
            <br />
            Films<span className="text-[var(--nf-accent)]">.</span>
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl md:text-6xl text-white mb-8">Meet Nayeem</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg font-light leading-[1.85] text-white/65 max-w-lg">
                Nayeem Films is a videographer and photographer making cinematic visual
                narratives that capture the essence of every moment. With years of experience
                across weddings, events, commercial work and travel, the goal is simple: footage and
                photos that look great, but also connect, engage and get shared.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <button className="nf-pill mt-10" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Work with me
              </button>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img src={portrait} alt="Nayeem" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -left-6 md:-left-16 top-8 px-5 py-3 text-center"
              >
                <p className="text-xl font-semibold leading-none tracking-tight">Video</p>
                <p className="text-[0.55rem] tracking-[0.2em] text-white/60 mt-1.5">WEDDINGS &amp; EVENTS</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -right-6 md:-right-14 top-8 px-5 py-3 text-center"
              >
                <p className="text-xl font-semibold leading-none tracking-tight">Photo</p>
                <p className="text-[0.55rem] tracking-[0.2em] text-white/60 mt-1.5">TRAVEL &amp; BRANDS</p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
