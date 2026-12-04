# Portfolio — V3 hybrid

Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

V1 header and 1160px homepage width; V1 featured project cards; V2 compact image-and-text cards for other projects; V2 typography, section spacing and 700px detail pages. The hero incorporates the supplied introduction, with a grammatical correction to the heading. Implementation notes use a numbered, divided definition list. Contact is direct email only.

Tailwind CSS v4 utilities handle component styling; `app/globals.css` contains the import, theme tokens and global defaults only. Content lives in `data/profile.js`, `data/projects.js`, and `data/legacyProjects.js`. Placeholder screenshots and videos in `public/demo` should be replaced with approved, anonymized real media before publication. No environment variable is required for the visible portfolio.

Run `npm run lint` and `npm run build` before deployment. Dependencies and lockfile are retained from V1; the unused contact form was removed.
