import ScriptRunner from '../components/ScriptRunner';
import JsonLd from '../components/JsonLd';
import CtaBand from '../components/CtaBand';
import Subnav from '../components/Subnav';
import { loadSections } from '../lib/content';
import { PAGES, pageMetadata } from '../lib/site';
import { DEMO_SCRIPTS, FORM_SCRIPTS, MAPLIBRE_CSS, SKILLS_SCRIPTS } from '../lib/scripts';
import { graph, organization, softwareApplication } from '../lib/jsonld';

export const metadata = pageMetadata(PAGES.home);

const SUBNAV = [
  ['#parts', 'Three parts'],
  ['#outputs', 'Outputs'],
  ['#automations', 'Automations'],
  ['#mcp', 'MCP'],
  ['#skills', 'Skills'],
  ['#sumber', 'Inputs'],
  ['#akurasi', 'Accuracy'],
  ['#hubungkan', 'Connect'],
  ['#console', 'Console'],
];

export default function HomePage() {
  const top = loadSections(['home-hero', 'home-demo']);
  const rest = loadSections([
    'parts',
    'outputs',
    'automations',
    'mcp',
    'skills',
    'sources',
    'accuracy',
    'connect',
    'console',
  ]);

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
        <Subnav label="On this page" items={SUBNAV} />
        <div dangerouslySetInnerHTML={{ __html: rest }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={[...DEMO_SCRIPTS, ...SKILLS_SCRIPTS, ...FORM_SCRIPTS]} />
    </>
  );
}
