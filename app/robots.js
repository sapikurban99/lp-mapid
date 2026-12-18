import { SITE_URL, UNLISTED } from '../lib/site';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', ...UNLISTED] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
