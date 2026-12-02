import { Check } from 'lucide-react';
import { site } from '../config/site';
import { workflows } from '../content/content';
import { FeatureVisual } from './FeatureVisual';
import { Screenshot } from './Screenshot';
import { SectionHeading } from './SectionHeading';

export function Features() {
  return (
    <section className="section section-tinted" id="features" aria-labelledby="features-title">
      <div className="container">
        <SectionHeading
          id="features-title"
          eyebrow="Features"
          title="Built around the way lectures are made"
          intro="Each part of the application covers one stage of producing a lecture. They share one project, so a recording moves from studio to editor to captions without exporting in between."
          align="center"
        />
        <div className="feature-list">
          {workflows.map((w, i) => (
            <article
              key={w.id}
              id={`feature-${w.id}`}
              className={`feature-block${i % 2 ? ' is-reversed' : ''}`}
              aria-labelledby={`feature-${w.id}-title`}
            >
              <div className="feature-copy">
                <span className="feature-icon" aria-hidden="true">
                  <w.icon size={22} strokeWidth={1.8} />
                </span>
                <h3 id={`feature-${w.id}-title`}>{w.title}</h3>
                <p className="feature-desc">{w.description}</p>
                <ul className="check-list">
                  {w.features.map((f) => (
                    <li key={f.title}>
                      <Check size={18} strokeWidth={2.2} aria-hidden="true" />
                      <span>
                        <strong>{f.title}.</strong> {f.detail}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="feature-path">
                  <span>In the app</span>
                  {w.path}
                </p>
              </div>
              {site.screenshots[w.id].src ? (
                <div className="feature-visual">
                  <Screenshot shot={site.screenshots[w.id]} />
                </div>
              ) : (
                <div className="feature-visual" aria-hidden="true">
                  <FeatureVisual id={w.id} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
