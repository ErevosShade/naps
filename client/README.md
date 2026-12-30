# NAPS frontend

This folder is a standalone Vite, React and TypeScript project. It needs no backend, API keys, environment variables or browser automation.

## Hosting from Git

| Setting | Value |
| --- | --- |
| Root directory | `client` in the full repository, or `.` if this folder is the entire project |
| Framework | Vite |
| Node.js | 24 |
| Install | `npm ci` |
| Build | `npm run build` |
| Output | `dist` relative to this folder |

For a static file host, upload the **contents** of `dist/`, including `index.html` and `assets/`. Relative asset URLs support subdirectories. Navigation uses URL fragments such as `#editions`, so no server rewrite rule is needed.

## Local preview

Run `npm ci` once, then `npm run dev` during development or `npm run build` followed by `npm run preview` to review the production site.

## Content

The archive lives in `data.ts`. A missing URL displays “Link unavailable”. Add a verified replacement URL in `editorial-links.json` keyed by the numeric publication ID. Local documents belong in `docs/`, with names listed in `document-files.json`. Place team photos in `public/team/` and use paths like `./team/photo.png` in `teams.json`. Rebuild after any content update.

Before development and production builds, the standalone client tries to retrieve missing public files for Sunday, Resignation and Mahashivratri. Run `npm run links` to check this separately. Unavailable files produce a warning during a build. Set `NAPS_SKIP_IMPORT=1` to build with only checked-in content. Files retrieved by a remote build are included in that deployment and are not committed back to Git.

`Editorials.tsx` controls the topic groups and gallery order. Artwork positions follow the grid in `assets/journal.webp`. The list layout includes titles without artwork.

External publications, Google Fonts and the campus photograph require an internet connection. Bookmarks are local to the reader’s browser and site origin.
