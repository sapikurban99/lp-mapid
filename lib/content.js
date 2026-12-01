import fs from 'node:fs';
import path from 'node:path';
import { SHOW_SETUP_SECTION } from './flags';

// Links to the hidden Connect section are removed while it is off.
const SETUP_LINKS = /<li><a[^>]*href="[^"]*#hubungkan"[^>]*>[^<]*<\/a><\/li>/g;

// Reads one or more HTML sections from content/sections/ and joins them in order.
export function loadSections(names) {
  const html = names
    .map((name) => fs.readFileSync(path.join(process.cwd(), 'content', 'sections', `${name}.html`), 'utf8'))
    .join('\n');
  return SHOW_SETUP_SECTION ? html : html.replace(SETUP_LINKS, '');
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

const toText = (s) => decodeEntities(s.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();

// Extracts the FAQ question/answer pairs from the #faq section, so JSON-LD
// always matches the visible text.
export function extractFaq(html) {
  const start = html.indexOf('<section id="faq"');
  if (start < 0) return [];
  const end = html.indexOf('</section>', start);
  const faq = html.slice(start, end);
  const re = /<details class="faqi"[^>]*><summary><span[^>]*>([\s\S]*?)<\/span>[\s\S]*?<\/summary><p[^>]*>([\s\S]*?)<\/p>/g;
  const items = [];
  let m;
  while ((m = re.exec(faq))) items.push({ q: toText(m[1]), a: toText(m[2]) });
  return items;
}
