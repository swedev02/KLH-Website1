import { site } from '../config/site';
import { workflows } from '../content/content';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          eyebrow="About the application"
          title="One integrated platform for lecture content"
          intro={`${site.fullName} is a desktop application for ${site.university} faculty. It replaces separate tools for recording, editing, captioning and streaming with a single application, so lecturers can produce clear, accessible teaching videos without specialist software skills.`}
        />
        <ol className="about-grid">
          {workflows.map((w, i) => (
            <li key={w.id} className="about-card">
              <span className="about-icon" aria-hidden="true">
                <w.icon size={22} strokeWidth={1.8} />
              </span>
              <span className="about-num">0{i + 1}</span>
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <a href={`#feature-${w.id}`} className="text-link">
                Learn more<span className="visually-hidden"> about {w.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="about-notes">
          <p>
            <strong>Your originals stay safe.</strong> Editing is non-destructive: projects store edit decisions and the
            original recording is never modified.
          </p>
          <p>
            <strong>Your content stays on your computer.</strong> Recordings and projects are stored locally, and captions
            can be generated offline with the local speech engine.
          </p>
          <p>
            <strong>Keep working while you record.</strong> A recording or live stream keeps running when you switch to
            another page of the app.
          </p>
        </div>
      </div>
    </section>
  );
}
