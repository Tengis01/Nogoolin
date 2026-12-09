#!/usr/bin/env node
// Docs freshness check (ICSI438 Sem13, review-guidelines §2, §6).
// - Reads YAML front matter (owner, cadence, last_reviewed, next_review) of every
//   Active Markdown page, plus x-doc-* fields of docs/api/openapi.yaml.
// - Fails (exit 1) when a non-frozen page has an expired or invalid next_review.
// - Prints Cadence Coverage = pages with complete, unexpired metadata / Active pages.
// - --strict also fails on Active pages with missing metadata.
// - Lists translations (front matter translation_of + source_commit) whose source
//   changed after source_commit; --strict-translations makes that a failure (Sem14).
// Usage: node scripts/docs-freshness.mjs [--strict] [--strict-translations] [--today=YYYY-MM-DD]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const strictTranslations = args.includes('--strict-translations');
const todayArg = args.find((a) => a.startsWith('--today='));
const today = todayArg ? todayArg.slice(8) : new Date().toISOString().slice(0, 10);

// Archive pages (owner decision 2026-11-25): frozen, not counted as Active.
const ARCHIVE = [
  /^docs\/phase-0\//,
  /^docs\/research\//,
  /^docs\/premium_religious_product_platform_master_plan\.md$/,
  /^docs\/requirements\/(srs-v1\.0|requirements|traceability-matrix|traceability-matrix-v1\.0|scope-charter|id-mapping)\.md$/,
  /^docs\/architecture\/architecture-traceability\.md$/,
  /^docs\/quality\/code-audit-.*\.md$/,
];
const KEYS = ['owner', 'cadence', 'last_reviewed', 'next_review'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name === 'node_modules') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

function frontMatter(text) {
  if (!text.startsWith('---\n')) return {};
  const end = text.indexOf('\n---', 4);
  if (end < 0) return {};
  const meta = {};
  for (const line of text.slice(4, end).split('\n')) {
    const m = line.match(/^([\w-]+):\s*"?([^"#]*?)"?\s*(#.*)?$/);
    if (m) meta[m[1]] = m[2].trim();
  }
  return meta;
}

const files = [
  'README.md',
  ...walk('docs'),
  ...['apps', 'packages'].flatMap((d) =>
    readdirSync(d).map((s) => join(d, s, 'README.md')).filter((p) => {
      try { return statSync(p).isFile(); } catch { return false; }
    })),
];

const pages = files.map((f) => ({ file: f, meta: frontMatter(readFileSync(f, 'utf8')) }));
const yaml = readFileSync('docs/api/openapi.yaml', 'utf8');
const x = (k) => (yaml.match(new RegExp(`^\\s+x-doc-${k}:\\s*"?([^"\\n]+)"?`, 'm')) || [])[1];
pages.push({ file: 'docs/api/openapi.yaml', meta: { owner: x('owner'), cadence: x('cadence'), last_reviewed: x('last-reviewed'), next_review: x('next-review') } });

const active = pages.filter((p) => !ARCHIVE.some((r) => r.test(p.file)) && p.meta.cadence !== 'frozen');
const expired = [];
const missing = [];
let fresh = 0;
for (const { file, meta } of active) {
  const absent = KEYS.filter((k) => !meta[k]);
  if (absent.length) { missing.push(`${file} (missing: ${absent.join(', ')})`); continue; }
  if (!DATE.test(meta.next_review) || !DATE.test(meta.last_reviewed)) { expired.push(`${file} (invalid date)`); continue; }
  if (meta.next_review < today) { expired.push(`${file} (next_review ${meta.next_review} < ${today}, owner ${meta.owner})`); continue; }
  fresh += 1;
}

// Translation sync (ICSI438 Sem14, translation-guide.md §6): a translation is behind
// when its source file changed after the recorded source_commit. Needs full Git history.
const behind = [];
const translations = pages.filter((p) => p.meta.translation_of);
for (const { file, meta } of translations) {
  const src = meta.translation_of;
  try { statSync(src); } catch { behind.push(`${file} (source missing: ${src})`); continue; }
  if (!/^[0-9a-f]{40}$/.test(meta.source_commit || '')) { behind.push(`${file} (source_commit is not a full hash)`); continue; }
  let log;
  try {
    log = execFileSync('git', ['log', '--format=%h %ad', '--date=short', `${meta.source_commit}..HEAD`, '--', src], { encoding: 'utf8' }).trim();
  } catch { behind.push(`${file} (source_commit ${meta.source_commit.slice(0, 7)} not in history)`); continue; }
  if (log) behind.push(`${file} (${src} changed since ${meta.source_commit.slice(0, 7)}: ${log.split('\n').length} commit(s), latest ${log.split('\n')[0]})`);
}

const pct = active.length ? Math.round((fresh / active.length) * 100) : 0;
console.log(`Docs freshness ${today}: Active ${active.length}, fresh ${fresh}, Cadence Coverage ${pct}%`);
console.log(`Translations: ${translations.length}, in sync ${translations.length - behind.length}`);
if (missing.length) console.log(`Missing metadata (${missing.length}):\n  ${missing.join('\n  ')}`);
if (expired.length) console.log(`EXPIRED next_review (${expired.length}):\n  ${expired.join('\n  ')}`);
if (behind.length) console.log(`Translations behind source (${behind.length}):\n  ${behind.join('\n  ')}`);
process.exit(expired.length || (strict && missing.length) || (strictTranslations && behind.length) ? 1 : 0);
