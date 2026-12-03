/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KLH Lecture Studio website — central configuration
 *
 *  This is the ONLY file you need to edit to:
 *    • set or change the Windows / macOS download links
 *    • update the version number, file names and file sizes
 *    • change the support contact
 *
 *  Every download button on the site (header, hero, download cards, footer)
 *  reads from here. While a URL is still a placeholder, its buttons are shown
 *  as "Download link coming soon" instead of linking to a broken address.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * Download links — installer files attached to GitHub Releases.
 * The repository must be public for visitors to download them.
 * For a new version, upload the files to a new release and paste the asset links here.
 */
export const WINDOWS_DOWNLOAD_URL =
  'https://github.com/sweteamlead1/KLHA-LECTURE-STUDIO-/releases/download/2.0/KLH.Lecture.Studio.Setup.2.0.0.1.exe';

export const MACOS_DOWNLOAD_URL =
  'https://github.com/sweteamlead1/KLHA-LECTURE-STUDIO-/releases/download/2.0/KLH.Lecture.Studio-2.0.0-arm64.dmg';

export type PlatformId = 'windows' | 'macos';

export interface PlatformDownload {
  id: PlatformId;
  /** Short name used on buttons: "Download for Windows". */
  name: string;
  url: string;
  /** Installer format shown on the card. */
  format: string;
  /** Optional file name shown under the button. Leave empty to hide. */
  fileName: string;
  /** Optional file size, e.g. "180 MB". Leave empty to hide. */
  fileSize: string;
  /** Short note about which machines the build runs on. */
  architecture: string;
}

export const site = {
  productName: 'KLH Lecture Studio',
  version: '2.0',
  fullName: 'KLH Lecture Studio 2.0',
  university: 'KLH University',
  campus: 'Aziznagar Campus',
  /**
   * Public address of this website, e.g. 'https://lecturestudio.klh.edu.in'.
   * Link previews (the logo card shown when the link is shared) need it.
   * On Vercel it can stay empty: the production address is picked up automatically.
   * Set it when using a custom domain or another host, then rebuild.
   */
  siteUrl: '',

  support: {
    /** Placeholder — replace with the real support contact. */
    label: 'Faculty IT Support',
    email: 'SUPPORT_EMAIL',
    /** Optional extra line, e.g. office location or extension. */
    note: 'Contact details to be confirmed.',
  },

  downloads: {
    windows: {
      id: 'windows',
      name: 'Windows',
      url: WINDOWS_DOWNLOAD_URL,
      format: '.exe installer',
      fileName: 'KLH.Lecture.Studio.Setup.2.0.0.1.exe',
      fileSize: '152 MB',
      architecture: '64-bit Windows (x64)',
    },
    macos: {
      id: 'macos',
      name: 'macOS',
      url: MACOS_DOWNLOAD_URL,
      format: '.dmg disk image',
      fileName: 'KLH.Lecture.Studio-2.0.0-arm64.dmg',
      fileSize: '154 MB',
      architecture: 'Apple silicon Macs (M1 and later)',
    },
  } satisfies Record<PlatformId, PlatformDownload>,

  /**
   * Screenshots of the real application, stored in /public/screenshots/.
   * To replace one, drop a new image in that folder and update its path here.
   * Set src to '' to fall back to the drawn illustration.
   */
  screenshots: {
    hero: {
      src: 'screenshots/dashboard.webp',
      alt: 'KLH Lecture Studio dashboard with quick actions, recording statistics and recent recordings',
    },
    recording: {
      src: 'screenshots/live-studio.webp',
      alt: 'Live Studio capturing a lecture slide, with the drawing toolbar, scenes, sources, audio mixer and recording controls',
    },
    editing: {
      src: 'screenshots/video-editor.webp',
      alt: 'Video Editor with the media library, preview monitor, properties panel and multi-track timeline',
    },
    captions: {
      src: 'screenshots/captions-studio.webp',
      alt: 'Captions Studio showing caption style presets, font, position and size settings next to the video preview',
    },
    streaming: {
      src: 'screenshots/youtube-live.webp',
      alt: 'YouTube Live Streaming Control dialog with stream key, session title, bitrate and frame rate settings',
    },
  },
  /** Pixel size of the screenshots above (used to reserve space while they load). */
  screenshotSize: { width: 1424, height: 861 },
} as const;

/**
 * True once a real link (a full https:// address or a path to a hosted file)
 * has replaced the placeholder text such as 'WINDOWS_DOWNLOAD_URL'.
 */
export function isDownloadReady(url: string): boolean {
  const u = url.trim();
  return u !== '' && !/^[A-Z_]+$/.test(u);
}

/** True once a real e-mail address has replaced the placeholder. */
export function isEmailReady(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
