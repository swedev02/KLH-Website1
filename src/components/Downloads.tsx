import { useEffect, useState } from 'react';
import { site, type PlatformId } from '../config/site';
import { installGuides } from '../content/content';
import { DownloadButton } from './DownloadButton';
import { PlatformIcon } from './PlatformIcon';
import { SectionHeading } from './SectionHeading';

/** Best-effort guess of the visitor's OS, used only to label a card "Your system". */
function detectPlatform(): PlatformId | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  if (/iPhone|iPad|Android/i.test(ua)) return null;
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macos';
  if (/Windows/i.test(ua)) return 'windows';
  return null;
}

const order: PlatformId[] = ['windows', 'macos'];

export function Downloads() {
  const [detected, setDetected] = useState<PlatformId | null>(null);
  useEffect(() => setDetected(detectPlatform()), []);

  return (
    <section className="section section-navy" id="download" aria-labelledby="download-title">
      <div className="container">
        <SectionHeading
          id="download-title"
          eyebrow="Download"
          title={`Download ${site.fullName}`}
          intro="Choose the version for your computer. Windows and macOS have separate installers."
          align="center"
        />
        <div className="download-grid">
          {order.map((id) => {
            const dl = site.downloads[id];
            const guide = installGuides[id];
            return (
              <article key={id} className={`download-card${detected === id ? ' is-detected' : ''}`} aria-labelledby={`dl-${id}-title`}>
                <div className="download-card-head">
                  <span className="platform-badge" aria-hidden="true">
                    <PlatformIcon platform={id} size={28} />
                  </span>
                  <div>
                    <h3 id={`dl-${id}-title`}>
                      {site.fullName} for {dl.name}
                    </h3>
                    {detected === id && <span className="detected-tag">Matches this computer</span>}
                  </div>
                </div>
                <dl className="download-specs">
                  <div>
                    <dt>Installer format</dt>
                    <dd>{dl.format}</dd>
                  </div>
                  <div>
                    <dt>Runs on</dt>
                    <dd>{dl.architecture}</dd>
                  </div>
                  <div>
                    <dt>Version</dt>
                    <dd>{site.version}</dd>
                  </div>
                  {dl.fileSize && (
                    <div>
                      <dt>Size</dt>
                      <dd>{dl.fileSize}</dd>
                    </div>
                  )}
                </dl>
                <p className="download-info">{guide.intro}</p>
                <DownloadButton platform={id} size="lg" />
                {dl.fileName && <p className="download-file">{dl.fileName}</p>}
                <a href={`#install-${id}`} className="text-link">
                  {dl.name} installation steps
                </a>
              </article>
            );
          })}
        </div>
        <p className="download-footnote">
          The installers are not code-signed, so Windows SmartScreen or macOS Gatekeeper shows a warning the first time
          you open them. The installation guide below explains how to continue.
        </p>
      </div>
    </section>
  );
}
