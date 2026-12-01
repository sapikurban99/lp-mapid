import { SITE_URL, SITE_NAME, ORG_NAME, ORG_LEGAL_NAME, ORG_URL, PAGES } from './site';

const ORG_ID = `${ORG_URL}/#organization`;

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: ORG_NAME,
    legalName: ORG_LEGAL_NAME,
    url: ORG_URL,
    logo: `${SITE_URL}/mapid-logo.png`,
  };
}

export function softwareApplication() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: SITE_NAME,
    url: SITE_URL,
    description: PAGES.home.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    publisher: { '@id': ORG_ID },
  };
}

export function faqPage(items) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function graph(nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

// Safe to place inside a <script> tag.
export function serialize(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
