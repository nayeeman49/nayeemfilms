import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'videos', label: 'Films' },
  { id: 'photos', label: 'Photography' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dark = scrolled || isOpen;

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || isOpen
          ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/70'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`text-xl tracking-[0.12em] uppercase font-extrabold transition-colors ${dark ? 'text-[#0b1b3a]' : 'text-white'}`}
        >
          Nayeem<span className={dark ? "text-[var(--nf-accent)]" : "text-sky-300"}>Films</span>
        </button>

        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`group relative text-sm font-medium tracking-wide transition-colors ${dark ? 'text-slate-600 hover:text-[#0b1b3a]' : 'text-white/80 hover:text-white'}`}
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--nf-accent)] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
          <button
            onClick={() => go('contact')}
            className="rounded-full bg-[var(--nf-accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition-colors"
          >
            Book a shoot
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden ${dark ? 'text-[#0b1b3a]' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className="font-display text-3xl text-[#0b1b3a] py-3 text-left border-b border-slate-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-[var(--nf-accent)]"
      />
    </motion.nav>
  );
}
