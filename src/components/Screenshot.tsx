import { site } from '../config/site';

interface Props {
  shot: { src: string; alt: string };
  /** Load immediately (above the fold) instead of lazily. */
  priority?: boolean;
}

/** A real application screenshot in a simple window frame. Opens full size in a new tab. */
export function Screenshot({ shot, priority = false }: Props) {
  const { width, height } = site.screenshotSize;
  return (
    <figure className="screenshot">
      <a href={shot.src} target="_blank" rel="noopener" aria-label={`${shot.alt} (opens full-size image in a new tab)`}>
        <img
          src={shot.src}
          alt={shot.alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </a>
    </figure>
  );
}
