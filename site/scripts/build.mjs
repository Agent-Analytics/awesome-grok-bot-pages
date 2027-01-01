// Builds dist/ from ../README.md. Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { parse, slugify } from './parse.mjs';
import { PROMO_STEP, PROMO_VARIANTS, promoSlots, promoVariant } from '../src/promo.js';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const SITE = 'https://grokbotpages.com';
export const HOME_TITLE = 'Grok Bot Pages (Grok Pages): templates and the prompts that built them';
export const HOME_H1_HTML = 'Copy a <em>Grok Bot Pages template.</em>';
export const OG_IMAGE_ALT = 'grokbotpages.com: Copy a Grok Bot Pages template, with screenshots of the listed templates';
// SEO titles for the three dashboard templates named in the GSC audit. Other
// template pages keep the shared Page template title.
export const DASHBOARD_TEMPLATE_SLUGS = ['mission-control', 'jarvis-hud', 'morning-brief'];
export function detailTitle(e) {
  if (DASHBOARD_TEMPLATE_SLUGS.includes(e.slug)) return `${e.title}: Grok Bot Dashboard Template and Prompt`;
  return `${e.title}: Grok Bot Page template | grokbotpages.com`;
}
// One sentence, derived from the live template count. Kept in the 140-155 character range at the current count.
export function homeDescription(count) {
  return `There are ${count} live public Grok Bot Pages you can open on this site, and each one includes the prompt that built it so you can copy that prompt.`;
}
// Default set when the README has no featured flag. Two Lists and News Pulse stay in front.
export const FEATURED_SLUGS = ['mission-control-two-lists', 'news-pulse', 'morning-brief'];
// 404 recovery cards, in display order. Update this list only; the not-found layout maps it.
// template_opened unique users, 30 days ending 2026-11-12: mission-control-two-lists 17,
// mission-control 13, bot-org-chart 14 users (16 events).
export const NOT_FOUND_FEATURED = ['mission-control-two-lists', 'mission-control', 'bot-org-chart'];
export function resolveNotFoundFeatured(slugs, entries) {
  const known = new Set(entries.map((e) => e.slug));
  const missing = slugs.filter((slug) => !known.has(slug));
  if (missing.length) throw new Error(`NOT_FOUND_FEATURED slug not in catalog: ${missing.join(', ')}`);
  return slugs.map((slug) => entries.find((e) => e.slug === slug));
}
const GROK = 'https://x.ai/bot';
const AA = 'https://agentanalytics.sh';
const aaStart = (content) => `https://app.agentanalytics.sh/?onboarding=agent&utm_source=grokbotpages&utm_medium=referral&utm_campaign=analytics_page&utm_content=${content}`;
const d = parse();
const REPO = d.repo;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// repo: this list. page: a hosted Grok Page. other: everything else (profiles, docs, video, product sites).
export function targetType(url) {
  let u;
  try { u = new URL(url); } catch { return 'other'; }
  if (url.startsWith(REPO)) return 'repo';
  if (u.hostname.endsWith('.pages.grok.bot')) return 'page';
  return 'other';
}
const trackAttrs = (event, params) => {
  const bits = [`data-track="${event}"`];
  for (const [k, v] of Object.entries(params || {})) {
    if (v === undefined || v === null) continue;
    bits.push(`data-${k.replace(/_/g, '-')}="${esc(v)}"`);
  }
  return bits.join(' ');
};
const ext = (url, text, cls = '', event = '', params = null) => {
  const clsAttr = cls ? ` class="${cls}"` : '';
  const track = event ? ` ${trackAttrs(event, params)}` : '';
  return `<a href="${esc(url)}"${clsAttr}${track} target="_blank" rel="noopener">${text}</a>`;
};
const outbound = (url, text, position, cls = '', extra) => ext(url, text, cls, 'outbound_clicked', { target_url: url, target_type: targetType(url), position, ...(extra || {}) });
const liveLink = (e, text, position, cls = '', extra) => ext(e.url, text, cls, 'template_opened', { page_slug: e.slug, position, category: catSlug(e.categories[0]), ...(extra || {}) });
const copyButton = (slug, position, label, cls, extra) => {
  const event = slug === 'snippet' ? 'snippet_copied' : slug === 'entry' ? 'entry_snippet_copied' : 'prompt_copied';
  const params = { position, ...(extra || {}) };
  if (event === 'entry_snippet_copied') params.snippet = 'readme_entry';
  if (event === 'prompt_copied') {
    const entry = d.entries.find((x) => x.slug === slug);
    if (entry && entry.categories[0]) params.category = catSlug(entry.categories[0]);
  }
  const slugAttr = slug === 'snippet' || slug === 'entry' ? '' : ` data-page-slug="${esc(slug)}"`;
  return `<button type="button" class="${cls}" data-copy="${esc(slug)}" ${trackAttrs(event, params)}${slugAttr}>${label}</button>`;
};
// Minimal inline markdown: links and code. Relative #anchors point at the README on GitHub.
const md = (s, position) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => {
    const url = u.startsWith('#') ? `${REPO}${u}` : u;
    return position ? outbound(url, t, position) : ext(url, t);
  });
const catSlug = (name) => slugify(name);
const ghAnchor = (name) => '#' + name.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
// The short credit line is only for a Page whose own description names Agent Analytics.
// Other Data Analytics entries (power prices, ship velocity) are not Agent Analytics.
const mentionsAA = (e) => /Agent Analytics/.test(e.description);
const isAA = (e) => e.categories.includes('Data Analytics') || mentionsAA(e);

const GH = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

const handles = (hs) => hs.map((h) => outbound(h.url, esc(h.handle), 'credit')).join(', ');
const personInline = (p) => `${esc(p.name)}${p.handles.length ? ' ' + handles(p.handles) : ''}`;
const inspiredLabel = (insp) => `Inspired by ${insp.name} (${insp.handle})`;
const inspiredTop = (e) => (e.inspiration
  ? `<p class="inspired">${outbound(e.inspiration.url, `${esc(inspiredLabel(e.inspiration))} <span aria-hidden="true">↗</span><span class="sr-only"> (opens the X post in a new tab)</span>`, 'credit')}</p>`
  : '');
function creditLine(e) {
  const parts = [];
  if (e.inspired) parts.push(`Inspired by ${outbound(e.inspired.source.url, esc(e.inspired.source.text), 'credit')}${e.inspired.handles.length ? ' (' + handles(e.inspired.handles) + ')' : ''}`);
  if (e.by.length) parts.push('By ' + e.by.map(personInline).join(', '));
  if (e.pageBy) parts.push('Example Page by ' + personInline(e.pageBy));
  return parts.join(' · ');
}
const tags = (e) => e.categories.map((c) => `<a class="tag" href="/#c=${catSlug(c)}" data-track="category_filtered" data-category="${catSlug(c)}" data-source="link">${esc(c)}</a>`).join(' ') + (e.exampleData ? '<span class="ex">Example data</span>' : '');
const aaLine = (e) => (mentionsAA(e) ? `<p class="aa">Data from ${outbound(AA, 'Agent Analytics', 'credit')}, recommended for dashboard data.</p>` : '');
const shotImg = (e, cls = '', eager = false) => `<img src="/shots/${e.slug}.webp" width="960" height="600" alt="Screenshot of the ${esc(e.title)} Page"${eager ? '' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
const actions = (e, sm, livePosition, copyPosition = 'card', extra) => `<div class="act">${liveLink(e, 'Open live Page <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>', livePosition, 'btn pri' + sm, extra)}${copyButton(e.slug, copyPosition, 'Copy prompt', 'btn' + sm, extra)}<a class="btn ghost${sm}" href="/t/${e.slug}/">View<span class="sr-only"> ${esc(e.title)} template</span></a></div>`;
function entryCard(e, livePosition, copyPosition = 'card', extra) {
  const cats = e.categories.map(catSlug).join(' ');
  return `<li class="card" data-cats="${cats}"><a class="shot" href="/t/${e.slug}/" tabindex="-1" aria-hidden="true">${shotImg(e)}</a><div class="body"><div>${tags(e)}</div>
<h3><a href="/t/${e.slug}/">${esc(e.title)}</a></h3><p>${esc(e.short)}</p><p class="cr">${creditLine(e)}</p>${aaLine(e)}${actions(e, ' sm', livePosition, copyPosition, extra)}</div></li>`;
}
const dataBlob = (obj) => `<script type="application/json" id="site-data">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function layout({ title, description, pathName, body, data, head = '' }) {
  const url = SITE + pathName;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${head}<meta name="theme-color" content="#0a0a0a">
<meta name="color-scheme" content="dark">
<meta property="og:type" content="website">
<meta property="og:site_name" content="grokbotpages.com">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/og.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><a class="wm" href="/" aria-label="grokbotpages.com home">grokbotpages<span>.com</span></a>
<nav aria-label="Main"><a href="/#templates">Templates</a><a href="/#get-listed">Get listed</a>${outbound(GROK, 'Grok Bot', 'header')}${outbound(REPO, GH + ' GitHub', 'header', 'gh')}</nav></header>
<main id="main">
${body}
</main>
<footer class="site-footer"><div class="in"><div><a class="wm" href="/">grokbotpages<span>.com</span></a><p>Templates for Grok Bot Pages, listed from the Awesome Grok Bot Pages repo.</p></div>
<div class="fcols"><div><h2>Project</h2>${outbound(REPO, 'GitHub repo', 'footer')}${ext(REPO + '/blob/main/CONTRIBUTING.md', 'Contributing', '', 'get_listed_clicked', { target: 'contributing' })}${outbound(REPO + '#listing-rules', 'Listing rules', 'footer')}</div>
<div><h2>Build</h2>${outbound(GROK, 'Grok Bot', 'footer')}${outbound(AA, 'Agent Analytics', 'footer')}<span class="sm">Recommended for dashboard data</span></div></div>
<div class="fb">Every Page listed is public and uses mock or public data. List content is CC0 1.0.</div></div></footer>
<div id="live" class="sr-only" aria-live="polite"></div>
${dataBlob(data)}
<script type="module" src="/assets/app.js"></script>
<!-- Agent Analytics tracker, async so a slow tracker.js does not delay app.js or DOMContentLoaded. page_view is automatic. Home is / and a template is /t/:slug/. Cloudflare serves this 404 file at the missing path, so that page_view path is the requested URL rather than /404.html, and page_type is not sent: the tracker fires page_view before window.aa exists and does not replay a queue. -->
<script async src="https://api.agentanalytics.sh/tracker.js" data-project="grokpages.com" data-token="aat_7a16c5a08900e1aa55e2d7a97f26167b063a0d5d73a4477c"></script>
</body>
</html>
`;
}

function getListed() {
  const steps = d.steps.map((s) => s.startsWith('Open a pull request')
    ? `Open a pull request that adds your entry to the right section of the README, in the ${outbound(REPO + '#entry-format', 'entry format', 'how_to')}.`
    : md(s, 'how_to'));
  // target=open_pr is the README editor link. The click records outbound intent. GitHub is where the pull request is submitted.
  const editor = ext(REPO + '/edit/main/README.md', 'Edit README on GitHub<span class="sr-only">. Opens the README editor in a new tab. Submitting the pull request happens on GitHub after you propose the change.</span>', 'btn', 'get_listed_clicked', { target: 'open_pr' });
  return `<section class="gl" id="get-listed" aria-labelledby="gl-h"><div><h2 id="gl-h">Get your Page listed</h2>
<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>
<p class="note">${esc(d.notice)}</p>
<details class="pr-help" id="pr-steps" data-track="listing_instructions_viewed" data-instructions="pull_request_steps">
<summary>View pull request instructions</summary>
<ol>
<li>Copy the README entry on this page and replace the placeholders. Leave out private details.</li>
<li>Star the repository from the link in the steps above. A star is required before the pull request.</li>
<li>Choose Edit README on GitHub. Sign in if GitHub asks. Without edit access, GitHub asks you to fork the repository before you can propose the change.</li>
<li>Paste the entry under the matching section heading. When that section says "No Pages yet", remove that line. You can also add the entry under Latest Additions.</li>
<li>On GitHub, choose Propose changes, then open the pull request and complete its checklist. This page opens the editor. Submitting the pull request happens on GitHub.</li>
</ol>
</details>
<div class="glb">${copyButton('snippet', 'section_button', 'Copy Grok snippet', 'btn pri')}${copyButton('entry', 'section_button', 'Copy README entry', 'btn')}${editor}${ext(REPO + '/blob/main/CONTRIBUTING.md', 'Contributing guide', 'btn ghost', 'get_listed_clicked', { target: 'contributing' })}</div>
<p class="note" id="pr-note">Edit README on GitHub opens the file editor. Submit the pull request on GitHub after you propose the change.</p>
<div class="dash"><h3>Need data for a dashboard?</h3><p>${md(d.dashboardNote, 'how_to')}</p></div></div>
<div class="gl-codes"><div class="code"><div class="codeh"><span>Grok snippet</span>${copyButton('snippet', 'code_header', 'Copy', 'btn sm')}</div><pre>${esc(d.snippet)}</pre></div>
<div class="code"><div class="codeh"><span>README entry</span>${copyButton('entry', 'code_header', 'Copy', 'btn sm')}</div><pre>${esc(d.entry)}</pre></div></div></section>`;
}

const startFree = (content, cls, extra) => outbound(aaStart(content), 'Start free <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>', content === 'banner' ? 'banner' : 'promo', cls, extra);
function analyticsBanner() {
  return `<aside class="aa-banner" aria-label="Agent Analytics"><img class="aa-logo" src="/aa-logo.png" width="32" height="25" alt=""><span class="aa-copy"><strong>Agent Analytics</strong><span>Your analytics, as a Page your agent keeps fresh</span></span>${startFree('banner', 'btn pri sm aa-go')}</aside>`;
}
function promoCard(variant) {
  const track = { variant: variant.variant };
  return `<li class="card aa-card" data-aa-promo="${variant.id}"><div class="shot"><img src="/shots/site-analytics-dashboard.webp" width="960" height="600" alt="" loading="lazy" decoding="async"><span class="aa-mark" aria-hidden="true"><img src="/aa-logo.png" alt="" width="22" height="18"></span></div><div class="body"><h3>${outbound(aaStart(variant.utm), esc(variant.title), 'promo', '', track)}</h3><p>${esc(variant.description)}</p><div class="act">${startFree(variant.utm, 'btn pri sm', track)}${copyButton('site-analytics-dashboard', 'promo', 'Copy prompt', 'btn sm')}</div><p class="aa-cap">100k events / month free</p></div></li>`;
}
// Real cards are written into the All grid. Templates let the filter rebuild the same variants.
function analyticsPromoTemplates() {
  return PROMO_VARIANTS.map((variant) => `<template id="aa-promo-${variant.id}">${promoCard(variant)}</template>`).join('');
}
function gridCards(entries) {
  const slotAt = new Map(promoSlots(entries.length, PROMO_STEP).map((at, index) => [at, index]));
  return entries.map((e, i) => {
    const card = entryCard(e, 'grid');
    const slot = slotAt.get(i + 1);
    return slot === undefined ? card : card + promoCard(promoVariant(slot));
  }).join('');
}

function featuredPages() {
  const pages = FEATURED_SLUGS.map((slug) => d.entries.find((e) => e.slug === slug)).filter(Boolean);
  const cards = pages.map((e) => `<li class="pick"><a class="shot" href="/t/${e.slug}/" tabindex="-1" aria-hidden="true">${shotImg(e, '', true)}</a><div class="body"><h3><a href="/t/${e.slug}/">${esc(e.title)}</a></h3><p>${esc(e.short)}</p><div class="act"><a class="btn sm pri" href="/t/${e.slug}/">View<span class="sr-only"> ${esc(e.title)} template</span></a>${copyButton(e.slug, 'home_featured', 'Copy prompt', 'btn sm', { location: 'home_featured' })}</div></div></li>`).join('');
  return `<section class="featured" id="featured" aria-labelledby="featured-h"><div class="featured-h"><h2 id="featured-h">Featured Pages</h2><p>View a Page, or copy its prompt.</p></div><ul class="pick-grid">${cards}</ul></section>`;
}

function personPlain(p) {
  const handles = p.handles.map((h) => h.handle).filter(Boolean);
  return handles.length ? `${p.name} (${handles.join(', ')})` : p.name;
}
function creditPlain(e) {
  const parts = [];
  if (e.inspired && e.inspired.source) {
    const handles = e.inspired.handles.map((h) => h.handle).filter(Boolean);
    parts.push(`Inspired by ${e.inspired.source.text}${handles.length ? ` (${handles.join(', ')})` : ''}`);
  }
  if (e.by.length) parts.push('By ' + e.by.map(personPlain).join(', '));
  if (e.pageBy) parts.push('Example Page by ' + personPlain(e.pageBy));
  if (e.promptSource) parts.push(`Prompt by ${e.promptSource.by} (${e.promptSource.url})`);
  return parts.join('. ');
}
function personLd(p) {
  const node = { '@type': 'Person', name: p.name };
  if (p.handles[0] && p.handles[0].url) node.url = p.handles[0].url;
  return node;
}
export function pageRecord(e) {
  return {
    slug: e.slug,
    title: e.title,
    category: e.categories[0],
    description: e.description,
    url: `${SITE}/t/${e.slug}/`,
    prompt: e.prompt,
    routine_prompt: e.routine || null,
  };
}
const ldJson = (node) => JSON.stringify(node).replace(/</g, '\\u003c');
const ORG_ID = `${SITE}/#organization`;
function jsonLd(e) {
  const authors = (e.by.length ? e.by : (e.pageBy ? [e.pageBy] : [])).map(personLd);
  const node = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: e.title,
    description: e.description,
    url: `${SITE}/t/${e.slug}/`,
    text: e.prompt,
    encodingFormat: 'text/markdown',
    associatedMedia: { '@type': 'MediaObject', contentUrl: `${SITE}/t/${e.slug}/prompt.md`, encodingFormat: 'text/markdown' },
  };
  if (authors.length === 1) node.author = authors[0];
  else if (authors.length) node.author = authors;
  if (e.pageBy) node.creator = personLd(e.pageBy);
  const credit = creditPlain(e);
  if (credit) node.creditText = credit;
  if (e.inspiration) node.isBasedOn = e.inspiration.url;
  return ldJson(node);
}
function homeLd() {
  return ldJson({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'grokbotpages.com',
        url: `${SITE}/`,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Grok Bot Pages',
        url: `${SITE}/`,
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'ItemList',
        name: 'Grok Bot Pages templates',
        numberOfItems: d.entries.length,
        itemListElement: d.entries.map((e, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: e.title,
          url: `${SITE}/t/${e.slug}/`,
          description: e.description,
        })),
      },
    ],
  });
}
// Category filters live at /#c=<slug>, which is not a canonical URL, so the
// trail is Home then the template page.
function breadcrumbLd(e) {
  return ldJson({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: e.title, item: `${SITE}/t/${e.slug}/` },
    ],
  });
}
function promptMarkdown(e) {
  const credit = creditPlain(e);
  const page = `${SITE}/t/${e.slug}/`;
  const source = credit ? `Source: ${page} ${credit}.` : `Source: ${page}`;
  const lines = [`# ${e.title}`, '', source, '', '## Prompt', '', e.prompt.trim()];
  if (e.routine) lines.push('', '## Routine prompt', '', e.routine.trim());
  return lines.join('\n') + '\n';
}
function llmsTxt() {
  const lines = [
    '# grokbotpages.com',
    '',
    'Live public Grok Bot Pages and the prompts that built them.',
    'Each line is one Page: title, description, page URL, prompt URL.',
    `Full catalog with descriptions and prompts: ${SITE}/llms-full.txt`,
    '',
  ];
  for (const e of d.entries) {
    const page = `${SITE}/t/${e.slug}/`;
    lines.push(`- ${e.title}: ${e.description.replace(/\s+/g, ' ')} ${page} ${page}prompt.md`);
  }
  return lines.join('\n') + '\n';
}
function llmsFullTxt() {
  const lines = [
    '# grokbotpages.com',
    '',
    'Full catalog of live public Grok Bot Pages, with the description and prompt for each Page.',
    `A shorter index is at ${SITE}/llms.txt`,
    '',
  ];
  for (const e of d.entries) {
    const page = `${SITE}/t/${e.slug}/`;
    const credit = creditPlain(e);
    lines.push(`# ${e.title}`, '');
    lines.push(`Category: ${e.categories[0]}`);
    lines.push(`Credit: ${credit || 'Not listed'}`);
    lines.push(`Detail: ${page}`);
    lines.push(`Live Page: ${e.url}`);
    lines.push(`Prompt: ${page}prompt.md`);
    lines.push('', 'Description:', e.description, '', 'Prompt:', e.prompt.trim());
    if (e.routine) lines.push('', 'Routine prompt:', e.routine.trim());
    lines.push('');
  }
  return lines.join('\n') + '\n';
}
function assertNoEm(text, name) {
  if (String(text).includes('\u2014')) throw new Error(`Em dash found in ${name}`);
}

function home() {
  const newestIsFeatured = FEATURED_SLUGS.includes(d.entries[0].slug);
  const newest = newestIsFeatured ? null : d.entries[0];
  const rest = newestIsFeatured ? d.entries : d.entries.slice(1);
  const chips = [`<li><button type="button" class="chip" data-filter="all" data-name="All" data-track="category_filtered" data-category="all" data-source="click" aria-pressed="true">All <b>${d.entries.length}</b></button></li>`,
    ...d.categories.map((c) => `<li><button type="button" class="chip${c.count ? '' : ' empty'}" data-filter="${c.slug}" data-name="${esc(c.name)}" data-track="category_filtered" data-category="${c.slug}" data-source="click" aria-pressed="false" title="${esc(c.blurb)}">${esc(c.name)} <b>${c.count}</b><span class="sr-only"> ${c.count === 1 ? 'Page' : 'Pages'}</span></button></li>`)].join('');
  const cats = (e) => e.categories.map(catSlug).join(' ');
  const feat = newest ? `<article class="feat" data-cats="${cats(newest)}"><a class="shot" href="/t/${newest.slug}/" tabindex="-1" aria-hidden="true">${shotImg(newest, '', true)}</a><div class="body"><div>${tags(newest)}</div>
<h3><a href="/t/${newest.slug}/">${esc(newest.title)}</a></h3><p>${esc(newest.short)}</p><p class="cr">${creditLine(newest)}</p>${aaLine(newest)}
<div class="pv" aria-hidden="true">${esc(newest.prompt)}</div>${actions(newest, '', 'featured')}</div></article>` : '';
  const body = `<section class="hero" aria-labelledby="hero-h"><h1 id="hero-h">${HOME_H1_HTML}</h1>
<p>Every template is a live public Page plus the exact prompt that built it.</p>
<div class="cta"><a class="btn pri" href="#templates">Browse templates</a><a class="btn" href="#get-listed">Get your Page listed</a></div></section>
${analyticsBanner()}
${featuredPages()}
<section class="wrap" id="templates" aria-labelledby="tpl-h">
<ul class="chips" aria-label="Filter templates by category">${chips}${(() => { const n = d.categories.filter((c) => c.count === 0).length; return n ? `<li hidden><button type="button" class="chip more" data-more-cats aria-expanded="false">Show ${n} empty ${n === 1 ? 'category' : 'categories'}</button></li>` : ''; })()}</ul>
<p class="status" id="filter-status" aria-live="polite">Showing all ${d.entries.length} Pages</p>
${feat}
<h2 id="tpl-h" class="tpl-h">All templates</h2>
<ul class="grid">${gridCards(rest)}</ul>
${analyticsPromoTemplates()}
<div class="empty-state" id="empty" hidden><p>No Pages in <strong data-empty-name></strong> yet.</p><a class="btn pri" href="#get-listed">Add yours</a></div>
</section>
${getListed()}`;
  const description = homeDescription(d.entries.length);
  if (description.length > 160) throw new Error(`Home description is ${description.length} characters`);
  return layout({
    title: HOME_TITLE,
    description,
    pathName: '/', body,
    head: `<script type="application/ld+json">${homeLd()}</script>\n`,
    data: { snippet: d.snippet, entry: d.entry, prompts: Object.fromEntries(d.entries.map((e) => [e.slug, e.prompt])) },
  });
}

function initials(n) { return n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(); }
function detail(e) {
  const host = new URL(e.url).host;
  const people = [...e.by.map((p) => [p, e.pageBy ? 'Prompt and idea' : 'Author']), ...(e.pageBy ? [[e.pageBy, 'Example Page']] : [])];
  const related = d.entries.filter((o) => o.slug !== e.slug && o.categories.some((c) => e.categories.includes(c)));
  const links = [
    liveLink(e, 'Open live Page <span aria-hidden="true">↗</span>', 'links_box', 'l'),
    e.inspired && outbound(e.inspired.source.url, esc(e.inspired.source.text) + ' <span aria-hidden="true">↗</span>', 'links_box', 'l'),
    e.promptSource && outbound(e.promptSource.url, `Prompt source: ${esc(e.promptSource.text)} <span aria-hidden="true">↗</span>`, 'links_box', 'l'),
    outbound(REPO + ghAnchor(e.categories[0]), 'Entry on GitHub <span aria-hidden="true">↗</span>', 'links_box', 'l'),
  ].filter(Boolean);
  const cat = e.categories[0];
  const body = `<div class="wrap">
<nav class="crumb" aria-label="Breadcrumb"><a href="/">Templates</a> / <a href="/#c=${catSlug(cat)}">${esc(cat)}</a> / <span aria-current="page">${esc(e.title)}</span></nav>
<div class="dtop"><div><div>${tags(e)}</div><h1>${esc(e.title)}</h1>${inspiredTop(e)}<p>${esc(e.description)}</p>${aaLine(e)}</div>
<div class="cta">${liveLink(e, 'Open live Page <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>', 'detail_top', 'btn pri')}${copyButton(e.slug, 'detail_top', 'Copy prompt', 'btn')}</div></div>
<figure class="frame"><div class="chrome" aria-hidden="true"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">${esc(host)}</span></div>
<div class="viewport" tabindex="0" role="region" aria-label="Full-page screenshot of ${esc(e.title)}, scrollable"><img src="/shots/${e.slug}-full.webp" alt="Full-page screenshot of the ${esc(e.title)} Page in dark mode" loading="eager" decoding="async"></div>
<figcaption>Screenshot of the live Page in dark mode. ${liveLink(e, 'Open the live Page', 'caption')} to use it.</figcaption></figure>
<div class="dbody"><div><h2>Prompt</h2><div class="code"><div class="codeh"><span>${e.promptSource ? `By ${esc(e.promptSource.by)}, from ${outbound(e.promptSource.url, esc(e.promptSource.text), 'credit')}` : 'Paste into Grok Bot'}</span>${copyButton(e.slug, 'prompt_block', 'Copy prompt', 'btn sm')}</div><pre id="prompt">${esc(e.prompt)}</pre></div>${e.routine ? `<h2>Routine prompt (optional)</h2><div class="code"><div class="codeh"><span>Keeps the Page updated</span></div><pre id="routine-prompt">${esc(e.routine)}</pre></div>` : ''}
<div class="how"><h2>How to use it</h2><ol><li>Copy the prompt and paste it into a chat with ${outbound(GROK, 'Grok Bot', 'how_to')}.</li><li>Swap in your own bots, accounts or data sources where the prompt asks for them.</li><li>If the prompt does not create a refresh routine, ask Grok Bot for one.</li><li>To share your version, make a copy with mock data and make that copy public. Then ${'<a href="/#get-listed">get it listed</a>'}.</li></ol></div></div>
<aside aria-label="About this template"><section class="box"><h2>Credit</h2>${people.map(([p, role]) => `<div class="per"><div class="av" aria-hidden="true">${initials(p.name)}</div><div><b>${esc(p.name)}</b><small>${role}</small>${p.handles.map((h) => outbound(h.url, `${esc(h.handle)} on ${h.platform}`, 'credit')).join('')}</div></div>`).join('')}
${e.inspired ? `<p>Inspired by ${outbound(e.inspired.source.url, esc(e.inspired.source.text), 'credit')}${e.inspired.handles.length ? ' (' + handles(e.inspired.handles) + ')' : ''}.</p>` : ''}</section>
<section class="box"><h2>Links</h2><ul>${links.map((l) => `<li>${l}</li>`).join('')}</ul></section>
${isAA(e) ? `<section class="box"><h2>Data source</h2><p>${md(d.dashboardNote, 'how_to')}</p></section>` : ''}
<section class="box"><h2>More in ${esc(cat)}</h2>${related.length ? `<ul>${related.map((o) => `<li><a class="rel" href="/t/${o.slug}/" data-track="related_clicked" data-page-slug="${e.slug}" data-target-slug="${o.slug}"><img src="/shots/${o.slug}.webp" alt="" width="96" height="60" loading="lazy"><span><b>${esc(o.title)}</b><small>${esc(o.inspired ? 'Inspired by ' + o.inspired.source.text.replace(/'s video$/, '') : 'By ' + o.by.map((p) => p.name).join(', '))}</small></span></a></li>`).join('')}</ul>` : `<p>No other Pages in ${esc(cat)} yet. <a href="/#get-listed">Add yours</a>.</p>`}</section></aside></div></div>`;
  return layout({ title: detailTitle(e), description: e.short, pathName: `/t/${e.slug}/`, body,
    head: `<link rel="alternate" type="text/markdown" href="prompt.md">\n<script type="application/ld+json">${jsonLd(e)}</script>\n<script type="application/ld+json">${breadcrumbLd(e)}</script>\n`,
    data: { prompts: { [e.slug]: e.prompt } } });
}

function notFound() {
  const pages = resolveNotFoundFeatured(NOT_FOUND_FEATURED, d.entries);
  const cards = pages.map((e) => entryCard(e, '404', '404', { source: '404' })).join('');
  return layout({ title: 'Page not found | grokbotpages.com', description: 'This page does not exist.', pathName: '/404.html',
    body: `<section class="hero"><h1>Not found.</h1><p>That Page isn't here. Start with one of these.</p><div class="cta"><a class="btn pri" href="/">Browse templates</a></div></section>
<section class="wrap nf" aria-labelledby="nf-h"><h2 id="nf-h" class="sr-only">Pages to start with</h2><ul class="grid">${cards}</ul></section>`,
    data: { prompts: Object.fromEntries(pages.map((e) => [e.slug, e.prompt])) } });
}

// ---- write
async function writeDist() {
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets/fonts'), { recursive: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.copyFileSync(path.join(root, 'src/styles.css'), path.join(dist, 'assets/styles.css'));
fs.copyFileSync(path.join(root, 'src/app.js'), path.join(dist, 'assets/app.js'));
fs.copyFileSync(path.join(root, 'src/utm.js'), path.join(dist, 'assets/utm.js'));
fs.copyFileSync(path.join(root, 'src/promo.js'), path.join(dist, 'assets/promo.js'));
fs.copyFileSync(path.join(root, 'src/favicon.svg'), path.join(dist, 'favicon.svg'));
const fonts = path.join(root, 'node_modules/geist/dist/fonts');
fs.copyFileSync(path.join(fonts, 'geist-sans/Geist-Variable.woff2'), path.join(dist, 'assets/fonts/Geist-Variable.woff2'));
fs.copyFileSync(path.join(fonts, 'geist-mono/GeistMono-Variable.woff2'), path.join(dist, 'assets/fonts/GeistMono-Variable.woff2'));
fs.copyFileSync(path.join(root, 'node_modules/geist/LICENSE.txt'), path.join(dist, 'assets/fonts/LICENSE.txt')); // SIL OFL 1.1 travels with the fonts
const svg = fs.readFileSync(path.join(root, 'src/favicon.svg'));
await sharp(svg).resize(32).png().toFile(path.join(dist, 'favicon-32.png'));
await sharp(svg).resize(180).png().toFile(path.join(dist, 'apple-touch-icon.png'));
await sharp(svg).resize(32).png().toFile(path.join(dist, 'favicon.ico')); // PNG-in-ICO is fine for modern browsers

const missing = d.entries.filter((e) => !fs.existsSync(path.join(root, 'public/shots', `${e.slug}.webp`)));
if (missing.length) console.warn('Missing screenshots, run npm run shots:', missing.map((e) => e.slug).join(', '));

const pages = { 'index.html': home(), '404.html': notFound() };
for (const e of d.entries) pages[`t/${e.slug}/index.html`] = detail(e);
for (const [p, html] of Object.entries(pages)) {
  assertNoEm(html, p);
  fs.mkdirSync(path.dirname(path.join(dist, p)), { recursive: true });
  fs.writeFileSync(path.join(dist, p), html);
}
const llms = llmsTxt();
const llmsFull = llmsFullTxt();
const promptsJson = JSON.stringify(d.entries.map(pageRecord), null, 2) + '\n';
assertNoEm(llms, 'llms.txt');
assertNoEm(llmsFull, 'llms-full.txt');
assertNoEm(promptsJson, 'prompts.json');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
fs.writeFileSync(path.join(dist, 'llms-full.txt'), llmsFull);
fs.writeFileSync(path.join(dist, 'prompts.json'), promptsJson);
for (const e of d.entries) {
  const md = promptMarkdown(e);
  assertNoEm(md, `t/${e.slug}/prompt.md`);
  fs.writeFileSync(path.join(dist, 't', e.slug, 'prompt.md'), md);
}
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
// Cloudflare Pages reads dist/_redirects. The literal /t/slug placeholder was crawled as a 404.
fs.writeFileSync(path.join(dist, '_redirects'), [
  '# Placeholder path crawled as a 404. Both forms go home.',
  '/t/slug/ https://grokbotpages.com/ 301',
  '/t/slug https://grokbotpages.com/ 301',
  '',
].join('\n'));
const locs = ['/', '/llms.txt', '/prompts.json', ...d.entries.map((e) => `/t/${e.slug}/`)];
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${Object.keys(pages).length} pages into dist/ (${d.entries.length} templates, ${d.categories.length} categories)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await writeDist();
