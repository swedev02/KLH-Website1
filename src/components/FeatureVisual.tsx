import { Circle, Mic, Monitor, PenLine, Radio, Video } from 'lucide-react';
import type { WorkflowId } from '../content/content';

/** Small decorative illustrations, one per workflow. Purely presentational. */
export function FeatureVisual({ id }: { id: WorkflowId }) {
  switch (id) {
    case 'recording':
      return (
        <div className="fv fv-recording">
          <div className="fv-screen">
            <span className="fv-rec">
              <Circle size={8} fill="currentColor" /> REC
            </span>
            <span className="ap-line w72" />
            <span className="ap-line w55" />
            <span className="fv-ink" />
            <span className="fv-cam">
              <span className="ap-person" />
            </span>
          </div>
          <div className="fv-sources">
            <span>
              <Monitor size={15} /> Display 1
            </span>
            <span>
              <Video size={15} /> Webcam · blur on
            </span>
            <span>
              <PenLine size={15} /> Draw on screen
            </span>
          </div>
          <div className="fv-mixer">
            {[
              ['Microphone', 72],
              ['Computer audio', 38],
            ].map(([label, level]) => (
              <div key={label} className="fv-meter">
                <span>
                  <Mic size={13} /> {label}
                </span>
                <i>
                  <b style={{ width: `${level}%` }} />
                </i>
              </div>
            ))}
          </div>
        </div>
      );

    case 'editing':
      return (
        <div className="fv fv-editing">
          <div className="fv-toolbar">
            {['Split', 'Trim', 'Text', 'Speed', 'Fade', 'Export'].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {[
            ['Main video', 'video', [[0, 34], [36, 70], [72, 100]]],
            ['Overlay video', 'overlay', [[50, 68]]],
            ['Images & Text', 'text', [[0, 16], [72, 90]]],
            ['Voice', 'audio', [[0, 100]]],
            ['Music', 'music', [[0, 30]]],
          ].map(([name, kind, clips]) => (
            <div className="ap-track" key={name as string}>
              <span className="ap-track-name">{name as string}</span>
              <span className="ap-lane">
                {(clips as number[][]).map(([a, b], i) => (
                  <i key={i} className={`k-${kind}`} style={{ left: `${a}%`, width: `${b - a}%` }} />
                ))}
              </span>
            </div>
          ))}
          <span className="fv-split" />
        </div>
      );

    case 'captions':
      return (
        <div className="fv fv-captions">
          <div className="fv-langs">
            {['English', 'తెలుగు', 'हिन्दी', 'தமிழ்', 'ಕನ್ನಡ', 'മലയാളം'].map((l, i) => (
              <span key={l} className={i === 1 ? 'is-active' : undefined}>
                {l}
              </span>
            ))}
          </div>
          {[
            ['00:01:12.4', 'Today we look at how a stack stores data.'],
            ['00:01:16.0', 'ఇది చివరగా వచ్చినది మొదట బయటకు వెళ్తుంది.'],
            ['00:01:20.8', 'Push adds an item, pop removes the top item.'],
          ].map(([t, text], i) => (
            <div key={t} className={`fv-cue${i === 1 ? ' is-active' : ''}`}>
              <code>{t}</code>
              <span>{text}</span>
            </div>
          ))}
          <div className="fv-exports">
            <span>SRT</span>
            <span>VTT</span>
            <span>Burn into MP4</span>
          </div>
        </div>
      );

    case 'streaming':
      return (
        <div className="fv fv-streaming">
          <div className="fv-live">
            <span className="fv-badge">
              <Radio size={14} /> YouTube Live
            </span>
            <span className="fv-onair">On air</span>
          </div>
          <div className="fv-screen fv-screen-sm">
            <span className="ap-line w65" />
            <span className="ap-line w45" />
            <span className="fv-cam">
              <span className="ap-person" />
            </span>
          </div>
          <div className="fv-stats">
            {['Frame rate (FPS)', 'Bitrate'].map((label, i) => (
              <div key={label}>
                <span>{label}</span>
                <svg viewBox="0 0 120 32" preserveAspectRatio="none">
                  <polyline
                    points={
                      i === 0
                        ? '0,10 12,9 24,10 36,9 48,10 60,9 72,10 84,9 96,10 108,9 120,10'
                        : '0,18 12,14 24,16 36,12 48,15 60,13 72,17 84,12 96,14 108,13 120,15'
                    }
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
