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
export const SITE_NAME = 'MAPID Platform';
export const ORG_NAME = 'MAPID';
export const ORG_LEGAL_NAME = 'PT Multi Areal Planing Indonesia';
export const ORG_URL = 'https://mapid.co.id';

export const PAGES = {
  home: {
    path: '/',
    title: 'MAPID Platform: spatial AI you can just ask',
    description:
      'Ask in plain words. MAPID Platform runs the GIS, checks the accuracy and delivers the map, dashboard, command center or story map you need.',
  },
  howItWorks: {
    path: '/how-it-works',
    title: 'MAPID Platform: how it works',
    description:
      'One prompt, five steps behind the scenes. See what MAPID runs for each question, the skills and automations, and how every result is checked for accuracy.',
  },
  dataAndApis: {
    path: '/data-and-apis',
    title: 'MAPID Platform: data and APIs',
    description:
      'The open data, self-hosted software and paid APIs behind MAPID Platform, with licenses and documentation links.',
  },
  pricing: {
    path: '/pricing',
    title: 'MAPID Platform: pricing and FAQ',
    description:
      'Standard skills are free. Premium skills use credits. See how pricing works and read answers to common questions about MAPID Platform.',
  },
  earlyAccess: {
    path: '/early-access',
    title: 'Get early access to MAPID Platform',
    description: 'Access opens in stages. Sign up with your work email and we will email you when it is your turn.',
  },
};

// Main navigation (header and mobile drawer). The early access button is separate.
export const NAV = [
  { href: '/', label: 'Home' },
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
