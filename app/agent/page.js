import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import Subnav from '../../components/Subnav';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { DEMO_SCRIPTS, MAPLIBRE_CSS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.agent);

const SUBNAV = [
  ['#demo', 'Demo'],
  ['#outputs', 'Outputs'],
  ['#automations', 'Automations'],
];

export default function AgentPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <link
        rel="stylesheet"
        href={MAPLIBRE_CSS.href}
        integrity={MAPLIBRE_CSS.integrity}
        crossOrigin="anonymous"
        precedence="default"
      />
      <main id="main">
        <Subnav label="On this page" items={SUBNAV} />
        <div dangerouslySetInnerHTML={{ __html: loadSections(['home-demo', 'outputs', 'automations']) }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={DEMO_SCRIPTS} />
    </>
  );
}
