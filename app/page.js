import fs from 'node:fs';
import path from 'node:path';
import ScriptRunner from '../components/ScriptRunner';

function loadPage(name) {
  const root = process.cwd();
  const html = fs.readFileSync(path.join(root, 'content', `${name}.html`), 'utf8');
  const scripts = JSON.parse(
    fs.readFileSync(path.join(root, 'content', `${name}-scripts.json`), 'utf8')
  );
  return { html, scripts };
}

export default function HomePage() {
  const { html, scripts } = loadPage('landing');

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <ScriptRunner scripts={scripts} />
    </>
  );
}
