import { SITE_URL, PAGES } from '../lib/site';

const FREQ = { home: 'weekly', agent: 'monthly', mcp: 'monthly', playground: 'monthly', howItWorks: 'monthly', dataAndApis: 'monthly', pricing: 'monthly', earlyAccess: 'monthly' };
const PRIORITY = { home: 1, agent: 0.9, mcp: 0.9, playground: 0.8, howItWorks: 0.8, dataAndApis: 0.6, pricing: 0.8, earlyAccess: 0.7 };

export default function sitemap() {
  const lastModified = new Date();
  return Object.entries(PAGES).map(([key, page]) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified,
    changeFrequency: FREQ[key],
    priority: PRIORITY[key],
  }));
}
