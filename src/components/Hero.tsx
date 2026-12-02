import { site } from '../config/site';
import { AppPreview } from './AppPreview';
import { DownloadButton } from './DownloadButton';
import { Screenshot } from './Screenshot';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            {site.fullName} · {site.university}
          </p>
          <h1 id="hero-title">Everything You Need to Create Better Lectures.</h1>
          <p className="lead">
            One desktop application to record your screen and webcam, edit recordings on a timeline, generate captions in
            English and Indian languages, and stream live to YouTube.
          </p>
          <div className="hero-actions">
            <DownloadButton platform="windows" size="lg" />
            <DownloadButton platform="macos" size="lg" variant="secondary" />
          </div>
          <p className="hero-meta">
            Windows: {site.downloads.windows.format} · macOS: {site.downloads.macos.format} for Apple silicon ·{' '}
            <a href="#install">Installation guide</a>
          </p>
        </div>
        <div className="hero-visual">
          {site.screenshots.hero.src ? (
            <Screenshot shot={site.screenshots.hero} priority />
          ) : (
            <AppPreview />
          )}
        </div>
      </div>
    </section>
  );
}
