import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { PLAYGROUND_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.playground);

export default function PlaygroundPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: loadSections(['playground']) }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={PLAYGROUND_SCRIPTS} />
    </>
  );
}
