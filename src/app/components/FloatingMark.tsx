import { Aperture } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

type Props = { className?: string; size?: number; speed?: number; drift?: number; opacity?: number };

/** Big faint aperture logo that rotates and drifts as the page scrolls. */
export function FloatingMark({ className = '', size = 460, speed = 0.1, drift = -260, opacity = 0.09 }: Props) {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (v) => v * speed);
  const y = useTransform(scrollY, [0, 9000], [0, drift]);
  return (
    <motion.div
      aria-hidden
      style={{ rotate, y, opacity }}
      className={`pointer-events-none absolute z-0 text-[var(--nf-accent)] ${className}`}
    >
      <Aperture size={size} strokeWidth={0.5} />
    </motion.div>
  );
}
