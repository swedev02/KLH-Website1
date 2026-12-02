import { ChevronDown } from 'lucide-react';
import { faqs } from '../content/content';
import { SectionHeading } from './SectionHeading';

export function Faq() {
  return (
    <section className="section section-tinted" id="faq" aria-labelledby="faq-title">
      <div className="container container-narrow">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked questions" align="center" />
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>
                <span>{f.q}</span>
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
