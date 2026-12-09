import p0 from '../../imports/590405332_18547739671028874_7435867602656436346_n.jpg';
import p1 from '../../imports/P1096755.JPG';
import p2 from '../../imports/P1096539.JPG';
import p3 from '../../imports/P1096648.JPG';
import p4 from '../../imports/P1096652.JPG';
import p5 from '../../imports/583197414_18544923640028874_7797153504611728218_n.jpg';
import p6 from '../../imports/583211237_18544923649028874_6452517651683200106_n.jpg';
import p7 from '../../imports/583244652_18544923682028874_4303381667637597625_n.jpg';
import p8 from '../../imports/584003324_18544923658028874_4475696796212664425_n.jpg';
import p9 from '../../imports/584302039_18544923685028874_7790306397564952160_n.jpg';
import p10 from '../../imports/584310575_18544923622028874_774743794793383200_n.jpg';
import p11 from '../../imports/584401663_18544923679028874_9101231630884071722_n.jpg';
import p12 from '../../imports/587313509_18544923631028874_8043959510395605229_n.jpg';
import p13 from '../../imports/P1097024.JPG';
import p14 from '../../imports/P1096486.JPG';
import p15 from '../../imports/mtf1.JPG';
import p16 from '../../imports/mt1.JPG';
import p17 from '../../imports/mt2.JPG';
import p18 from '../../imports/mt3.JPG';
import p19 from '../../imports/mt4.JPG';
import p20 from '../../imports/mt5.JPG';
import p21 from '../../imports/wd1.JPG';
import p22 from '../../imports/wd2.JPG';
import p23 from '../../imports/wd3.JPG';
import p24 from '../../imports/wd4.JPG';
import p25 from '../../imports/wd5.JPG';
import p26 from '../../imports/wd6.JPG';
import p27 from '../../imports/wd7.JPG';
import p28 from '../../imports/wd9.JPG';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { Reveal } from './Reveal';
import { FloatingMark } from './FloatingMark';

const photos: string[] = [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27, p28];

// Picks shown in the opening "slide open" panels; the rest live in the full gallery.
const featuredIdx = [16, 21, 1, 18, 25, 2];
const ease = [0.22, 1, 0.36, 1] as const;

export function PhotoGallery() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const next = useCallback(
    (d: number) => setLightbox((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') next(1);
      if (e.key === 'ArrowLeft') next(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, next]);

  return (
    <section id="photos" className="relative overflow-hidden py-24 md:py-32 bg-black">
      <FloatingMark className="-left-56 top-20" size={520} speed={-0.07} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <Reveal><p className="nf-eyebrow mb-6">Photography</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-6xl text-white leading-none">
                Photo <span className="text-[var(--nf-accent)]">gallery</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-sm font-light text-white/60 max-w-sm">
              Taken from working with international productions and travelling.
            </p>
          </Reveal>
        </div>

        {/* Expanding panels: click one to slide it open */}
        <Reveal>
          <div className="flex flex-col md:flex-row gap-2 md:gap-3 h-[78vh] md:h-[70vh] min-h-[480px]">
            {featuredIdx.map((photoIdx, i) => {
              const isActive = active === i;
              return (
                <motion.div
                  key={photoIdx}
                  layout
                  onClick={() => (isActive ? setLightbox(photoIdx) : setActive(i))}
                  onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(i)}
                  animate={{ flexGrow: isActive ? 6 : 1 }}
                  transition={{ duration: 0.7, ease }}
                  className={`relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-3xl ${
                    isActive ? 'cursor-zoom-in' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={photos[photoIdx]}
                    alt={`NayeemFilms photo ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? 'bg-gradient-to-t from-black/60 via-transparent to-transparent' : 'bg-black/55'
                    }`}
                  />
                  <span className="absolute bottom-4 left-5 text-xs tracking-[0.25em] text-white/90">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="absolute bottom-4 right-5 text-xs tracking-wide text-white/80"
                    >
                      Click to view full size
                    </motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="group flex items-center gap-3 rounded-full nf-pill transition-colors"
          >
            <motion.span animate={{ rotate: showAll ? 45 : 0 }} className="flex">
              <Plus size={18} />
            </motion.span>
            {showAll ? 'Close gallery' : `Open the full gallery (${photos.length} photos)`}
          </button>
        </div>

        {/* Full gallery slides open */}
        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              key="all"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease }}
              className="overflow-hidden"
            >
              <div className="columns-2 lg:columns-3 gap-3 md:gap-4 pt-12">
                {photos.map((src, i) => (
                  <motion.button
                    key={src}
                    onClick={() => setLightbox(i)}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: Math.min(i, 12) * 0.05, ease }}
                    className="group relative mb-3 md:mb-4 block w-full overflow-hidden rounded-xl border border-white/10 break-inside-avoid cursor-zoom-in"
                  >
                    <img
                      src={src}
                      alt={`NayeemFilms photo ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-[var(--nf-accent)]/15 transition-colors duration-500" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              aria-label="Close"
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
            <button
              aria-label="Previous photo"
              className="absolute left-3 md:left-8 text-white/70 hover:text-white p-3"
              onClick={(e) => { e.stopPropagation(); next(-1); }}
            >
              <ChevronLeft size={36} />
            </button>
            <button
              aria-label="Next photo"
              className="absolute right-3 md:right-8 text-white/70 hover:text-white p-3"
              onClick={(e) => { e.stopPropagation(); next(1); }}
            >
              <ChevronRight size={36} />
            </button>
            <AnimatePresence mode="wait">
              <motion.img
                key={lightbox}
                src={photos[lightbox]}
                alt=""
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[88vh] max-w-[90vw] rounded-lg object-contain"
              />
            </AnimatePresence>
            <p className="absolute bottom-6 text-xs tracking-[0.3em] text-white/50">
              {lightbox + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
