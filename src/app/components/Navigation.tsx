import { Menu, X, Aperture } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'videos', label: 'Films' },
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation({ start = true }: { start?: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const logoRotate = useTransform(scrollY, (v) => v * 0.35);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + window.innerHeight * 0.35;
      let active = 'home';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) active = item.id;
      }
      setCurrent(active);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={start ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || isOpen ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[4.5rem] flex items-center justify-between">
        <button onClick={() => go('home')} className="flex items-center gap-2 text-white" aria-label="NayeemFilms home">
          <motion.span style={{ rotate: logoRotate }} className="flex text-[var(--nf-accent)]"><Aperture size={30} strokeWidth={1.6} /></motion.span>
          <span className="hidden sm:block font-semibold tracking-[0.28em] uppercase text-xs">Nayeem Films</span>
        </button>

        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`text-[0.8rem] font-medium tracking-[0.12em] uppercase transition-colors hover:text-white ${
                current === item.id ? 'text-[var(--nf-accent)]' : 'text-white/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white" aria-label="Toggle menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden">
            <div className="px-6 pb-6 pt-2 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`font-display text-3xl py-3 text-left border-b border-white/10 ${current === item.id ? 'text-[var(--nf-accent)]' : 'text-white'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 right-0 h-px origin-left bg-[var(--nf-accent)]" />
    </motion.nav>
  );
}
