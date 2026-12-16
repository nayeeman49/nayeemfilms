import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Wordmark } from './Logo';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'rates', label: 'Rates' },
  { id: 'videos', label: 'Films' },
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation({ start = true }: { start?: boolean }) {
  const { scrollYProgress } = useScroll();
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
        scrolled || isOpen ? 'bg-[var(--nf-bg)]/85 backdrop-blur-xl border-b border-[var(--nf-line)]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[4.5rem] flex items-center justify-between">
        <button onClick={() => go('home')} className="text-[1.35rem]" aria-label="NayeemFilms home">
          <Wordmark label={false} />
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navItems.slice(1, -1).map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`relative px-4 py-2 font-mono-nf text-[0.8rem] transition-colors hover:text-[var(--nf-text)] ${
                current === item.id ? 'text-[var(--nf-accent)]' : 'text-[var(--nf-text)]/65'
              }`}
            >
              {current === item.id && (
                <motion.span layoutId="nav-dot" className="absolute left-1.5 top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full bg-[var(--nf-accent)]" />
              )}
              {item.label.toLowerCase()}
            </button>
          ))}
          <button onClick={() => go('contact')} className="nf-btn ml-4 !py-2.5 !px-4 !text-[0.75rem]">
            Let&apos;s talk
          </button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[var(--nf-text)]" aria-label="Toggle menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden">
            <div className="px-6 pb-6 pt-2 flex flex-col">
              {navItems.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`flex items-baseline gap-4 font-display text-3xl py-3 text-left border-b border-[var(--nf-line)] ${current === item.id ? 'text-[var(--nf-accent)]' : 'text-[var(--nf-text)]'}`}
                >
                  <span className="font-mono-nf text-xs text-[var(--nf-muted)]">{String(i).padStart(2, '0')}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-[var(--nf-accent)] to-[var(--nf-blue)]" />
    </motion.nav>
  );
}
