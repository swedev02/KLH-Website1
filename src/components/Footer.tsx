import { Mail } from 'lucide-react';
import logoUrl from '../assets/klh-logo.webp';
import { isDownloadReady, isEmailReady, site, type PlatformId } from '../config/site';

function FooterDownload({ id }: { id: PlatformId }) {
  const dl = site.downloads[id];
  if (!isDownloadReady(dl.url)) {
    return (
      <span className="footer-muted">
        {dl.name} download <span className="footer-soon">(coming soon)</span>
      </span>
    );
  }
  return (
    <a href={dl.url} download={dl.fileName || true} rel="noopener">
      Download for {dl.name}
    </a>
  );
}

export function Footer() {
  const { support } = site;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">
            <img src={logoUrl} alt={`${site.university}, ${site.campus}`} width={100} height={44} loading="lazy" />
          </span>
          <p>
            <strong>{site.fullName}</strong>
            <br />
            Lecture recording, editing, captioning and live streaming for {site.university} faculty.
          </p>
        </div>

        <nav aria-label="Downloads">
          <h2>Download</h2>
          <ul>
            <li>
              <FooterDownload id="windows" />
            </li>
            <li>
              <FooterDownload id="macos" />
            </li>
          </ul>
        </nav>

        <nav aria-label="Help">
          <h2>Help</h2>
          <ul>
            <li>
              <a href="#install-windows">Windows installation</a>
            </li>
            <li>
              <a href="#install-macos">macOS installation</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2>Support</h2>
          <p className="footer-support">
            {support.label}
            <br />
            {isEmailReady(support.email) ? (
              <a href={`mailto:${support.email}`}>
                <Mail size={15} aria-hidden="true" /> {support.email}
              </a>
            ) : (
              <span className="footer-muted">{support.note}</span>
            )}
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.university}, {site.campus}. {site.productName} is developed for the faculty of{' '}
          {site.university}.
        </p>
      </div>
    </footer>
  );
}
