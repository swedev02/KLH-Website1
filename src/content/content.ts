/**
 * Website copy. Every statement here is based on the KLH Lecture Studio 2.0
 * documentation and build configuration. Edit text here — the components only
 * handle layout.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Captions,
  MonitorPlay,
  Radio,
  Scissors,
} from 'lucide-react';

export type WorkflowId = 'recording' | 'editing' | 'captions' | 'streaming';

export interface Workflow {
  id: WorkflowId;
  icon: LucideIcon;
  title: string;
  /** One-line summary used in the About section. */
  summary: string;
  /** Longer description used in the Features section. */
  description: string;
  /** Where to find it in the app. */
  path: string;
  features: { title: string; detail: string }[];
}

export const workflows: Workflow[] = [
  {
    id: 'recording',
    icon: MonitorPlay,
    title: 'Lecture Recording',
    summary: 'Capture your screen, webcam and voice together, and draw on screen while you teach.',
    description:
      'Live Studio records a screen or a single window with your webcam in the corner, mixes your microphone and computer audio, and lets you annotate slides as you speak. Recordings are saved as MP4 files in the app’s library.',
    path: 'Live Studio → pick a screen → add webcam → set audio → Start Recording',
    features: [
      { title: 'Screen and window recording', detail: 'Record an entire display or just one application window.' },
      { title: 'Webcam picture-in-picture', detail: 'Place your webcam over the screen capture so students can see you.' },
      { title: 'Audio mixer', detail: 'Balance microphone and computer sound, with RNNoise noise suppression.' },
      { title: 'On-screen annotations', detail: 'Draw over slides or any application, with click-through and hotkeys.' },
      { title: 'Background blur', detail: 'Blur the room behind you in the webcam image.' },
    ],
  },
  {
    id: 'editing',
    icon: Scissors,
    title: 'Video Editing',
    summary: 'Trim, split and polish recordings on a timeline without ever changing the original file.',
    description:
      'The Video Editor is non-destructive: a project stores your edit decisions and the original recording is never modified. What you see in the preview is what the export produces.',
    path: 'Recordings → Edit video → trim, split, add titles → Export',
    features: [
      { title: 'Timeline-based editing', detail: 'Seven ready-made tracks for video, overlays, text, captions, voice, music and sound effects.' },
      { title: 'Trim, split and merge clips', detail: 'Split at the playhead, drag edges to trim, ripple-delete gaps and merge clips back together.' },
      { title: 'Titles and university branding', detail: 'Titles, lower thirds, plain text and KLH branding presets, plus image and logo overlays.' },
      { title: 'Audio adjustments and noise reduction', detail: 'Volume up to 200 %, fades, noise reduction and detaching audio to its own track.' },
      { title: 'Export in multiple resolutions', detail: '720p, 1080p, 4K or a custom size, in H.264 or H.265, using hardware encoding when available.' },
    ],
  },
  {
    id: 'captions',
    icon: Captions,
    title: 'Captions Studio',
    summary: 'Generate captions from your lecture audio in English or Indian languages, then review and export them.',
    description:
      'Captions Studio transcribes the lecture audio, splits it into readable captions and lets you correct every line before you publish. Transcription can run entirely on your own computer, so nothing is uploaded.',
    path: 'Recordings → Captions → choose language → Generate captions',
    features: [
      { title: 'Automatic speech-to-text', detail: 'Runs locally with whisper.cpp, or through an OpenAI-compatible cloud service if you prefer.' },
      { title: 'English and Indian languages', detail: 'English, Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, Urdu and Punjabi, or auto-detect.' },
      { title: 'Edit and customise captions', detail: 'Correct text, adjust timing, split and merge lines, and choose from six caption styles.' },
      { title: 'Export SRT and VTT files', detail: 'Save separate subtitle files for YouTube, LMS platforms and media players.' },
      { title: 'Burn captions into videos', detail: 'Render captions permanently into the exported MP4.' },
    ],
  },
  {
    id: 'streaming',
    icon: Radio,
    title: 'Live Streaming',
    summary: 'Broadcast a lecture live to YouTube from the same studio you record in.',
    description:
      'Stream your Live Studio scene directly to YouTube Live over a secure RTMPS connection. Your stream key is stored encrypted on your computer.',
    path: 'Live Studio → scene → YouTube Live Stream → stream key → Go live',
    features: [
      { title: 'YouTube Live streaming', detail: 'Go live with your YouTube stream key, sent over secure RTMPS.' },
      { title: 'Scene configuration', detail: 'Set up the screen, webcam and audio layout before you go live.' },
      { title: 'Stream performance monitoring', detail: 'See the live status of your stream from any page of the app.' },
      { title: 'FPS and bitrate monitoring', detail: 'Watch frame rate and bitrate while you are on air.' },
    ],
  },
];

export const steps = [
  {
    title: 'Record your lecture',
    detail: 'Open Live Studio, choose your screen, add your webcam and press Start Recording.',
  },
  {
    title: 'Edit and enhance',
    detail: 'Open the recording in the Video Editor to trim mistakes, add titles and adjust audio.',
  },
  {
    title: 'Generate and review captions',
    detail: 'Create captions in your teaching language, then check and correct them line by line.',
  },
  {
    title: 'Export or live-stream',
    detail: 'Export an MP4 with captions, save subtitle files, or stream live to YouTube.',
  },
];

export interface InstallStep {
  text: string;
  /** Optional screenshot path in /public, e.g. 'screenshots/install-win-1.png'. */
  image?: string;
  imageAlt?: string;
}

export const installGuides: Record<'windows' | 'macos', { intro: string; steps: InstallStep[]; note: string }> = {
  windows: {
    intro: 'The Windows installer lets you choose the install folder and adds Desktop and Start Menu shortcuts.',
    steps: [
      { text: 'Download the Windows installer (.exe) from the Download section above.' },
      { text: 'Open the downloaded file from your Downloads folder.' },
      {
        text: 'If Windows SmartScreen shows “Windows protected your PC”, select More info, then Run anyway. This appears because the installer is not code-signed.',
      },
      { text: 'Follow the installer: choose an install folder or keep the default, then select Install.' },
      { text: 'Start KLH Lecture Studio from the Desktop or Start Menu shortcut.' },
      {
        text: 'If your webcam or microphone does not appear, open Windows Settings → Privacy & security → Camera (and Microphone) and make sure desktop apps are allowed access.',
      },
    ],
    note: 'Your recordings and projects are saved in Documents\\KLH Lecture Studio.',
  },
  macos: {
    intro: 'The macOS build is a disk image (.dmg) for Mac computers with Apple silicon.',
    steps: [
      { text: 'Download the macOS disk image (.dmg) from the Download section above.' },
      { text: 'Open the downloaded .dmg file and drag KLH Lecture Studio into the Applications folder.' },
      {
        text: 'The first time, open Applications, Control-click KLH Lecture Studio and choose Open. If macOS still blocks it, go to System Settings → Privacy & Security and select Open Anyway. This is needed because the app is not notarised by Apple.',
      },
      {
        text: 'When prompted, allow Camera, Microphone and Screen Recording access. You can change these later in System Settings → Privacy & Security.',
      },
      { text: 'If you turned on Screen Recording access after the app was already open, quit and reopen the app.' },
    ],
    note: 'For local captions on a Mac, a whisper-cli installed with Homebrew is detected automatically.',
  },
};

export const captionSetup = [
  'Download the Windows build of whisper.cpp (whisper-bin-x64.zip) from the whisper.cpp releases page on GitHub and unzip it anywhere.',
  'In the app, open Captions → Speech engine, select Locate and choose whisper-cli.exe.',
  'Select Get next to a speech model. Base (142 MB) suits most laptops; Small is more accurate but slower. Use a multilingual model for Telugu or Hindi.',
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'What is KLH Lecture Studio 2.0?',
    a: 'It is a desktop application for KLH University faculty that brings lecture recording, video editing, caption generation and YouTube live streaming together in one app.',
  },
  {
    q: 'Is it available for Windows and macOS?',
    a: 'Yes. There is a Windows installer (.exe) for 64-bit Windows and a macOS disk image (.dmg) for Mac computers with Apple silicon (M1 and later). Download the version that matches your computer.',
  },
  {
    q: 'Can I record my screen and webcam simultaneously?',
    a: 'Yes. Live Studio records your screen or a single window with your webcam shown as picture-in-picture, together with your microphone and computer audio. You can also blur your webcam background and draw on screen while recording.',
  },
  {
    q: 'Can I edit recorded lectures?',
    a: 'Yes. Choose Edit video on any recording to open it in the Video Editor. You can trim, split, delete and merge clips, add titles and branding, adjust audio and export a new MP4. The original recording is never changed.',
  },
  {
    q: 'Does it support Telugu and other Indian languages?',
    a: 'Yes. Captions can be generated in Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, Urdu and Punjabi, as well as English. Accuracy for Indian languages is lower than for English with the smaller speech models, so please review captions before publishing.',
  },
  {
    q: 'Can I stream directly to YouTube?',
    a: 'Yes. Enter your YouTube stream key in Live Studio and go live. Frame rate and bitrate are shown while you stream, and the stream keeps running if you switch to another page of the app.',
  },
  {
    q: 'Can I export videos with subtitles?',
    a: 'Yes. You can burn captions into the exported MP4, save separate SRT or VTT subtitle files, or do both. Captions stay editable in the project after export.',
  },
  {
    q: 'Do my lecture recordings get uploaded anywhere?',
    a: 'No, not unless you choose to. Recordings and projects stay on your computer. With the recommended local speech engine, captions are generated on your computer too. Audio is uploaded only if you select the optional cloud speech service.',
  },
  {
    q: 'What do I need for automatic captions?',
    a: 'The local speech engine is free. Download whisper.cpp once, point the app to it, and download a speech model from within the app. See “Setting up captions” in the Installation Guide.',
  },
];
