import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import portrait from '../../imports/590405332_18547739671028874_7435867602656436346_n.jpg';

export function About() {
  return (
    <section id="about" className="relative bg-black py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-24 md:mb-32">
          <p className="font-display text-[clamp(1.6rem,5vw,3.6rem)] leading-tight tracking-[0.25em] text-white">
            Nayeem
            <br />
            Films<span className="text-[var(--nf-accent)]">.</span>
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-8">Meet Nayeem!</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg font-medium leading-relaxed text-white/90 max-w-lg">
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
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <img src={portrait} alt="Nayeem" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -left-6 md:-left-16 top-8 px-5 py-3 text-center"
              >
                <p className="text-2xl font-bold leading-none">Video</p>
                <p className="text-[0.6rem] tracking-widest mt-1">WEDDINGS &amp; EVENTS</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="nf-badge absolute -right-6 md:-right-14 top-8 px-5 py-3 text-center"
              >
                <p className="text-2xl font-bold leading-none">Photo</p>
                <p className="text-[0.6rem] tracking-widest mt-1">TRAVEL &amp; BRANDS</p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
