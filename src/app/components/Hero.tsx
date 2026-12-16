import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import heroImage from '../../imports/P1001001.JPG';

const ease = [0.22, 1, 0.36, 1] as const;
const word = 'NayeemFilms';

/** Running timecode for the viewfinder overlay (HH:MM:SS:FF at 25fps). */
function useTimecode(run: boolean) {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    if (!run || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setFrames((f) => f + 1), 40);
    return () => clearInterval(t);
  }, [run]);
  const ff = frames % 25, s = Math.floor(frames / 25);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(ff)}`;
}

const Corner = ({ className }: { className: string }) => (
  <span className={`absolute h-7 w-7 border-[var(--nf-text)]/70 ${className}`} />
);

export function Hero({ start = true }: { start?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const tc = useTimecode(start);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-[var(--nf-bg)]">
      <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[10%] h-[120%]">
        <motion.img
          src={heroImage}
          alt=""
          initial={{ scale: 1.15, opacity: 0 }}
          animate={start ? { scale: 1, opacity: 0.55 } : { scale: 1.15, opacity: 0 }}
          transition={{ duration: 2.2, ease }}
          className="h-full w-full object-cover object-[30%_center] md:object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--nf-bg)] via-[var(--nf-bg)]/40 to-[var(--nf-bg)]/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--nf-bg)]/80 via-transparent to-transparent" />

      {/* Viewfinder frame */}
      {start && (
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="pointer-events-none absolute inset-x-4 top-24 bottom-6 md:inset-x-10 md:top-28 md:bottom-10 font-mono-nf text-[0.7rem] text-[var(--nf-text)]/75"
          aria-hidden
        >
          <Corner className="left-0 top-0 border-l border-t" />
          <Corner className="right-0 top-0 border-r border-t" />
          <Corner className="left-0 bottom-0 border-l border-b" />
          <Corner className="right-0 bottom-0 border-r border-b" />
          <div className="absolute left-5 top-4 flex items-center gap-2">
            <span className="nf-rec h-2 w-2 rounded-full bg-[var(--nf-accent)]" /> REC
          </div>
          <div className="absolute right-5 top-4 tabular-nums">{tc}</div>
          <div className="absolute right-5 bottom-4 hidden sm:block">4K · 25P · f/2.8</div>
        </motion.div>
      )}

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 min-h-[100svh] max-w-7xl mx-auto flex flex-col justify-end px-8 md:px-16 lg:px-20 pt-32 pb-20 md:pb-24"
      >
        {start && (<>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="nf-eyebrow mb-5"
          >
            <span className="text-[var(--nf-muted)]">//</span> videography &amp; photography
          </motion.p>

          <h1 className="nf-wordmark text-[clamp(2.6rem,10vw,8.5rem)]" aria-label="NayeemFilms">
            {word.split('').map((c, i) => (
              <motion.span
                key={i}
                className={i < 6 ? 'nf-w-a' : 'nf-w-b'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.01, delay: 0.45 + i * 0.06 }}
              >
                {c}
              </motion.span>
            ))}
            <span className="nf-w-b nf-cursor">_</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="mt-6 max-w-xl text-[clamp(1.05rem,2vw,1.4rem)] font-light text-[var(--nf-text)]/90"
          >
            Videography &amp; photography, told cinematically.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="mt-2 max-w-lg text-base font-light leading-relaxed text-[var(--nf-muted)]"
          >
            Cinematic films and photos for weddings, events, brands and travel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <button className="nf-btn" onClick={() => go('videos')}>Our work <span aria-hidden>→</span></button>
            <button className="nf-pill" onClick={() => go('contact')}>Let&apos;s talk</button>
          </motion.div>
        </>)}
      </motion.div>
    </section>
  );
}
