# Rafael Moraes — Game Development Portfolio

A responsive, static portfolio for GitHub Pages. Plain HTML, CSS, and JavaScript; no production dependencies.

## Local preview

Requires Node.js 22 or later.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Run `npm run check` to verify asset references and `npm run build` to generate `dist/`.

## GitHub Pages

Push this repository to GitHub with `main` as its default branch. Under **Settings → Pages → Build and deployment**, choose **GitHub Actions**. The included workflow builds and publishes `dist/` on pushes to `main`. Relative asset paths work both at a domain root and a repository subpath.

## Content and media

- `app.js` contains project descriptions, categories, durations, and contribution details.
- `index.html` contains the introduction, career history, skills, and contact details.
- `assets/videos/` contains optimized 720p H.264/AAC copies of the seven supplied reels, retaining their audio. Original files remain untouched outside this repository.
- `assets/posters/` contains stills extracted from those reels.
- `resume.html` presents the supplied résumé as a responsive web page. The original PDF is not included in the site assets or deployment.
- DM Sans and Space Grotesk load from Google Fonts; local system fallbacks work offline.

Gallery videos load when they enter view and loop silently. Offscreen, filtered, and background-tab previews pause, as do all previews while a detail dialog is open. A Pause previews button controls gallery motion; reduced-motion visitors start with previews paused. Clicking a preview opens its details. Each detail player starts muted at 25% volume and offers an explicit Unmute button, a volume slider, and native playback controls. Closing the dialog stops and unloads its video and resumes eligible gallery previews.

## Adding projects

Add a poster and a web-compatible MP4 under the corresponding asset directories, then add a project object in `app.js`. Update the project count in `index.html` and expected count in `scripts/check.mjs`. Prefer H.264 video with yuv420p, AAC audio, and faststart. Avoid large unoptimized source files.

## Content plan

The site progresses from an introduction, through gameplay evidence and project details, into technical background, career history, and contact. Magic: The Gathering – Puzzle Quest is featured because the résumé supplies a concrete contribution breakdown. Unannounced games retain generic names. More detailed contribution breakdowns, dates, platform links, and case studies can be added when supplied; they are not invented from footage.

Professional claims are based on the supplied résumé. Footage descriptions describe visible gameplay, not authorship of every feature. Game footage, artwork, and trademarks belong to their respective owners; this repository does not grant a license to reuse them.
