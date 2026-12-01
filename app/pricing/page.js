import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import { loadSections, extractFaq } from '../../lib/content';
import { PAGES, pageMetadata } from '../../lib/site';
import { graph, organization, faqPage } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.pricing);

export default function PricingPage() {
  const html = loadSections(['pricing', 'faq']);
  const faq = extractFaq(html);
  const nodes = [organization()];
  if (faq.length) nodes.push(faqPage(faq));

  return (
    <>
      <JsonLd data={graph(nodes)} />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <CtaBand />
      </main>
    </>
  );
}
