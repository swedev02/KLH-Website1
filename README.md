# KLH Lecture Studio 2.0 — Product Website

Single-page product website for KLH Lecture Studio 2.0, the desktop application KLH University faculty use to record, edit, caption and live-stream lectures.

Built with Vite, React 19 and TypeScript, plus plain CSS and Lucide icons, which matches the app's own stack. The site has no router and no backend. The build is a folder of static files that you can host anywhere.

## Run and build

```powershell
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the built dist/ folder
```

Upload the contents of `dist/` to any static host. Asset paths are relative, so it also works from a sub-folder.

## Where to change things

| What | File |
|---|---|
| **Download links** (`WINDOWS_DOWNLOAD_URL`, `MACOS_DOWNLOAD_URL`), version, file names, sizes, support contact, optional screenshots | `src/config/site.ts` |
| Feature text, workflow steps, installation steps, FAQ | `src/content/content.ts` |
| Colours, spacing, fonts | top of `src/styles.css` |
| Page title, description, social preview | `index.html` |

### Download links

Every download button (hero, download cards and footer) reads from `src/config/site.ts`. The Windows and macOS buttons are independent of each other.

The installers are hosted on the **GitHub Releases** page of the public repo `sweteamlead1/KLHA-LECTURE-STUDIO-`, not with the website. Each one is about 150 MB, which is too large for a Vercel Hobby deployment or a normal git commit.

| Button | Release asset (tag `2.0`) |
|---|---|
| Windows | `KLH.Lecture.Studio.Setup.2.0.0.1.exe` |
| macOS | `KLH.Lecture.Studio-2.0.0-arm64.dmg` |

> The repository must be **public** for faculty to download these files. Assets on a private repository return 404 for anyone who isn't signed in with access.

**To release a new version,** upload the installers to a new GitHub release. Then paste the asset links into `WINDOWS_DOWNLOAD_URL` / `MACOS_DOWNLOAD_URL` in `site.ts`, and update `fileName`, `fileSize` and `version`. If a value is set back to the placeholder text, its buttons show **"Link coming soon"**.

`*.exe`, `*.dmg` and `*.zip` files are listed in `.gitignore`, so local copies of the installers are never committed.

## Deploying to Vercel

Import the repository in Vercel and keep the detected settings:

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

After the first deploy, put the site address in `siteUrl` in `site.ts`.

### Screenshots

The screenshots in `public/screenshots/` were captured from the installed KLH Lecture Studio 2.0 application:

| Image | Used for |
|---|---|
| `dashboard.webp` | Hero |
| `live-studio.webp` | Lecture Recording feature |
| `video-editor.webp` | Video Editing feature |
| `captions-studio.webp` | Captions Studio feature |
| `youtube-live.webp` | Live Streaming feature |

To replace one, save a new image with the same name, or change its path and alt text under `screenshots` in `site.ts`. If you set a `src` to `''`, the section shows a drawn illustration instead. Installation steps also accept an optional `image` per step in `content.ts`.

## Facts the site relies on

These come from the app repository's `package.json` build configuration. Update `site.ts` if the build changes.

- **Windows:** NSIS `.exe` installer for x64 that lets you choose the install folder and creates Desktop and Start Menu shortcuts. It is unsigned, so SmartScreen warns on first run.
- **macOS:** `.dmg` for `arm64` (Apple silicon only). It is ad-hoc signed and not notarised, so Gatekeeper requires Control-click → Open or Open Anyway the first time.
