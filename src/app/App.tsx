import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigation } from '@/app/components/Navigation';
import { Hero } from '@/app/components/Hero';
import { Marquee } from '@/app/components/Marquee';
import { About } from '@/app/components/About';
import { Services } from '@/app/components/Services';
import { Rates } from '@/app/components/Rates';
import { VideoSection } from '@/app/components/VideoSection';
import { PhotoGallery } from '@/app/components/PhotoGallery';
import { Contact } from '@/app/components/Contact';
import { Intro } from '@/app/components/Intro';
import { CursorGlow } from '@/app/components/CursorGlow';
import { SoundEffects } from '@/app/components/SoundEffects';

const INTRO_MS = 2600;

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setIntroDone(true);
      document.body.style.overflow = '';
    }, INTRO_MS);
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--nf-bg)]">
      <AnimatePresence>{!introDone && <Intro key="intro" />}</AnimatePresence>
      <CursorGlow />
      {/* Timings match the typing animation in Intro.tsx */}
      <SoundEffects letters={11} firstDelay={0.35} step={0.075} />
      <Navigation start={introDone} />
      <Hero start={introDone} />
      <Marquee />
      <About />
      <Services />
      <Rates />
      <VideoSection />
      <PhotoGallery />
      <Contact />
    </div>
  );
}
