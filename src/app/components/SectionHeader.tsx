import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { TypeText } from './TypeText';

type Props = { index: string; label: string; title: ReactNode; aside?: ReactNode; center?: boolean };

/** Section heading: mono "// 01 — label" line, big title, optional note on the right. */
export function SectionHeader({ index, label, title, aside, center }: Props) {
  return (
    <div className={`mb-14 md:mb-16 flex flex-col gap-6 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div>
        <Reveal>
          <p className="nf-eyebrow mb-5 flex items-center gap-3">
            <span className="text-[var(--nf-muted)]">//</span> {index}
            <span className="h-px w-8 bg-[var(--nf-accent)]/50" />
            <span className="text-[var(--nf-text)]/80">{label}</span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-6xl text-[var(--nf-text)] leading-[1.02]">{title}</h2>
        </Reveal>
      </div>
      {aside && (
        typeof aside === 'string' ? (
          <TypeText delay={0.3} className="text-sm font-light text-[var(--nf-muted)] max-w-sm leading-relaxed" text={aside} />
        ) : (
          <Reveal delay={0.2}>
            <p className="text-sm font-light text-[var(--nf-muted)] max-w-sm leading-relaxed">{aside}</p>
          </Reveal>
        )
      )}
    </div>
  );
}
