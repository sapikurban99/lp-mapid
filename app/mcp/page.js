import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import Subnav from '../../components/Subnav';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { FORM_SCRIPTS, SKILLS_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.mcp);

const SUBNAV = [
  ['#mcp', 'MCP'],
  ['#skills', 'Skills'],
  ['#hubungkan', 'Connect'],
  ['#console', 'Console'],
  ['/playground', 'Playground'],
];

export default function McpPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main">
        <Subnav label="On this page" items={SUBNAV} />
        <div dangerouslySetInnerHTML={{ __html: loadSections(['mcp', 'skills', 'connect', 'console']) }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={[...SKILLS_SCRIPTS, ...FORM_SCRIPTS]} />
    </>
  );
}
