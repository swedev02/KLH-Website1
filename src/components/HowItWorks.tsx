import { steps } from '../content/content';
import { SectionHeading } from './SectionHeading';

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <SectionHeading id="how-title" eyebrow="How it works" title="From classroom to published lecture in four steps" align="center" />
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>
                <span className="visually-hidden">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
