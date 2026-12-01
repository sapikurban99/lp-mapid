import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { DATA_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.dataAndApis);

export default function DataAndApisPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main" className="ds-page">
        <div dangerouslySetInnerHTML={{ __html: loadSections(['data-and-apis']) }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={DATA_SCRIPTS} />
    </>
  );
}
