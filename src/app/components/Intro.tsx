import { motion } from 'motion/react';
import { Aperture } from 'lucide-react';

const ease = [0.76, 0, 0.24, 1] as const;

/** Full-screen opening animation: logo spins in, name reveals, then the curtain lifts. */
export function Intro() {
  const letters = 'NAYEEM FILMS'.split('');
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
          <motion.circle
            cx="50" cy="50" r="48" fill="none" stroke="var(--nf-accent)" strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </motion.svg>
        <motion.div
          initial={{ rotate: -270, scale: 0.3, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[var(--nf-accent)]"
        >
          <Aperture size={64} strokeWidth={1.2} />
        </motion.div>
      </div>

      <div className="mt-10 flex overflow-hidden" aria-label="Nayeem Films">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block text-lg md:text-2xl font-light tracking-[0.35em] text-white"
          >
            {l === ' ' ? ' ' : l}
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="mt-4 text-[0.65rem] tracking-[0.4em] uppercase text-white/40"
      >
        Videography &amp; Photography
      </motion.p>

      <div className="absolute bottom-16 h-px w-40 overflow-hidden bg-white/10">
        <motion.div
          className="h-full bg-[var(--nf-accent)]"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
