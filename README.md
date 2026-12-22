# Kenny Sunday portfolio

React + Vite + TypeScript. `npm install`, then `npm run dev` (or `npm run build`).

## Add a project
Edit `src/data.ts` -> `projects`. Set `href` for the "Visit live site" button, `image` for a screenshot
(put it in `public/previews`), and `galleryId` to link its card to the gallery.

## Add a gallery preview
1. Save the screenshot (webp/png) in `public/previews/`.
2. Add an item to `gallery` in `src/data.ts` (`category`: "dashboard" or "website").

## Fonts
Logo uses Bricolage Grotesque (self-hosted via @fontsource, no setup).
Neue Montreal and PP Eiko are licensed: put the .woff2 files in `public/fonts/` (names in `public/fonts/README.txt`).

## Hosting
It is a single-page app with a `/gallery` route. `public/_redirects` (Netlify) and `vercel.json` (Vercel) already
send every path to index.html.
# new-portfolio
