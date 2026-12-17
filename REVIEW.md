# Salt Snap — ss(4) compact layout update

- Preserves supplied homepage hero, featured video, brand colors, light/dark themes and existing hover effects.
- Compact shared inner-page header, footer, category grid, creator cards, about sections, journey and collaboration banners.
- Services use a two-column desktop grid with expandable details; indicative prices removed pending confirmation.
- Priya and Vinol named; Vinol's straight-facing AI portrait installed. Existing five-person team photo retained (head tilt still pending).
- Udupi temple illustration is AI-generated from the supplied screenshot; not an exact documentary photograph.
- YouTube display titles derived from supplied screenshots, not independently verified; Event Highlights is descriptive pending exact title. Unknown view counts and dates remain unset.
- Existing video search, filters and nine-per-page pagination retained.
- All local image files decode successfully; the only missing literal image path is the optional disabled hero cutout in a comment. Blank-image reports need browser reproduction; assets are present.
- Root configuration restored from prior project package; Next.js server hosting is required for contact API. Set CONTACT_WEBHOOK_URL to enable delivery. No verified contact details supplied.
- All 71 TS/TSX files pass syntax parsing. Dependency install, production build, browser/mobile and dark mode visual tests not performed.

Run `npm install`, `npm run dev`, then `npm run build` before deployment. Confirm generated imagery and official video titles before publishing.
