import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import commercialThumbnail from 'figma:asset/e5e4bb54a78e3e3cebdd55a61213850807ebd4fa.png';
import weddingThumb from '../../imports/weddingphoto1.JPG';
import eventThumb from '../../imports/mt1.JPG';
import tokyoThumb from '../../imports/tokyo.jpg';

const videos = [
  { id: 1, title: 'Cinematic Wedding Film', thumbnail: weddingThumb, duration: '3:45', videoUrl: 'https://youtu.be/b0znpMathaA' },
  { id: 2, title: 'Commercial Production', thumbnail: commercialThumbnail, duration: '2:30', videoUrl: 'https://youtu.be/sr7_K2MDY4Q' },
  { id: 3, title: 'Documentaries and Vlogs', thumbnail: tokyoThumb, duration: '5:20', videoUrl: 'https://www.youtube.com/watch?v=fr2C4qPumRQ' },
  { id: 4, title: 'Event Highlights', thumbnail: eventThumb, duration: '4:15', videoUrl: 'https://www.youtube.com/shorts/-iQoYE6Cw1M' },
];

export function VideoSection() {
  return (
    <section id="videos" className="relative overflow-hidden py-24 md:py-32 bg-[var(--nf-bg)]">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="04"
          label="films"
          title={<>Video <span className="nf-accent-text">portfolio</span></>}
          aside="A collection of cinematic stories and visual narratives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
          {videos.map((video, i) => (
            <Reveal key={video.id} delay={(i % 2) * 0.12} className={i % 2 === 1 ? 'md:mt-16' : ''}>
              <motion.a
                href={video.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover="hover"
                initial="rest"
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--nf-charcoal)] border border-[var(--nf-line)] group-hover:border-[var(--nf-accent)]/60 transition-colors">
                  <motion.img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--nf-bg)]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <motion.div
                    variants={{ rest: { scale: 0.85, opacity: 0.9 }, hover: { scale: 1, opacity: 1 } }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/40 group-hover:bg-[var(--nf-accent)] group-hover:border-transparent transition-colors">
                      <Play size={26} className="ml-1 text-white group-hover:text-[var(--nf-charcoal)]" fill="currentColor" />
                    </span>
                  </motion.div>
                  <span className="absolute top-4 left-4 rounded-md bg-black/50 backdrop-blur px-2 py-1 font-mono-nf text-[0.7rem] text-[var(--nf-accent)]">
                    CLIP_{String(video.id).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-md bg-black/50 backdrop-blur px-2 py-1 font-mono-nf text-[0.7rem] text-white tabular-nums">
                    {video.duration}
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <h3 className="font-display text-xl md:text-2xl tracking-tight text-white">{video.title}</h3>
                  <ArrowUpRight
                    className="text-[var(--nf-muted)] transition-all duration-300 group-hover:text-[var(--nf-accent)] group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={26}
                  />
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
