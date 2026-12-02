# APS Group showcase

This branch contains the complete private client presentation, including the original architectural images and the generated site. The preview is at https://aps-group-advisory.aquatichelix32.chatgpt.site.

## Run locally

Use Node 18+ and Python 3. No package installation, API key or database is required. Run `npm run dev` and open http://localhost:4173. Re-run `npm run build` after source edits and refresh the browser. To serve an existing build, run `npm run preview`.

## Project map

- `src/aps/pages.mjs` contains the page shell, home sections and metadata.
- `src/aps/editorial.mjs` and `collection.mjs` contain the advisory chapters, property briefs and gallery.
- `src/aps/motion.mjs` and `interactions.mjs` implement slideshow playback, motion preferences, navigation, filters, property dialogs and enquiry validation.
- `public/` contains the APS wordmark, styles and three original WebP architecture studies.
- `scripts/preview.mjs` generates eight HTML pages and content-hashed browser assets in `dist/`.
- `src/routes/` and `src/aps/Presentation.tsx` contain optional TanStack file-route adapters. The running site uses static HTML. The original TanStack Start starter and pinned lockfile were never supplied. Integrate the adapters with that starter once provided.
- `.openai/hosting.json` identifies the existing private APS preview. Treat changes to this configuration and deployment as separate from local development.

## Pages and content boundaries

The eight routes are home, firm, advisory, portfolio, contact and the three stories under `/properties/`: poolside-villa, city-workspace and courtyard-residence. Keep samples labelled, business contact details provisional, and the required partner credit intact. The enquiry preview validates in the browser. Do not introduce delivery, persistence, staff accounts or invented listings.

## Review checklist

Build from source. Check the eight pages at phone and desktop widths. Verify automatic and manual hero playback, pause, reduced motion, mobile navigation, filters, dialogs and enquiry validation. Confirm unique page titles and sharing descriptions. Include the source and its regenerated static output in the same change.
