import ScriptRunner from '../components/ScriptRunner';
import JsonLd from '../components/JsonLd';
import Benefits from '../components/Benefits';
import CtaBand from '../components/CtaBand';
import { loadSections } from '../lib/content';
import { PAGES, pageMetadata } from '../lib/site';
import { DEMO_SCRIPTS, MAPLIBRE_CSS } from '../lib/scripts';
import { graph, organization, softwareApplication } from '../lib/jsonld';

export const metadata = pageMetadata(PAGES.home);

export default function HomePage() {
  const top = loadSections(['home-hero', 'home-demo']);

  return (
    <>
      <JsonLd data={graph([organization(), softwareApplication()])} />
      <link
        rel="stylesheet"
        href={MAPLIBRE_CSS.href}
        integrity={MAPLIBRE_CSS.integrity}
        crossOrigin="anonymous"
        precedence="default"
      />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: top }} />
        <Benefits />
        <CtaBand />
      </main>
      <ScriptRunner scripts={DEMO_SCRIPTS} />
    </>
  );
}
