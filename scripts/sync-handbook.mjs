#!/usr/bin/env node
// Keeps the internal crew handbook (src/content/handbook/*.md, route /handbook)
// in sync with its source of truth: the It's a Plan Docs (project IMP) the
// co-founders edit from their phones.
//
// Source docs live on plan.meowracle.space and are edited with a rich-text
// editor, so their stored markdown carries round-trip noise: a duplicated H1,
// a trailing "-" left behind by the "->" arrow autocorrect, and stray bold
// markers around inline code. cleanMarkdown() repairs that on the way in.
//
// Comparison is deliberately formatting-insensitive (fragmentFingerprint): a
// doc whose only change is editor noise must not rewrite a page that was
// hand-tuned for the site. Only a real content change rewrites the body.
//
// Run: npm run sync:handbook

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const MCP_URL = 'https://plan-api.meowracle.space/mcp';
const PROJECT_KEY = 'IMP';

// The 4 canonical co-founder / crew Docs behind /handbook. `slug` is the
// markdown filename; `id` is the It's a Plan documentId.
const DOCS = [
  { id: 36, slug: 'expense-bot' },
  { id: 30, slug: 'bar-team' },
  { id: 33, slug: 'co-founder-finance' },
  { id: 26, slug: 'menu-bot' },
];

const HANDBOOK_DIR = new URL('../src/content/handbook/', import.meta.url);

function readApiKey() {
  const plain = join(homedir(), '.secrets', 'itsaplan-api-key');
  if (existsSync(plain)) {
    const key = readFileSync(plain, 'utf8').trim();
    if (key) return key;
  }

  // Fallback: the per-agent key map, under this agent's own identity.
  const mapPath = join(homedir(), '.secrets', 'itsaplan-agent-keys.json');
  if (existsSync(mapPath)) {
    const map = JSON.parse(readFileSync(mapPath, 'utf8'));
    if (map['impurrfect-site']) return map['impurrfect-site'].trim();
  }

  throw new Error(
    `No It's a Plan API key. Expected ${plain} or "impurrfect-site" in ${mapPath}.`
  );
}

// Minimal MCP client: one tools/call over streamable HTTP (JSON or SSE reply).
async function callTool(apiKey, name, args) {
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name, arguments: args },
    }),
  });

  if (!res.ok) throw new Error(`MCP HTTP ${res.status} ${res.statusText}`);

  const body = await res.text();
  const sse = body
    .split('\n')
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trim())
    .join('');
  const json = JSON.parse(sse || body);

  if (json.error) throw new Error(json.error.message ?? JSON.stringify(json.error));
  if (json.result?.isError) {
    throw new Error(json.result.content?.[0]?.text ?? `${name} failed`);
  }

  return json.result.content[0].text;
}

async function fetchDocument(apiKey, documentId) {
  const raw = await callTool(apiKey, 'get_document', {
    projectKey: PROJECT_KEY,
    documentId,
  });
  const doc = JSON.parse(raw);
  if (typeof doc.content !== 'string') {
    throw new Error(`document ${documentId} has no content`);
  }
  return doc;
}

// Repairs the markdown the plan editor hands back. Keep the rules conservative:
// each one targets an artifact this corpus actually produced.
function cleanMarkdown(raw) {
  // Vietnamese diacritics arrive decomposed (NFD); compose so the site's font
  // stack and any future text search see one code point per glyph.
  let md = raw.normalize('NFC').replace(/\r\n/g, '\n');

  // The layout renders the frontmatter `title`, so the doc's H1 is duplicate.
  md = md.replace(/^\s*#\s+.*(?:\n+|$)/, '');

  // HTML entities the editor escapes in body text.
  md = md.replace(/&(gt|lt|amp|quot|#39|nbsp);/g, (_, entity) => {
    return { gt: '>', lt: '<', amp: '&', quot: '"', '#39': "'", nbsp: ' ' }[entity];
  });

  // "->" survives its own autocorrect as "-→".
  md = md.replace(/(?<!-)->/g, '→').replace(/-→/g, '→');

  // Broken bold: "****Mục tiêu:**" -> "**Mục tiêu:**" (may nest after a repair).
  let previous;
  do {
    previous = md;
    md = md.replace(/\*\*\*\*(.+?)\*\*/g, '**$1**');
  } while (md !== previous);

  // Stray bold markers the editor wrapped around inline code.
  md = md.replace(/\*\*\(\*\*/g, '**(');
  md = md.replace(/\(\*\*(`[^`]+`)/g, '($1');
  md = md.replace(/(`[^`]+`)\*\*(?=\))/g, '$1');
  md = md.replace(/([^*])\*(`[^`]+`)\*([^*])/g, '$1$2$3');
  md = md.replace(/\*\*(—|–)/g, '$1');

  md = md.replace(/[ \t]+$/gm, (spaces) => (spaces.length > 1 ? spaces : ''));
  md = md.replace(/\n{3,}/g, '\n\n');

  return md.trim() + '\n';
}

// Formatting-blind view of a markdown body: blockquote markers, emphasis and
// code markers, hard-break backslashes, trailing spaces and blank lines all
// collapse. Two bodies that read the same compare equal.
function fragmentFingerprint(md) {
  return md
    .replace(/^>\s?/gm, '')
    .replace(/(?<!-)->/g, '→')
    .replace(/-→/g, '→')
    .replace(/\\$/gm, '')
    .replace(/[*`]/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

function splitFrontmatter(file) {
  const match = file.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error('missing frontmatter block');
  return { frontmatter: match[1], body: file.slice(match[0].length) };
}

function currentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function bumpUpdatedAt(frontmatter) {
  const month = currentMonth();
  if (/^updatedAt:\s*.*$/m.test(frontmatter)) {
    return frontmatter.replace(/^updatedAt:\s*.*$/m, `updatedAt: '${month}'`);
  }
  return `${frontmatter}\nupdatedAt: '${month}'`;
}

async function main() {
  const apiKey = readApiKey();
  console.log(`📚 Syncing handbook from It's a Plan (${PROJECT_KEY}) → src/content/handbook/\n`);

  let updated = 0;

  for (const { id, slug } of DOCS) {
    const file = new URL(`${slug}.md`, HANDBOOK_DIR);
    const doc = await fetchDocument(apiKey, id);
    const incoming = cleanMarkdown(doc.content);

    if (!existsSync(file)) {
      throw new Error(`${slug}.md is missing; create the page before syncing.`);
    }

    const existing = readFileSync(file, 'utf8');
    const { frontmatter, body } = splitFrontmatter(existing);

    if (fragmentFingerprint(body) === fragmentFingerprint(incoming)) {
      console.log(`  ✓ ${slug}.md`.padEnd(32) + 'up to date');
      continue;
    }

    const next = `---\n${bumpUpdatedAt(frontmatter)}\n---\n${incoming}`;
    writeFileSync(file, next);
    updated += 1;
    console.log(`  ✎ ${slug}.md`.padEnd(32) + `updated (doc ${id}, v${doc.version})`);
  }

  console.log(
    updated === 0
      ? `\n✨ All ${DOCS.length} handbook pages are up to date.`
      : `\n✨ ${updated} of ${DOCS.length} handbook pages updated. Review the diff, then commit.`
  );
}

try {
  await main();
} catch (error) {
  console.error(`\n❌ Handbook sync failed: ${error.message}`);
  process.exit(1);
}
