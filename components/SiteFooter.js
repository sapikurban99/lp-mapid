import { SHOW_SETUP_SECTION } from '../lib/flags';

const EXPLORE = [
  ['/', 'Home'],
  ['/#demo', 'Agent'],
  ['/#mcp', 'MCP'],
  ['/#console', 'Console'],
  ['/how-it-works', 'How it works'],
  ['/how-it-works#tanya', 'What to ask'],
  ['/how-it-works#skills', 'Skills'],
  ['/how-it-works#automations', 'Automations'],
  ['/how-it-works#akurasi', 'Accuracy'],
  ['/how-it-works#output', 'Outputs'],
  ['/pricing', 'Pricing'],
  ['/pricing#faq', 'FAQ'],
  ['/data-and-apis', 'Data and APIs'],
];

const MAPID = [
  ['https://mapid.co.id', 'About'],
  ['https://geo.mapid.io', 'GEO MAPID'],
  ['https://mapid.co.id/academy', 'MAPID Academy'],
  ['https://mapid.co.id/career', 'Careers at MAPID'],
];

const list = (items) => (
  <ul className="fcol">
    {items.map(([href, label]) => (
      <li key={href}>
        <a href={href}>{label}</a>
      </li>
    ))}
  </ul>
);

export default function SiteFooter() {
  const start = [['/early-access', 'Early access']];
  if (SHOW_SETUP_SECTION) start.push(['/how-it-works#hubungkan', 'How to connect']);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div className="foot-brand">
            <a href="/" className="brand" aria-label="MAPID MCP home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mapid-logo.png" alt="MAPID" width="112" height="24" />
              <span>MCP</span>
            </a>
            <p>One spatial engine: an Agent, an MCP Server and a Console, built on the MAPID ecosystem.</p>
          </div>
          <div>
            <p className="foot-h">Explore</p>
            {list(EXPLORE)}
          </div>
          <div>
            <p className="foot-h">Get started</p>
            {list(start)}
          </div>
          <div>
            <p className="foot-h">MAPID</p>
            {list(MAPID)}
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 PT Multi Areal Planing Indonesia (MAPID)</span>
          <a href="https://mapid.co.id">mapid.co.id</a>
        </div>
      </div>
    </footer>
  );
}
