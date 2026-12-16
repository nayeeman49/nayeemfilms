type Props = { className?: string; cursor?: boolean; label?: boolean };

/** The NayeemFilms_ wordmark: "Nayeem" in off-white, "Films" in mint, blinking underscore cursor. */
export function Wordmark({ className = '', cursor = true, label = true }: Props) {
  return (
    <span className={`nf-wordmark ${className}`} {...(label ? { role: 'img', 'aria-label': 'NayeemFilms' } : { 'aria-hidden': true })}>
      <span className="nf-w-a">Nayeem</span>
      <span className="nf-w-b">Films</span>
      <span className={`nf-w-b ${cursor ? 'nf-cursor' : ''}`}>_</span>
    </span>
  );
}
