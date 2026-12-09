import { useRef } from 'react';
import { Aperture } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import heroImage from '../../imports/P1001001.JPG';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ start = true }: { start?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden bg-black">
      <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[10%] h-[120%]">
        <motion.img
          src={heroImage}
          alt=""
          initial={{ scale: 1.2, opacity: 0 }}
          animate={start ? { scale: 1, opacity: 0.5 } : { scale: 1.2, opacity: 0 }}
          transition={{ duration: 2.2, ease }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />

      <motion.div style={{ opacity: fade }} className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-40">
        {start && (<>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="mb-10 text-[var(--nf-accent)]"
        >
          <div className="relative flex h-24 w-24 items-center justify-center">
            <motion.span
              className="absolute inset-0 rounded-full border border-dashed border-[var(--nf-accent)]/40"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="flex">
              <Aperture size={52} strokeWidth={1.1} />
            </motion.span>
          </div>
        </motion.div>

        <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[1.05] text-white" aria-label="Nayeem Films">
          {'Nayeem Films'.split('').map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.1em]">
              <motion.span
                className="inline-block"
                initial={{ y: '115%', rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.45 + i * 0.045, ease }}
              >
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease }}
          className="mt-5 text-[clamp(1rem,2vw,1.4rem)] font-light tracking-[0.02em] text-white/85"
        >
          Videography &amp; photography, told cinematically
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-4 max-w-lg text-base font-light leading-relaxed text-white/60"
        >
          Cinematic films and photos for weddings, events, brands and travel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <button className="nf-pill" onClick={() => go('videos')}>Our work</button>
          <button className="nf-pill" onClick={() => go('contact')}>Let&apos;s talk</button>
        </motion.div>
      </>)}
      </motion.div>

      {start && (
        <motion.button
          onClick={() => go('about')}
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        >
          <span className="text-[0.6rem] tracking-[0.4em] uppercase text-white/50">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-white/20">
            <motion.span
              className="absolute left-0 top-0 h-4 w-px bg-[var(--nf-accent)]"
              animate={{ y: [-16, 48] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.button>
      )}

      {/* curved edge into the next section */}
      <svg className="absolute bottom-0 left-0 w-full h-24 md:h-40" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
        <path d="M0,160 L0,120 C360,0 1080,0 1440,120 L1440,160 Z" fill="#000" />
      </svg>
    </section>
  );
}
