import { Aperture } from 'lucide-react';

const items = ['Weddings', 'Events', 'Commercial', 'Documentary', 'Travel', 'Photography', 'Vlogs'];

export function Marquee() {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black py-5">
      <div className="nf-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-medium tracking-[0.35em] uppercase text-white/55">
            {item}
            <Aperture size={18} strokeWidth={1.4} className="nf-spin text-[var(--nf-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
