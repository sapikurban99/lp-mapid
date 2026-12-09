// Site-wide settings used by metadata, robots, sitemap and JSON-LD.
// Set NEXT_PUBLIC_SITE_URL to the production domain (no trailing slash).
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');
  // On Vercel this is the production domain of the project.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel.replace(/\/+$/, '')}`;
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = 'MAPID MCP';
export const ORG_NAME = 'MAPID';
export const ORG_LEGAL_NAME = 'PT Multi Areal Planing Indonesia';
export const ORG_URL = 'https://mapid.co.id';

export const PAGES = {
  home: {
    path: '/',
    title: 'MAPID MCP: one spatial engine, two ways in',
    description:
      'An Agent for non-developers, an MCP Server for developers and a Console for keys, usage and billing, built on the MAPID ecosystem.',
  },
  agent: {
    path: '/agent',
    title: 'MAPID MCP: Agent',
    description:
      'For people who do not code. Ask the Agent, get a WebGIS dashboard, a PDF, an infographic or a weekly automation.',
  },
  mcp: {
    path: '/mcp',
    title: 'MAPID MCP: MCP Server',
    description:
      'For developers. Call 21 spatial skills from your own AI, connect the tools you already use, and manage keys in the Console.',
  },
  playground: {
    path: '/playground',
    title: 'MAPID MCP: Playground',
    description:
      'Try a spatial tool on sample data. See the credit cost before you run, then view a map, JSON, or code. Nothing is sent to a server.',
  },
  howItWorks: {
    path: '/how-it-works',
    title: 'MAPID MCP: how it works',
    description:
      'One prompt, five steps behind the scenes. See what goes in, and how every result is checked for accuracy.',
  },
  dataAndApis: {
    path: '/data-and-apis',
    title: 'MAPID MCP: data and APIs',
    description:
      'The open data, self-hosted software and paid APIs behind MAPID MCP, with licenses and documentation links.',
  },
  pricing: {
    path: '/pricing',
    title: 'MAPID MCP: pricing and FAQ',
    description:
      'Standard skills are free. Premium skills use credits. See how pricing works and read answers to common questions about MAPID MCP.',
  },
  earlyAccess: {
    path: '/early-access',
    title: 'Get early access to MAPID MCP',
    description: 'Access opens in stages. Sign up with your work email and we will email you when it is your turn.',
  },
};

// Main navigation (header and mobile drawer). The early access button is separate.
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/agent', label: 'Agent' },
  { href: '/mcp', label: 'MCP' },
  { href: '/playground', label: 'Playground' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/data-and-apis', label: 'Data & APIs' },
  { href: '/pricing', label: 'Pricing' },
];

// Builds per-page metadata: title, description, canonical, Open Graph and Twitter.
export function pageMetadata(page) {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: page.path,
      title: page.title,
      description: page.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
    },
  };
}
