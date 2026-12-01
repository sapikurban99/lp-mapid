# MAPID Platform — Next.js

Recreation of the two source HTML pages as a Next.js App Router app. Markup, CSS and scripts are taken verbatim from the originals so the UI/UX (including the Leaflet demo map) stays identical.

## Pages

| Route | Source HTML |
| --- | --- |
| `/` | `MAPID-Platform-Landing-Live-Demo (4).html` |
| `/data-and-apis` | `MAPID-Platform-Data-and-APIs.html` |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Structure

- `app/globals.css` — all original styles (base, Leaflet, demo, skills, automations, data sources).
- `content/*.html` — original `<body>` markup, with internal links rewritten to Next.js routes.
- `public/scripts/*.js` — original inline scripts, served as static files and loaded in the original order by `components/ScriptRunner.js`.
- `app/page.js`, `app/data-and-apis/page.js` — server components that render the markup.

The demo map needs internet access for the Google Fonts, Leaflet and Turf CDN assets, exactly like the source files.
