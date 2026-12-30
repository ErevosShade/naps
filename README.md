# NAPS · BIT Mesra — Design 2

A React and TypeScript frontend built with Vite. The server directory is intentionally empty. No database or API is required.

## Hosting

Use [the standalone frontend](client/README.md). Set the host root directory to `client`, the build command to `npm run build` and the output directory to `dist`. No backend is needed.

## Full repository development

Use Node.js 22.18 or newer. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use `npm test` for the archive checks. Run `npm run build` to type-check and generate the static site in `client/dist/`. Run `npm run preview` to preview the production build. Deploy the contents of `client/dist/` to a static host.

## Editing the site

- `client/main.ts` mounts the React app. `client/App.tsx` manages navigation and saved publications.
- `client/data.ts` contains the archive, ordered newest first. Add entries with unique numeric IDs, a title, an HTTPS URL, a type and a tag. Keep existing IDs stable so browser bookmarks keep working.
- For Editorial entries the tag is English or Hindi. The three entries with topics correspond to the images in `client/assets/editorials.webp` in order. Use the exact article URL attached to the title on Linktree. An empty URL keeps a title searchable with a “Link unavailable” label.
- For Summer and Winter issues the tag is the season year. The homepage carousel and issue selector group items by this tag. The Editions page also highlights the four most recent collections. Optional dates appear alongside issue titles.
- `client/archive.ts` handles search and filtering. Bookmarks stay in localStorage in the current browser and origin.

## Sources and artwork

`npm run links` checks unresolved titles against the public Linktree list and saves unique matches from approved hosts in `client/editorial-links.json`. It downloads the two requested PDFs and the PDF export of the Mahashivratri Google Doc to `client/docs/` when their source URLs are available. The importer uses Edge on Windows or Chrome on macOS or Linux. Set NAPS_LINKTREE_HTML to a saved Linktree page to read the listings offline. Development startup also runs this check unless NAPS_SKIP_IMPORT=1. Existing article URLs are left alone. Run the tests and rebuild after refreshing.

The Teams page renders local profiles from the [original directory](https://naps2024.vercel.app/teams). When the directory is empty, `npm run dev` starts a public photo import in a temporary headless browser. This requires Edge on Windows or Chrome on macOS or Linux. Set NAPS_SKIP_IMPORT=1 to skip it. Run `npm run teams` to refresh. Review images in `client/public/team/` and names, roles and groups in `client/teams.json` before publishing. Rebuild after importing.

The Epistle page uses BIT by BIT, October 2024, page 15 and the historical links from NAPS’s Linktree. The 2023 WhatsApp invitation is unverified.

The [NAPS Linktree](https://linktr.ee/naps.bitmesra) supplied the publication links and [profile image](https://ugc.production.linktr.ee/l4wX5BDQsa9OdW34kU8R_C72vwWr7xAj2kFf9?io=true&size=avatar-v3_0) saved as `client/public/naps-logo.jpg`. The homepage illustrations and seasonal cover designs are original AI-generated artwork for the site. The issue links open the original publications.

The About page credits the institute club profile, BIT by BIT and the Wikimedia Commons campus photograph. Internet access is required for the campus photo and Google Fonts (Bricolage Grotesque, DM Sans and Noto Sans Devanagari). System fonts provide offline fallbacks. The display asset `client/public/naps-logo.svg` frames the original embedded JPEG with transparent margins.

This is a manually maintained snapshot. Some older short links and Drive sharing permissions could not be verified. Missing season years were inferred from surrounding entries. Entry 26 had no article headline.
