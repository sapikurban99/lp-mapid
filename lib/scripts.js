// Page scripts, loaded in order by components/ScriptRunner.js.
// Only the home page loads the demo map (MapLibre, Turf and the Helsinki extract).
export const DEMO_SCRIPTS = [
  '/scripts/landing-0.js',
  {
    src: 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.js',
    integrity: 'sha384-nXMl9YiLoSG5KBPTFgvxVuIqQQcqIvo0bFrvoEaGJC6r7IibIzF1S36Zbf/sKBtL',
  },
  {
    src: 'https://cdn.jsdelivr.net/npm/@turf/turf@7.1.0/turf.min.js',
    integrity: 'sha384-V2sTNoSKrI8N2u8kNbpZ2kJh54vI+OABRWz1t5/4m+fJuVeIoIkmILoRhQ/XRqrS',
  },
  '/scripts/landing-4.js',
];

export const MAPLIBRE_CSS = {
  href: 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.css',
  integrity: 'sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK',
};

// Skills tabs and the "Try it in the demo" buttons.
export const SKILLS_SCRIPTS = ['/scripts/landing-5.js'];
// Connect section tabs and the early access form both live in landing-3.js.
export const FORM_SCRIPTS = ['/scripts/landing-3.js'];
export const DATA_SCRIPTS = ['/scripts/data-and-apis-0.js'];
export const PLAYGROUND_SCRIPTS = ['/scripts/playground-0.js'];
