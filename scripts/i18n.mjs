#!/usr/bin/env node
// EN/MN documentation checks (ICSI438 Sem14, docs/translation-guide.md).
//   node scripts/i18n.mjs check     termbase rules + missing pages (exit 1) + outdated pages
//                                   (listed; exit 1 only with --strict)
//   node scripts/i18n.mjs glossary  write docs/{en,mn}/glossary.md from docs/termbase.csv
//                                   (--check: fail if the committed pages differ)
//   node scripts/i18n.mjs status    write docs/{en,mn}/status.md (site build only, gitignored)
// A page is "outdated" when its source changed after the source_commit in its front matter
// (needs full Git history), and "missing" when docs/en and docs/mn do not have the same path.
// Project docs outside docs/en and docs/mn are translated next to their source:
// X.md (source) + X.en.md or X.mn.md (translation, same front matter keys). check also
// verifies those pairs; they are optional per page (rollout in phases).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const [cmd, ...flags] = process.argv.slice(2);
const LANGS = ['en', 'mn'];
const GENERATED = new Set(['glossary.md', 'status.md']);
const DECISIONS = new Set(['translate', 'transliterate', 'keep']);
const STATUSES = new Set(['draft', 'approved']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

function meta(file) {
  const text = readFileSync(file, 'utf8');
  if (!text.startsWith('---\n')) return {};
  const end = text.indexOf('\n---', 4);
  const m = {};
  for (const line of text.slice(4, end).split('\n')) {
    const r = line.match(/^([\w-]+):\s*"?([^"#]*?)"?\s*(#.*)?$/);
    if (r) m[r[1]] = r[2].trim();
  }
  return m;
}

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function termbase() {
  const text = readFileSync('docs/termbase.csv', 'utf8');
  const errors = [];
  if (text.charCodeAt(0) === 0xfeff) errors.push('termbase.csv has a BOM (save as UTF-8 without BOM)');
  const [head, ...rows] = parseCsv(text);
  if (head.join(',') !== 'en,mn,definition,decision,status') errors.push(`bad header: ${head.join(',')}`);
  const seen = new Set();
  rows.forEach((r, i) => {
    const line = i + 2;
    if (r.length !== 5 || r.some((c) => !c.trim())) errors.push(`line ${line}: needs 5 non-empty columns`);
    if (!DECISIONS.has(r[3])) errors.push(`line ${line}: decision "${r[3]}" not translate|transliterate|keep`);
    if (!STATUSES.has(r[4])) errors.push(`line ${line}: status "${r[4]}" not draft|approved`);
    if (seen.has(r[0])) errors.push(`line ${line}: duplicate term "${r[0]}"`);
    seen.add(r[0]);
  });
  if (rows.length < 20) errors.push(`only ${rows.length} terms (minimum 20)`);
  return { rows, errors };
}

function pages(lang) {
  return walk(join('docs', lang)).map((f) => relative(join('docs', lang), f)).filter((p) => !GENERATED.has(p)).sort();
}

function pageState(lang, page, direct) {
  const file = direct || join('docs', lang, page);
  if (!existsSync(file)) return { state: 'missing', tier: '—', source: '—' };
  const m = meta(file);
  if (!m.translation_of) return { state: 'current', tier: 'source', source: lang };
  if (!existsSync(m.translation_of) || !/^[0-9a-f]{40}$/.test(m.source_commit || '')) return { state: 'outdated', tier: m.translation_tier || '?', source: m.translation_of, note: 'bad translation_of/source_commit' };
  let log = '';
  try {
    log = execFileSync('git', ['log', '--format=%h %ad', '--date=short', `${m.source_commit}..HEAD`, '--', m.translation_of], { encoding: 'utf8' }).trim();
  } catch { return { state: 'outdated', tier: m.translation_tier || '?', source: m.translation_of, note: 'source_commit not in history' }; }
  return { state: log ? 'outdated' : 'current', tier: m.translation_tier || '?', source: m.translation_of, note: log ? `source changed: ${log.split('\n')[0]}` : '' };
}

function pairs() {
  // X.en.md / X.mn.md with translation_of, outside the user-guide trees
  return walk('docs')
    .filter((f) => !/^docs\/(en|mn)\//.test(f) && /\.(en|mn)\.md$/.test(f))
    .filter((f) => meta(f).translation_of)
    .sort();
}

function pairState(file) {
  const m = meta(file);
  const src = file.replace(/\.(en|mn)\.md$/, '.md');
  if (m.translation_of !== src) return { state: 'error', note: `translation_of should be ${src}` };
  const s = pageState(null, null, file);
  return s;
}

function allPages() {
  return [...new Set(LANGS.flatMap(pages))].sort();
}

function glossaryPage(lang, rows) {
  const en = lang === 'en';
  const head = en
    ? ['English', 'Mongolian', 'Definition', 'Decision', 'Status']
    : ['Англи', 'Монгол', 'Тодорхойлолт (EN)', 'Шийдвэр', 'Төлөв'];
  const esc = (s) => s.replace(/\|/g, '\\|');
  return `---
title: "${en ? 'Glossary (EN ↔ MN)' : 'Нэр томьёоны толь (EN ↔ MN)'}"
lang: ${en ? 'en' : 'mn-Cyrl'}
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
---

<!-- Generated from docs/termbase.csv by \`node scripts/i18n.mjs glossary\`. Do not edit by hand. -->

${en
    ? `${rows.length} terms. Source: [termbase.csv](https://github.com/Tengis01/Nogoolin/blob/main/docs/termbase.csv). Decision: translate, transliterate or keep the English term. Status: draft until the owner approves.`
    : `${rows.length} нэр томьёо. Эх: [termbase.csv](https://github.com/Tengis01/Nogoolin/blob/main/docs/termbase.csv). Шийдвэр: translate (орчуулах), transliterate (галиглах), keep (англиар үлдээх). Төлөв: owner батлах хүртэл draft.`}

| ${head.join(' | ')} |
|---|---|---|---|---|
${rows.map((r) => `| ${r.map(esc).join(' | ')} |`).join('\n')}
`;
}

function statusPage(lang) {
  const en = lang === 'en';
  const rows = allPages().map((p) => {
    const cells = LANGS.map((l) => { const s = pageState(l, p); return `${s.state}${s.tier === 'source' ? ' (source)' : s.tier !== '—' ? ` · ${s.tier}` : ''}`; });
    return `| \`${p}\` | ${cells.join(' | ')} |`;
  });
  const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
  return `---
title: "${en ? 'Translation status' : 'Орчуулгын төлөв'}"
lang: ${en ? 'en' : 'mn-Cyrl'}
cadence: frozen # generated on every build; no review date
---

<!-- Generated at build time by \`node scripts/i18n.mjs status\`. -->

${en
    ? `Built from commit \`${commit}\`. **current**: up to date with its source; **outdated**: the source changed after the translation; **missing**: no page in this language. Tier: raw (unedited machine translation), reviewed (checked against the glossary), approved (signed off by the owner).`
    : `Commit \`${commit}\`-ээс үүсгэв. **current**: эхтэйгээ нийцсэн; **outdated**: орчуулсны дараа эх өөрчлөгдсөн; **missing**: энэ хэлээр хуудас байхгүй. Tier: raw (засваргүй машин орчуулга), reviewed (толитой тулгасан), approved (owner баталсан).`}

| ${en ? 'Page' : 'Хуудас'} | English | Монгол |
|---|---|---|
${rows.join('\n')}
`;
}

if (cmd === 'glossary') {
  const { rows, errors } = termbase();
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  let stale = 0;
  for (const l of LANGS) {
    const file = join('docs', l, 'glossary.md');
    const want = glossaryPage(l, rows);
    if (flags.includes('--check')) {
      if (!existsSync(file) || readFileSync(file, 'utf8') !== want) { console.error(`${file} is not up to date: run node scripts/i18n.mjs glossary`); stale++; }
    } else writeFileSync(file, want);
  }
  process.exit(stale ? 1 : 0);
} else if (cmd === 'status') {
  for (const l of LANGS) writeFileSync(join('docs', l, 'status.md'), statusPage(l));
} else if (cmd === 'check') {
  const { rows, errors } = termbase();
  const missing = [];
  const outdated = [];
  for (const p of allPages()) {
    for (const l of LANGS) {
      const s = pageState(l, p);
      if (s.state === 'missing') missing.push(`docs/${l}/${p}`);
      if (s.state === 'outdated') outdated.push(`docs/${l}/${p} (${s.note})`);
    }
  }
  console.log(`Termbase: ${rows.length} terms, ${rows.filter((r) => r[4] === 'approved').length} approved, ${errors.length} error(s)`);
  console.log(`Pages: ${allPages().length} per language, missing ${missing.length}, outdated ${outdated.length}`);
  if (errors.length) console.log(`Termbase errors:\n  ${errors.join('\n  ')}`);
  if (missing.length) console.log(`MISSING (add the page or remove its counterpart):\n  ${missing.join('\n  ')}`);
  if (outdated.length) console.log(`Outdated translations:\n  ${outdated.join('\n  ')}`);
  const pairErrors = [];
  const pairOutdated = [];
  const tiers = {};
  for (const f of pairs()) {
    const s = pairState(f);
    tiers[s.tier] = (tiers[s.tier] || 0) + 1;
    if (s.state === 'error') pairErrors.push(`${f}: ${s.note}`);
    else if (s.state === 'outdated') pairOutdated.push(`${f} (${s.note})`);
  }
  console.log(`Project doc translations: ${pairs().length} (${Object.entries(tiers).map(([k, v]) => `${k} ${v}`).join(', ')}), outdated ${pairOutdated.length}, errors ${pairErrors.length}`);
  if (pairErrors.length) console.log(`Translation errors:\n  ${pairErrors.join('\n  ')}`);
  if (pairOutdated.length) console.log(`Outdated project doc translations:\n  ${pairOutdated.join('\n  ')}`);
  process.exit(errors.length || missing.length || pairErrors.length || (flags.includes('--strict') && (outdated.length || pairOutdated.length)) ? 1 : 0);
} else {
  console.error('usage: node scripts/i18n.mjs check [--strict] | glossary [--check] | status');
  process.exit(2);
}
