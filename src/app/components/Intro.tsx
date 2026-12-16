import { motion } from 'motion/react';

const ease = [0.76, 0, 0.24, 1] as const;
const word = 'NayeemFilms';

/** Opening animation: the wordmark types itself out like a terminal, cursor blinks, then the curtain lifts. */
export function Intro() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--nf-charcoal)] px-6"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mb-6 font-mono-nf text-xs text-[var(--nf-muted)]"
      >
        <span className="text-[var(--nf-accent)]">~$</span> ./play --reel
      </motion.p>

      <div className="nf-wordmark text-[clamp(2.4rem,9vw,5.5rem)]" aria-label="NayeemFilms" role="img">
        {word.split('').map((c, i) => (
          <motion.span
            key={i}
            className={i < 6 ? 'nf-w-a' : 'nf-w-b'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.01, delay: 0.35 + i * 0.075 }}
          >
            {c}
          </motion.span>
        ))}
        <span className="nf-w-b nf-cursor">_</span>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.5 }}
        className="mt-6 font-mono-nf text-[0.7rem] tracking-[0.25em] uppercase text-[var(--nf-muted)]"
      >
        Videography &amp; Photography
      </motion.p>

      <div className="absolute bottom-16 h-px w-48 overflow-hidden bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-[var(--nf-accent)] to-[var(--nf-blue)]"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
