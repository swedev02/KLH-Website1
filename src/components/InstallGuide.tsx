import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Info } from 'lucide-react';
import { site, type PlatformId } from '../config/site';
import { captionSetup, installGuides } from '../content/content';
import { PlatformIcon } from './PlatformIcon';
import { SectionHeading } from './SectionHeading';

const tabs: PlatformId[] = ['windows', 'macos'];

export function InstallGuide() {
  const [active, setActive] = useState<PlatformId>('windows');
  const tabRefs = useRef<Record<PlatformId, HTMLButtonElement | null>>({ windows: null, macos: null });

  // Links such as #install-macos open the matching tab.
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#install-(windows|macos)$/);
      if (m) setActive(m[1] as PlatformId);
    };
    // Also catch clicks on a link whose hash is already in the URL (no hashchange fires).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#install-"]');
      const m = a?.getAttribute('href')?.match(/^#install-(windows|macos)$/);
      if (m) setActive(m[1] as PlatformId);
    };
    sync();
    window.addEventListener('hashchange', sync);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', sync);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const i = tabs.indexOf(active);
    const next =
      e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs[tabs.length - 1] : tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section" id="install" aria-labelledby="install-title">
      <div className="container">
        <SectionHeading
          id="install-title"
          eyebrow="Installation guide"
          title="Install and set up the application"
          intro="Follow the steps for your operating system. Installation takes a few minutes and needs no technical knowledge."
        />

        {/* Anchors so download cards can link straight to a tab. */}
        <span id="install-windows" className="anchor" />
        <span id="install-macos" className="anchor" />

        <div className="tabs" role="tablist" aria-label="Operating system">
          {tabs.map((id) => (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={`panel-${id}`}
              tabIndex={active === id ? 0 : -1}
              className="tab"
              onClick={() => setActive(id)}
              onKeyDown={onKeyDown}
            >
              <PlatformIcon platform={id} size={18} />
              {site.downloads[id].name}
            </button>
          ))}
        </div>

        {tabs.map((id) => {
          const g = installGuides[id];
          return (
            <div
              key={id}
              role="tabpanel"
              id={`panel-${id}`}
              aria-labelledby={`tab-${id}`}
              hidden={active !== id}
              tabIndex={0}
              className="tab-panel"
            >
              <h3 className="visually-hidden">Installing on {site.downloads[id].name}</h3>
              <ol className="install-steps">
                {g.steps.map((s, i) => (
                  <li key={i}>
                    <span className="install-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <p>{s.text}</p>
                      {s.image && <img src={s.image} alt={s.imageAlt ?? ''} loading="lazy" className="install-shot" />}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="callout">
                <Info size={18} aria-hidden="true" />
                <span>{g.note}</span>
              </p>
            </div>
          );
        })}

        <div className="caption-setup" aria-labelledby="caption-setup-title">
          <h3 id="caption-setup-title">Setting up automatic captions (Windows)</h3>
          <p>
            Captions use a free speech engine that runs on your own computer, so nothing is uploaded. It needs a one-time
            setup:
          </p>
          <ol>
            {captionSetup.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="muted">
            Speed depends on your computer: on a laptop the Base model takes roughly 2–6 times the length of the recording.
            An optional cloud speech service can be used instead (Captions → Speech engine → Cloud service), which uploads
            the lecture audio.
          </p>
        </div>
      </div>
    </section>
  );
}
