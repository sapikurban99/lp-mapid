import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import Subnav from '../../components/Subnav';
import { loadSections } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.howItWorks);

const SUBNAV = [
  ['#cara-kerja', 'Five steps'],
  ['#sumber', 'Inputs'],
  ['#akurasi', 'Accuracy'],
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: loadSections(['steps']) }} />
        <Subnav label="On this page" items={SUBNAV} />
        <div dangerouslySetInnerHTML={{ __html: loadSections(['sources', 'accuracy']) }} />
        <CtaBand />
      </main>
    </>
  );
}
