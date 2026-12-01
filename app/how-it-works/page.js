import ScriptRunner from '../../components/ScriptRunner';
import JsonLd from '../../components/JsonLd';
import CtaBand from '../../components/CtaBand';
import Subnav from '../../components/Subnav';
import { loadSections } from '../../lib/content';
import { SHOW_SETUP_SECTION } from '../../lib/flags';
import { PAGES, pageMetadata } from '../../lib/site';
import { SKILLS_SCRIPTS, FORM_SCRIPTS } from '../../lib/scripts';
import { graph, organization } from '../../lib/jsonld';

export const metadata = pageMetadata(PAGES.howItWorks);

const SUBNAV = [
  ['#tanya', 'What to ask'],
  ['#sumber', 'Inputs and outputs'],
  ['#akurasi', 'Accuracy'],
  ['#output', 'Outputs'],
  ['#skills', 'Skills'],
  ['#automations', 'Automations'],
];

export default function HowItWorksPage() {
  const sections = ['ask', 'sources', 'accuracy', 'outputs', 'skills', 'automations'];
  if (SHOW_SETUP_SECTION) sections.push('connect');
  const subnav = SHOW_SETUP_SECTION ? [...SUBNAV, ['#hubungkan', 'Connect']] : SUBNAV;
  const scripts = SHOW_SETUP_SECTION ? [...SKILLS_SCRIPTS, ...FORM_SCRIPTS] : SKILLS_SCRIPTS;

  return (
    <>
      <JsonLd data={graph([organization()])} />
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: loadSections(['steps']) }} />
        <Subnav label="On this page" items={subnav} />
        <div dangerouslySetInnerHTML={{ __html: loadSections(sections) }} />
        <CtaBand />
      </main>
      <ScriptRunner scripts={scripts} />
    </>
  );
}
