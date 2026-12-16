import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

type Props = {
  text: string;
  className?: string;
  /** Seconds to wait after the block scrolls into view. */
  delay?: number;
  /** Total typing time in seconds (kept short, scaled down for short text). */
  duration?: number;
};

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Types a paragraph out quickly the first time it scrolls into view.
 * The untyped part stays in the same <p> with opacity 0, so line wrapping and
 * height never change, and the full text is always in the DOM for search engines.
 * Screen readers get the whole text from a visually hidden copy while it types.
 */
export function TypeText({ text, className, delay = 0, duration = 1.3 }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  const [count, setCount] = useState(() => (reduceMotion() ? text.length : 0));
  const done = count >= text.length;

  useEffect(() => {
    if (!inView || done) return;
    const total = Math.min(duration, Math.max(0.5, text.length * 0.012)) * 1000;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / total);
      setCount(Math.round(p * text.length));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const t = setTimeout(() => { raf = requestAnimationFrame(tick); }, delay * 1000);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (done) return <p ref={ref} className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        <span className="nf-type-caret" />
        <span style={{ opacity: 0 }}>{text.slice(count)}</span>
      </span>
    </p>
  );
}
