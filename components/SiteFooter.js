'use client';

import { usePathname } from 'next/navigation';
import { hidesChrome } from '../lib/site';

const PRODUCT = [
  ['/playground#agent', 'Agent'],
  ['/playground#mcp', 'MCP'],
  ['/playground', 'Playground'],
  ['/how-it-works', 'How it works'],
  ['/pricing', 'Pricing'],
  ['/pricing#faq', 'FAQ'],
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
  const pathname = usePathname() || '/';
  if (hidesChrome(pathname)) return null;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div className="foot-brand">
            <div className="brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mapid-logo.png" alt="MAPID" width="112" height="24" />
              <span>Platform</span>
            </div>
            <p>One spatial engine: an Agent, an MCP Server and a Console, built on the MAPID ecosystem.</p>
          </div>
          <div>
            <p className="foot-h">Product</p>
            {list(PRODUCT)}
          </div>
          <div>
            <p className="foot-h">MAPID</p>
            {list(MAPID)}
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 PT Multi Areal Planing Indonesia (MAPID)</span>
        </div>
      </div>
    </footer>
  );
}
