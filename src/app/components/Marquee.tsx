const items = ['Weddings', 'Events', 'Commercial', 'Documentary', 'Travel', 'Photography', 'Vlogs'];

/** Mint ticker strip, like a status bar. */
export function Marquee() {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden bg-[var(--nf-accent)] py-4">
      <div className="nf-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-mono-nf text-sm font-semibold uppercase tracking-[0.12em] text-[var(--nf-charcoal)]">
            {item}
            <span className="text-[var(--nf-charcoal)]/45">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
