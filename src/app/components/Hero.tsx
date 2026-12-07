import { useRef } from 'react';
import { Aperture } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import heroImage from '../../imports/P1001001.JPG';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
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
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 2.2, ease }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />

      <motion.div style={{ opacity: fade }} className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-40">
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="mb-8 text-[var(--nf-accent)]"
        >
          <Aperture size={72} strokeWidth={1.6} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-[1.02] text-white"
        >
          Nayeem Films
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease }}
          className="mt-2 text-[clamp(1.2rem,3.2vw,2.4rem)] font-semibold text-white"
        >
          Videography &amp; photography that tells your story
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-8 max-w-xl text-lg md:text-xl font-medium leading-relaxed text-white/90"
        >
          Cinematic films and photos for weddings, events, brands and travel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <button className="nf-pill" onClick={() => go('videos')}>Our work</button>
          <button className="nf-pill" onClick={() => go('contact')}>Let&apos;s talk</button>
        </motion.div>
      </motion.div>

      {/* curved edge into the next section */}
      <svg className="absolute bottom-0 left-0 w-full h-24 md:h-40" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
        <path d="M0,160 L0,120 C360,0 1080,0 1440,120 L1440,160 Z" fill="#000" />
      </svg>
    </section>
  );
}
