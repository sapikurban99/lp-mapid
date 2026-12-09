import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { DEMO_SCRIPTS, FORM_SCRIPTS, MAPLIBRE_CSS, PLAYGROUND_SCRIPTS, SKILLS_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.playground);

function playgroundHtml() {
  const chrome = loadSections(['playground']);
  const agent = loadSections(['home-demo', 'outputs', 'automations']);
  const mcp = loadSections(['mcp', 'skills', 'connect', 'console']);
  return chrome.replace(
    '</section>',
    `<div data-product-panel="agent" hidden>\n${agent}\n</div>\n<div data-product-panel="mcp" hidden>\n${mcp}\n</div>\n</section>`
  );
}

export default function PlaygroundPage() {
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
        <div dangerouslySetInnerHTML={{ __html: playgroundHtml() }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={[...PLAYGROUND_SCRIPTS, ...DEMO_SCRIPTS, ...SKILLS_SCRIPTS, ...FORM_SCRIPTS]} />
    </>
  );
}
