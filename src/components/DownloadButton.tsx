import { isDownloadReady, site, type PlatformId } from '../config/site';
import { PlatformIcon } from './PlatformIcon';

interface Props {
  platform: PlatformId;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
  /** Show the short label ("Windows") instead of "Download for Windows". */
  compact?: boolean;
}

/**
 * The one download button used everywhere on the site. Each instance reads its
 * own platform's URL from src/config/site.ts, so the Windows and macOS buttons
 * are fully independent. Until a real URL is configured the button is rendered
 * as unavailable instead of linking to a placeholder.
 */
export function DownloadButton({ platform, variant = 'primary', size = 'md', compact = false }: Props) {
  const dl = site.downloads[platform];
  const ready = isDownloadReady(dl.url);
  const label = compact ? dl.name : `Download for ${dl.name}`;
  const className = `btn btn-${variant} btn-${size}`;

  if (!ready) {
    return (
      <span className={`${className} is-unavailable`} title={`The ${dl.name} download link will be available soon`}>
        <PlatformIcon platform={platform} size={size === 'lg' ? 20 : 18} />
        <span>
          {label}
          <span className="btn-sub">Link coming soon</span>
        </span>
      </span>
    );
  }

  return (
    <a className={className} href={dl.url} download={dl.fileName || true} rel="noopener" data-platform={platform}>
      <PlatformIcon platform={platform} size={size === 'lg' ? 20 : 18} />
      <span>{label}</span>
    </a>
  );
}
