import fs from 'node:fs';
import path from 'node:path';
import ScriptRunner from '../../components/ScriptRunner';

export const metadata = {
  title: 'MAPID Platform: data and APIs',
  description:
    'The open data, self-hosted software and paid APIs behind MAPID Platform, with licenses and documentation links.',
};

export default function DataAndApisPage() {
  const root = process.cwd();
  const html = fs.readFileSync(path.join(root, 'content', 'data-and-apis.html'), 'utf8');
  const scripts = JSON.parse(
    fs.readFileSync(path.join(root, 'content', 'data-and-apis-scripts.json'), 'utf8')
  );

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <ScriptRunner scripts={scripts} />
    </>
  );
}
