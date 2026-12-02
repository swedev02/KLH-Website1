import { Captions, Clapperboard, Film, LayoutDashboard, MonitorPlay, Settings } from 'lucide-react';

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: MonitorPlay, label: 'Live Studio' },
  { icon: Clapperboard, label: 'Video Editor', active: true },
  { icon: Captions, label: 'Captions' },
  { icon: Film, label: 'Recordings' },
  { icon: Settings, label: 'Settings' },
];

/** Track names and clip positions (as % of the timeline width). */
const tracks: { name: string; kind: string; clips: [number, number][] }[] = [
  { name: 'Main video', kind: 'video', clips: [[0, 38], [39.5, 92]] },
  { name: 'Images & Text', kind: 'text', clips: [[2, 18], [56, 70]] },
  { name: 'Captions', kind: 'caption', clips: [[3, 13], [14, 25], [26, 36], [41, 53], [54, 66], [67, 80]] },
  { name: 'Voice', kind: 'audio', clips: [[0, 92]] },
  { name: 'Music', kind: 'music', clips: [[0, 20]] },
];

/**
 * A drawn illustration of the Video Editor, built from the app's real page and
 * track names. Replace with a real screenshot via site.screenshots.hero.
 */
export function AppPreview() {
  return (
    <figure className="app-preview" role="img" aria-label="Illustration of the KLH Lecture Studio Video Editor: a lecture slide with a webcam overlay and caption in the preview, and a timeline with video, text, caption, voice and music tracks.">
      <div className="ap-titlebar" aria-hidden="true">
        <span className="ap-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ap-title">KLH Lecture Studio — Video Editor</span>
      </div>
      <div className="ap-body" aria-hidden="true">
        <aside className="ap-nav">
          {nav.map(({ icon: Icon, label, active }) => (
            <span key={label} className={active ? 'is-active' : undefined}>
              <Icon size={13} strokeWidth={2} />
              <em>{label}</em>
            </span>
          ))}
        </aside>
        <div className="ap-main">
          <div className="ap-monitor">
            <div className="ap-slide">
              <b>Unit 3 · Data Structures</b>
              <span className="ap-line w80" />
              <span className="ap-line w65" />
              <span className="ap-line w72" />
              <span className="ap-chart">
                <i style={{ height: '40%' }} />
                <i style={{ height: '65%' }} />
                <i style={{ height: '52%' }} />
                <i style={{ height: '85%' }} />
              </span>
              <span className="ap-ink" />
            </div>
            <div className="ap-cam">
              <span className="ap-person" />
            </div>
            <div className="ap-caption">A stack follows the last-in, first-out rule.</div>
          </div>
          <div className="ap-timeline">
            <div className="ap-ruler">
              {['00:00', '05:00', '10:00', '15:00', '20:00'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {tracks.map((t) => (
              <div className="ap-track" key={t.name}>
                <span className="ap-track-name">{t.name}</span>
                <span className="ap-lane">
                  {t.clips.map(([a, b], i) => (
                    <i key={i} className={`k-${t.kind}`} style={{ left: `${a}%`, width: `${b - a}%` }} />
                  ))}
                </span>
              </div>
            ))}
            <span className="ap-playhead" />
          </div>
        </div>
      </div>
      <figcaption className="visually-hidden">Illustration, not an actual screenshot.</figcaption>
    </figure>
  );
}
