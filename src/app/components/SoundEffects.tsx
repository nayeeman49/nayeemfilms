import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import {
  isMuted, onFirstGesture, onMutedChange, playChime, playClick, playHover, playIntro, setMuted, tryStart,
} from '@/app/lib/sound';

const INTERACTIVE = 'button, a[href], [role="button"], input[type="submit"], input[type="button"], summary';

/**
 * Wires up the site's sound effects:
 *  - an opening sound (typing ticks synced to the intro, then a chime)
 *  - a soft tick when hovering any button or link
 *  - a click when pressing any button or link
 * plus a small mute toggle in the bottom-right corner.
 */
export function SoundEffects({ letters, firstDelay, step }: { letters: number; firstDelay: number; step: number }) {
  const [muted, setMutedState] = useState(isMuted());

  useEffect(() => onMutedChange(setMutedState), []);

  // Opening sound. If the browser blocks autoplay, play a chime on the first interaction.
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    tryStart().then((running) => {
      if (cancelled) return;
      if (running) playIntro(letters, firstDelay, step);
      else cleanup = onFirstGesture(() => playChime());
    });
    return () => { cancelled = true; cleanup?.(); };
  }, [letters, firstDelay, step]);

  // Hover and click sounds for every interactive element on the page.
  useEffect(() => {
    let lastHovered: Element | null = null;

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return; // no hover ticks on touch screens
      const el = (e.target as Element | null)?.closest(INTERACTIVE) ?? null;
      if (el && el !== lastHovered) playHover();
      lastHovered = el;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if ((e.target as Element | null)?.closest(INTERACTIVE)) playClick();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && (e.target as Element | null)?.closest?.(INTERACTIVE)) playClick();
    };

    document.addEventListener('pointerover', onOver, true);
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerover', onOver, true);
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey, true);
    };
  }, []);

  const toggle = async () => {
    const next = !muted;
    setMuted(next);
    if (!next && (await tryStart())) playClick();
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3, duration: 0.5 }}
      aria-label={muted ? 'Turn sound effects on' : 'Turn sound effects off'}
      aria-pressed={!muted}
      title={muted ? 'Sound off' : 'Sound on'}
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full border border-[var(--nf-line)] bg-[var(--nf-bg)]/80 px-3.5 py-2 font-mono-nf text-[0.7rem] text-[var(--nf-text)]/70 backdrop-blur-xl transition-colors hover:text-[var(--nf-accent)]"
    >
      {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      {muted ? 'sound off' : 'sound on'}
    </motion.button>
  );
}
