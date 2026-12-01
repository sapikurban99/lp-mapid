# MAPID Platform: Next.js landing site

Marketing site for MAPID Platform, built with the Next.js App Router. The copy and styles come from the original HTML mockups in the repo root.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, live demo (MapLibre GL + MAPID basemap), three benefits, early access CTA |
| `/how-it-works` | Five steps, what to ask, inputs and outputs, accuracy, outputs, skills, automations (plus Connect when enabled) |
| `/data-and-apis` | Open data, self-hosted software and paid APIs |
| `/pricing` | Pricing and FAQ (FAQPage JSON-LD) |
| `/early-access` | Early access form, posts to `/api/early-access` |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Structure

- `components/SiteHeader.js`, `components/SiteFooter.js`: shared header (with mobile menu) and footer on every page.
- `components/Benefits.js`, `components/CtaBand.js`, `components/Subnav.js`: page pieces.
- `content/sections/*.html`: section markup, composed per page with `loadSections()` from `lib/content.js`.
- `lib/site.js`: site URL, page titles and descriptions, navigation. `lib/scripts.js`: which scripts each page loads.
- `lib/flags.js`: `SHOW_SETUP_SECTION` turns the Connect section on `/how-it-works` back on.
- `public/scripts/*.js`: original page scripts. Only `/` loads the demo (Helsinki data, MapLibre GL, Turf).
- `app/globals.css`: all styles.

See `.env.example` for environment variables. The demo needs internet access for Google Fonts, MapLibre GL, Turf and the MAPID basemap.
