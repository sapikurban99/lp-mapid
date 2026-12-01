import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { FORM_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.earlyAccess);

export default function EarlyAccessPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main" className="ea-page" dangerouslySetInnerHTML={{ __html: loadSections(['early-access']) }} />
      <ScriptRunner scripts={FORM_SCRIPTS} />
    </>
  );
}
