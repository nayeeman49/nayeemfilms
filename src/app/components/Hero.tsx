import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import heroImage from '../../imports/P1001001.JPG';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section ref={ref} className="relative h-screen min-h-[640px] overflow-hidden nf-grain">
      <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[10%] h-[120%]">
        <motion.img
          src={heroImage}
          alt=""
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1b3a]/60 via-[#0b1b3a]/25 to-[#0b1b3a]/85" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-6 lg:px-10 pb-24 md:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="nf-eyebrow mb-6 !text-sky-300"
        >
          Videography &amp; Photography — Based in Surrey, UK
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,9.5vw,8.5rem)] leading-[0.95] text-white">
          {['Stories', 'worth', 'watching.'].map((word, i) => (
            <span key={word} className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.08em]">
              <motion.span
                className={`inline-block ${i === 2 ? 'nf-grad-light' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.6 + i * 0.12, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => go('videos')}
            className="rounded-full bg-[var(--nf-accent)] text-white px-8 py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-colors"
          >
            Watch the films
          </button>
          <button
            onClick={() => go('photos')}
            className="rounded-full border border-white/30 text-white px-8 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white/10 transition-colors"
          >
            Browse photography
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => go('about')}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 right-6 lg:right-10 z-10 hidden md:flex flex-col items-center gap-3 text-white/60 hover:text-white"
      >
        <span className="text-[0.65rem] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
