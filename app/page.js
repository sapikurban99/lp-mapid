import JsonLd from '../components/JsonLd';
import CtaBand from '../components/CtaBand';
import { loadSections } from '../lib/content';
import { PAGES, pageMetadata } from '../lib/site';
import { graph, organization, softwareApplication } from '../lib/jsonld';

export const metadata = pageMetadata(PAGES.home);

export default function HomePage() {
  const html = loadSections(['home-hero', 'parts']);

  return (
    <>
      <JsonLd data={graph([organization(), softwareApplication()])} />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <CtaBand />
      </main>
    </>
  );
}
