// Serves dist/, click-tests chips and copy buttons, checks links and runs axe.
// Usage: npm test [-- <screenshot dir>]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { server } from './serve.mjs';
import { parse, slugify } from './parse.mjs';
import { launch } from './browser.mjs';
import { targetType, FEATURED_SLUGS, NOT_FOUND_FEATURED, resolveNotFoundFeatured, HOME_TITLE, HOME_H1_HTML, OG_IMAGE_ALT, homeDescription, DASHBOARD_TEMPLATE_SLUGS } from './build.mjs';
import { captureUtm, withUtm, UTM_STORAGE_KEY } from '../src/utm.js';
import { promoSlots, promoVariant, PROMO_STEP, PROMO_VARIANTS } from '../src/promo.js';

const require = createRequire(import.meta.url);
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const shotDir = process.argv[2];
const d = parse();
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;
const b = await launch();
// Keep every test browser off the live Agent Analytics project: answer api.agentanalytics.sh locally in each context
// (an empty tracker.js and a 204 for anything else), so nothing reaches production and no load errors are logged.
// Page-level routes below (stubbed or delayed tracker) still run first.
const newContext = b.newContext.bind(b);
b.newContext = async (opts) => {
  const c = await newContext(opts);
  await c.route('https://api.agentanalytics.sh/**', (route) => (new URL(route.request().url()).pathname === '/tracker.js'
    ? route.fulfill({ status: 200, contentType: 'text/javascript', body: '' })
    : route.fulfill({ status: 204, body: '' })));
  return c;
};
const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok, info }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  ' + info : ''}`); };
const cat = (entry) => slugify(entry.categories[0]);

function memoryStorage(initial) {
  const m = new Map(Object.entries(initial || {}));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
  };
}
const utmStore = memoryStorage();
const utmFirst = captureUtm('?utm_source=x&utm_campaign=test&utm_medium=email', utmStore);
check('utm capture stores source and campaign', utmFirst.utm_source === 'x' && utmFirst.utm_campaign === 'test' && utmFirst.utm_medium === undefined && utmStore.getItem(UTM_STORAGE_KEY).includes('"utm_campaign":"test"'));
const utmKept = captureUtm('', utmStore);
check('utm capture persists for a later page', utmKept.utm_source === 'x' && utmKept.utm_campaign === 'test' && utmStore.getItem(UTM_STORAGE_KEY).includes('"utm_source":"x"'));
const utmMerged = captureUtm('?utm_source=y', utmStore);
check('utm capture updates a field and keeps the other', utmMerged.utm_source === 'y' && utmMerged.utm_campaign === 'test');
const utmEmpty = memoryStorage();
check('utm capture ignores a landing with no utm', Object.keys(captureUtm('?ref=home', utmEmpty)).length === 0 && utmEmpty.getItem(UTM_STORAGE_KEY) === null);
const utmBad = memoryStorage({ [UTM_STORAGE_KEY]: '{' });
check('utm capture survives bad session json', captureUtm('?utm_source=x', utmBad).utm_source === 'x');
const utmProps = { page_slug: 'news-pulse', category: 'research', position: 'card' };
const utmEvent = withUtm('prompt_copied', utmProps, { utm_source: 'x', utm_campaign: 'test' });
check('withUtm adds source and campaign on prompt_copied', utmEvent.utm_source === 'x' && utmEvent.utm_campaign === 'test' && utmEvent.category === 'research' && utmEvent.page_slug === 'news-pulse' && utmProps.utm_source === undefined);
check('withUtm adds the same fields on template_opened', withUtm('template_opened', { page_slug: 'news-pulse', category: 'research' }, { utm_source: 'x', utm_campaign: 'test' }).utm_campaign === 'test');
check('withUtm leaves other events alone', withUtm('category_filtered', { category: 'all' }, { utm_source: 'x' }).utm_source === undefined);
check('withUtm omits empty session values', withUtm('template_opened', { page_slug: 'a' }, {}).utm_source === undefined && withUtm('prompt_copied', { page_slug: 'a' }, { utm_source: 'x' }).utm_campaign === undefined);
const entryBare = withUtm('entry_snippet_copied', { schema_version: 1, snippet: 'readme_entry', position: 'section_button', success: true }, { utm_source: 'x', utm_campaign: 'test' });
const viewBare = withUtm('listing_instructions_viewed', { schema_version: 1, instructions: 'pull_request_steps' }, { utm_source: 'x', utm_campaign: 'test' });
const listedBare = withUtm('get_listed_clicked', { target: 'open_pr' }, { utm_source: 'x', utm_campaign: 'test' });
const snippetBare = withUtm('snippet_copied', { position: 'section_button', success: true }, { utm_source: 'x', utm_campaign: 'test' });
check('withUtm leaves contributor events free of explicit utm', entryBare.utm_source === undefined && entryBare.utm_campaign === undefined && entryBare.schema_version === 1 && viewBare.utm_source === undefined && viewBare.instructions === 'pull_request_steps' && listedBare.utm_source === undefined && Object.keys(listedBare).join() === 'target' && snippetBare.utm_source === undefined && snippetBare.success === true);
const notFoundWant = ['mission-control-two-lists', 'mission-control', 'bot-org-chart'];
check('404 featured slugs are the three most-opened Pages', JSON.stringify(NOT_FOUND_FEATURED) === JSON.stringify(notFoundWant) && NOT_FOUND_FEATURED.every((slug) => d.entries.some((e) => e.slug === slug)));
let missingSlug = '';
try { resolveNotFoundFeatured(['mission-control', 'not-a-real-page'], d.entries); } catch (err) { missingSlug = err.message; }
check('404 featured list fails when a slug is missing from the catalog', missingSlug.includes('not-a-real-page') && missingSlug.includes('catalog'));

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(base + '/', { waitUntil: 'networkidle' });
const visible = () => page.$$eval('[data-cats]', (els) => els.filter((e) => !e.hidden).length);
const chipOrder = await page.$$eval('[data-filter]', (els) => els.map((e) => e.getAttribute('data-filter')));
const mission = d.entries.find((e) => e.slug === 'mission-control');
const missionDetail = await (await fetch(base + '/t/mission-control/')).text();
check(
  'Mission Control is the first category',
  d.categories[0]?.name === 'Mission Control'
    && d.categories[0].slug === 'mission-control'
    && d.categories[1]?.name === 'Productivity'
    && chipOrder[0] === 'all'
    && chipOrder[1] === 'mission-control'
    && mission?.categories[0] === 'Mission Control'
    && !mission.categories.includes('Agent Orchestration')
    && missionDetail.includes('href="/#c=mission-control">Mission Control</a>'),
  chipOrder.slice(0, 3).join(' '),
);
check('all templates visible on load', (await visible()) === d.entries.length, `${await visible()} of ${d.entries.length}`);
const chipGate = await page.$$eval('.chips [data-filter]', (els) => els.map((el) => ({
  slug: el.getAttribute('data-filter'),
  empty: el.classList.contains('empty'),
  hidden: el.parentElement.hidden,
})));
const bySlug = Object.fromEntries(chipGate.map((c) => [c.slug, c]));
const gateMiss = d.categories.filter((c) => {
  const chip = bySlug[c.slug];
  if (!chip) return true;
  const shouldHide = c.count === 0;
  return chip.empty !== shouldHide || chip.hidden !== shouldHide;
});
const missionCat = d.categories.find((c) => c.slug === 'mission-control');
check(
  'only zero-page categories are hidden',
  gateMiss.length === 0 && missionCat?.count === 4 && bySlug['mission-control'] && !bySlug['mission-control'].hidden && !bySlug.all?.hidden,
  `mission ${missionCat?.count}; ${gateMiss.map((c) => `${c.slug}:${c.count}`).join(' ')}`,
);
if (await page.locator('[data-more-cats]').isVisible()) await page.click('[data-more-cats]');
for (const c of d.categories) {
  await page.click(`[data-filter="${c.slug}"]`);
  const n = await visible();
  const emptyShown = await page.isVisible('#empty');
  const pressed = await page.getAttribute(`[data-filter="${c.slug}"]`, 'aria-pressed');
  const hash = new URL(page.url()).hash;
  check(`chip ${c.name}`, n === c.count && emptyShown === (c.count === 0) && pressed === 'true' && hash === `#c=${c.slug}`, `${n} cards, empty state ${emptyShown ? 'shown' : 'hidden'}, hash ${hash}`);
}
await page.click('[data-filter="all"]');
check('chip All restores', (await visible()) === d.entries.length);
// deep link
await page.goto(base + '/#c=agent-orchestration', { waitUntil: 'networkidle' });
check('deep link #c=agent-orchestration', (await visible()) === d.categories.find((c) => c.slug === 'agent-orchestration').count);
await page.goto(base + '/#c=inbox-and-collaboration', { waitUntil: 'networkidle' });
const emptyContrast = await page.evaluate(() => {
  const lin = (c) => { const x = c / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const L = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  const parse = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number);
  const ratio = (fg, bg) => { const a = L(parse(fg)); const b = L(parse(bg)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
  const chip = document.querySelector('[data-filter="inbox-and-collaboration"]');
  const cs = getComputedStyle(chip);
  const count = getComputedStyle(chip.querySelector('b'));
  const bg = cs.backgroundColor;
  const li = chip.parentElement;
  return {
    text: ratio(cs.color, bg),
    count: ratio(count.color, bg),
    fg: cs.color,
    bg,
    cfg: count.color,
    pressed: chip.getAttribute('aria-pressed'),
    visible: !li.hidden && getComputedStyle(li).display !== 'none' && chip.getBoundingClientRect().width > 0,
    empty: !document.getElementById('empty').hidden,
  };
});
check('selected empty chip contrast', emptyContrast.pressed === 'true' && emptyContrast.visible && emptyContrast.empty && emptyContrast.text >= 4.5 && emptyContrast.count >= 4.5, `text ${emptyContrast.text.toFixed(2)}:1 ${emptyContrast.fg} on ${emptyContrast.bg}, count ${emptyContrast.count.toFixed(2)}:1 ${emptyContrast.cfg}`);
await page.goto(base + '/', { waitUntil: 'networkidle' });
// copy buttons
for (const e of d.entries) {
  await page.evaluate(() => navigator.clipboard.writeText(''));
  await page.click(`[data-cats] [data-copy="${e.slug}"]`);
  await page.waitForTimeout(150);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check(`copy prompt ${e.slug}`, clip === e.prompt, `${clip.length} chars`);
}
for (const slug of FEATURED_SLUGS) {
  await page.evaluate(() => navigator.clipboard.writeText(''));
  await page.click(`#featured [data-copy="${slug}"]`);
  await page.waitForTimeout(150);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  const entry = d.entries.find((e) => e.slug === slug);
  const label = await page.textContent(`#featured [data-copy="${slug}"]`);
  check(`featured copy ${slug}`, clip === entry.prompt && label === 'Copied', `${clip.length} chars ${label}`);
}
await page.click('.gl .glb [data-copy="snippet"]');
await page.waitForTimeout(150);
check('copy snippet', (await page.evaluate(() => navigator.clipboard.readText())) === d.snippet);
check('button shows Copied', (await page.textContent('.gl .glb [data-copy="snippet"]')) === 'Copied');
await page.evaluate(() => navigator.clipboard.writeText(''));
await page.click('.gl .glb [data-copy="entry"]');
await page.waitForTimeout(180);
check('copy readme entry', (await page.evaluate(() => navigator.clipboard.readText())) === d.entry && d.entry.startsWith('- [Title](public page link)') && d.entry.includes('Routine prompt (optional)'));
check('readme entry button shows Copied', (await page.textContent('.gl .glb [data-copy="entry"]')) === 'Copied');
check('readme entry copy is announced', (await page.textContent('#live')) === 'README entry copied to clipboard');
// fallback path: no Clipboard API
const p2 = await ctx.newPage();
await p2.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
await p2.goto(base + '/', { waitUntil: 'networkidle' });
const execCalls = await p2.evaluate(() => { let n = 0; const o = document.execCommand.bind(document); document.execCommand = (c) => { if (c === 'copy') n++; return o(c); }; document.querySelector('[data-copy="snippet"]').click(); return n; });
check('copy fallback uses execCommand when Clipboard API is missing', execCalls === 1);
await p2.close();
// links and assets
const hrefs = new Set();
for (const u of ['/', '/404.html', ...d.entries.map((e) => `/t/${e.slug}/`)]) {
  await page.goto(base + u, { waitUntil: 'networkidle' });
  (await page.$$eval('a[href], img[src], link[href], script[src], source[srcset]', (els) => els.map((e) => e.getAttribute('href') || e.getAttribute('src') || e.getAttribute('srcset')))).forEach((h) => hrefs.add(h));
  // Lazy images below the fold only load once scrolled into view, so bring each into view first.
  for (const img of await page.$$('img[loading="lazy"]')) { await img.scrollIntoViewIfNeeded(); await page.waitForTimeout(40); }
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
  check(`images load ${u}`, broken.length === 0, broken.join(' '));
  const txt = await page.content();
  check(`no em dash ${u}`, !txt.includes('\u2014'));
  await page.addScriptTag({ content: axeSrc });
  const ax = await page.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'best-practice'] })).violations.map((v) => `${v.id}(${v.nodes.length})`));
  check(`axe ${u}`, ax.length === 0, ax.join(', '));
}
const internal = [...hrefs].filter((h) => h.startsWith('/') && !h.startsWith('//')).map((h) => h.split('#')[0]).filter(Boolean);
const bad = [];
for (const h of new Set(internal)) { const r = await fetch(base + h); if (r.status !== 200) bad.push(`${h} ${r.status}`); }
check('internal links and assets return 200', bad.length === 0, `${new Set(internal).size} checked ${bad.join(' ')}`);
const extLinks = [...hrefs].filter((h) => /^https?:/.test(h));
console.log(`External links (${extLinks.length}, not fetched):\n  ` + [...new Set(extLinks)].sort().join('\n  '));
// detail copy
await page.goto(base + '/t/mission-control/', { waitUntil: 'networkidle' });
await page.click('.codeh [data-copy="mission-control"]');
await page.waitForTimeout(150);
check('detail page copy prompt', (await page.evaluate(() => navigator.clipboard.readText())) === d.entries.find((e) => e.slug === 'mission-control').prompt);
// keyboard focus visible on a chip
await page.goto(base + '/', { waitUntil: 'networkidle' });
if (await page.locator('[data-more-cats]').isVisible()) await page.click('[data-more-cats]');
await page.focus('[data-filter="sales"]');
await page.keyboard.press('Enter');
check('chip works from keyboard', (await page.getAttribute('[data-filter="sales"]', 'aria-pressed')) === 'true');
const outline = await page.$eval('[data-filter="sales"]', (e) => getComputedStyle(e).outlineStyle);
check('focus ring on keyboard focus', outline !== 'none', outline);
await page.evaluate(() => navigator.clipboard.writeText(''));
await page.focus('#featured [data-copy="news-pulse"]');
const featOutline = await page.$eval('#featured [data-copy="news-pulse"]', (e) => getComputedStyle(e).outlineStyle);
const newsPulse = d.entries.find((e) => e.slug === 'news-pulse');
await page.keyboard.press('Enter');
await page.waitForTimeout(150);
check('featured copy works from keyboard', featOutline !== 'none' && (await page.evaluate(() => navigator.clipboard.readText())) === newsPulse.prompt && (await page.textContent('#featured [data-copy="news-pulse"]')) === 'Copied', featOutline);
check('no console or page errors', errors.length === 0, errors.join(' | '));
const AA_BANNER_URL = 'https://app.agentanalytics.sh/?onboarding=agent&utm_source=grokbotpages&utm_medium=referral&utm_campaign=analytics_page&utm_content=banner';
const aaCardUrl = (utm) => `https://app.agentanalytics.sh/?onboarding=agent&utm_source=grokbotpages&utm_medium=referral&utm_campaign=analytics_page&utm_content=${utm}`;
const dashPrompt = d.entries.find((e) => e.slug === 'site-analytics-dashboard').prompt;
function gridPages(cat) {
  const newestIsFeatured = FEATURED_SLUGS.includes(d.entries[0].slug);
  return d.entries.filter((e, i) => {
    if (!newestIsFeatured && i === 0) return false;
    if (cat === 'all') return true;
    return e.categories.some((c) => slugify(c) === cat);
  });
}
const promoLayout = (pg) => pg.evaluate(() => {
  const grid = document.querySelector('#templates .grid');
  const kids = [...grid.children].filter((el) => !el.hidden && (el.hasAttribute('data-cats') || el.hasAttribute('data-aa-promo')));
  const gaps = [];
  let run = 0;
  let promos = 0;
  for (const el of kids) {
    if (el.hasAttribute('data-aa-promo')) { gaps.push(run); run = 0; promos++; }
    else run++;
  }
  const banner = document.querySelector('.aa-banner .aa-go');
  const cardLink = document.querySelector('[data-aa-promo] .act a');
  const cards = [...document.querySelectorAll('#templates .grid [data-aa-promo]')].map((el) => {
    const start = el.querySelector('.act a');
    const title = el.querySelector('h3 a');
    return {
      id: el.getAttribute('data-aa-promo'),
      title: el.querySelector('h3').textContent,
      description: el.querySelector('.body > p').textContent,
      caption: el.querySelector('.aa-cap').textContent,
      copy: el.querySelector('[data-copy]') ? el.querySelector('[data-copy]').getAttribute('data-copy') : '',
      startHref: start ? start.getAttribute('href') : '',
      titleHref: title ? title.getAttribute('href') : '',
      startVariant: start ? start.getAttribute('data-variant') : '',
      titleVariant: title ? title.getAttribute('data-variant') : '',
      startTarget: start ? start.getAttribute('target') : '',
      titleTarget: title ? title.getAttribute('target') : '',
    };
  });
  return {
    gaps, tail: run, promos, cards,
    featured: document.querySelectorAll('#featured [data-aa-promo]').length,
    feat: document.querySelectorAll('article.feat [data-aa-promo]').length,
    status: document.getElementById('filter-status').textContent,
    allCount: document.querySelector('[data-filter="all"] b').textContent,
    bannerHref: banner ? banner.getAttribute('href') : '',
    bannerPos: banner ? banner.getAttribute('data-position') : '',
    bannerTrack: banner ? banner.getAttribute('data-track') : '',
    cardHref: cardLink ? cardLink.getAttribute('href') : '',
    cardTarget: cardLink ? cardLink.getAttribute('target') : '',
  };
});
function variantsMatch(cards) {
  if (!cards || cards.length === 0) return cards && cards.length === 0;
  return cards.every((card, i) => {
    const variant = promoVariant(i);
    return card.id === String(variant.id)
      && card.title === variant.title
      && card.description === variant.description
      && card.caption === '100k events / month free'
      && card.copy === 'site-analytics-dashboard'
      && card.startHref === aaCardUrl(variant.utm)
      && card.titleHref === aaCardUrl(variant.utm)
      && card.startVariant === variant.variant
      && card.titleVariant === variant.variant
      && card.startTarget === '_blank'
      && card.titleTarget === '_blank';
  });
}
function expectCadence(layout, count, step, label) {
  const spots = promoSlots(count, step);
  let prev = 0;
  const gaps = spots.map((s) => { const g = s - prev; prev = s; return g; });
  check(label, layout.promos === spots.length && layout.tail === count - prev && JSON.stringify(layout.gaps) === JSON.stringify(gaps) && layout.featured === 0 && layout.feat === 0, `promos ${layout.promos} gaps ${layout.gaps.join(',')} tail ${layout.tail} count ${count}`);
}
await page.click('[data-filter="all"]');
const desk = await promoLayout(page);
expectCadence(desk, gridPages('all').length, PROMO_STEP, 'promo every 15 Pages');
check('homepage promo variants cycle in order', variantsMatch(desk.cards) && desk.cards.length === promoSlots(gridPages('all').length, PROMO_STEP).length, JSON.stringify(desk.cards));
const placed = await page.evaluate(() => {
  const banner = document.querySelector('.aa-banner');
  const heroCta = document.querySelector('.hero .cta');
  const featured = document.querySelector('#featured');
  const br = banner.getBoundingClientRect();
  return {
    belowCta: br.top >= heroCta.getBoundingClientRect().bottom - 1,
    aboveFeatured: br.bottom <= featured.getBoundingClientRect().top + 1,
    height: Math.round(br.height),
    width: Math.round(br.width),
    featuredWidth: Math.round(document.querySelector('.pick-grid').getBoundingClientRect().width),
  };
});
check('banner sits under the hero buttons', placed.belowCta && placed.aboveFeatured && placed.height === 56 && Math.abs(placed.width - placed.featuredWidth) <= 2, JSON.stringify(placed));
check('banner and card use the start free UTM links', desk.bannerHref === AA_BANNER_URL && desk.bannerPos === 'banner' && desk.bannerTrack === 'outbound_clicked' && desk.cardHref === aaCardUrl('card-1') && desk.cardTarget === '_blank');
check('promo is outside the page count', desk.allCount === String(d.entries.length) && desk.status === `Showing all ${d.entries.length} Pages`);
await page.keyboard.press('Tab');
await page.evaluate(() => {
  document.querySelector('.aa-banner .aa-go').focus({ focusVisible: true });
});
const bannerOutline = await page.$eval('.aa-banner .aa-go', (e) => getComputedStyle(e).outlineStyle);
await page.evaluate(() => {
  document.querySelector('[data-aa-promo] .act a').focus({ focusVisible: true });
});
const cardOutline = await page.$eval('[data-aa-promo] .act a', (e) => getComputedStyle(e).outlineStyle);
await page.evaluate(() => {
  document.querySelector('[data-aa-promo] [data-copy]').focus({ focusVisible: true });
});
const promoOutline = await page.$eval('[data-aa-promo] [data-copy]', (e) => getComputedStyle(e).outlineStyle);
check('banner link and promo controls show a focus ring', bannerOutline !== 'none' && cardOutline !== 'none' && promoOutline !== 'none', `${bannerOutline} ${cardOutline} ${promoOutline}`);
await page.evaluate(() => navigator.clipboard.writeText(''));
await page.click('[data-aa-promo] [data-copy="site-analytics-dashboard"]');
await page.waitForTimeout(150);
check('promo copies the Site Analytics Dashboard prompt', (await page.evaluate(() => navigator.clipboard.readText())) === dashPrompt);
const shortCat = d.categories.find((c) => { const n = gridPages(c.slug).length; return n > 0 && n < PROMO_STEP; });
const longCat = d.categories.find((c) => gridPages(c.slug).length >= PROMO_STEP);
if (shortCat) {
  await page.click(`[data-filter="${shortCat.slug}"]`);
  const lay = await promoLayout(page);
  expectCadence(lay, gridPages(shortCat.slug).length, PROMO_STEP, `short list ${shortCat.slug} skips the promo`);
  check('short list count ignores the promo', lay.status === `Showing ${shortCat.count} ${shortCat.count === 1 ? 'Page' : 'Pages'} in ${shortCat.name}`);
}
if (longCat) {
  await page.click(`[data-filter="${longCat.slug}"]`);
  const longLay = await promoLayout(page);
  expectCadence(longLay, gridPages(longCat.slug).length, PROMO_STEP, `filtered ${longCat.slug} keeps the 15-card cadence`);
  check(`filtered ${longCat.slug} starts at variant 1`, variantsMatch(longLay.cards), JSON.stringify(longLay.cards));
}
await page.click('[data-filter="all"]');
const restored = await promoLayout(page);
expectCadence(restored, gridPages('all').length, PROMO_STEP, 'All restores every promo');
check('All restores the variant cycle', variantsMatch(restored.cards), JSON.stringify(restored.cards));
const promoMobile = await b.newContext({ viewport: { width: 390, height: 844 } });
const pm = await promoMobile.newPage();
const pmErrors = [];
pm.on('pageerror', (err) => pmErrors.push(String(err)));
await pm.goto(base + '/', { waitUntil: 'domcontentloaded' });
const mobileLay = await promoLayout(pm);
expectCadence(mobileLay, gridPages('all').length, PROMO_STEP, 'mobile promo uses the same 15-card cadence');
check('mobile promo uses the same variants', variantsMatch(mobileLay.cards), JSON.stringify(mobileLay.cards));
const mobileFit = await pm.evaluate(() => [...document.querySelectorAll('#templates .grid [data-aa-promo]')].map((el) => {
  const card = el.getBoundingClientRect();
  const title = el.querySelector('h3');
  const desc = el.querySelector('.body > p');
  const controls = [...el.querySelectorAll('.act a, .act button')];
  return {
    id: el.getAttribute('data-aa-promo'),
    title: title.textContent,
    wide: card.right > window.innerWidth + 1 || card.left < -1,
    titleClip: title.scrollWidth > title.clientWidth + 2 || title.scrollHeight > title.clientHeight + 2,
    descClip: desc.scrollWidth > desc.clientWidth + 2,
    controlClip: controls.some((node) => {
      const r = node.getBoundingClientRect();
      return r.right > card.right + 1 || r.left < card.left - 1 || r.width === 0;
    }),
  };
}));
check('mobile promo cards do not overflow', mobileFit.length === 4 && mobileFit.every((row) => !row.wide && !row.titleClip && !row.descClip && !row.controlClip), JSON.stringify(mobileFit));
const mobileBanner = await pm.evaluate(() => {
  const banner = document.querySelector('.aa-banner');
  const btn = banner.querySelector('.aa-go');
  const tag = banner.querySelector('.aa-copy span');
  const br = banner.getBoundingClientRect();
  const tr = btn.getBoundingClientRect();
  const tagBox = tag.getBoundingClientRect();
  return {
    btnInside: tr.top >= br.top - 1 && tr.bottom <= br.bottom + 1 && tr.right <= br.right + 1 && tr.left >= br.left - 1,
    tagVisible: tagBox.width > 0 && tag.scrollWidth <= tag.clientWidth + 2,
    height: Math.round(br.height),
  };
});
check('mobile banner stacks without clipping', mobileBanner.btnInside && mobileBanner.tagVisible && mobileBanner.height >= 56, JSON.stringify(mobileBanner));
check('mobile promo has no page errors', pmErrors.length === 0, pmErrors.join(' | '));
await promoMobile.close();
const noJs = await b.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
const nj = await noJs.newPage();
await nj.goto(base + '/', { waitUntil: 'domcontentloaded' });
const staticLay = await promoLayout(nj);
expectCadence(staticLay, gridPages('all').length, PROMO_STEP, 'server HTML renders every promo without JS');
check('server HTML includes every variant', variantsMatch(staticLay.cards), JSON.stringify(staticLay.cards));
await noJs.close();

// Primary domain: canonical, og:url, sitemap and robots point at grokbotpages.com, and no page
// mentions grokpages.com except the Agent Analytics project id in the tracker snippet.
const SITE = 'https://grokbotpages.com';
const dist = path.resolve(import.meta.dirname, '..', 'dist');
const meta = (html, re) => html.match(re)?.[1];
for (const u of ['/', ...d.entries.map((e) => `/t/${e.slug}/`)]) {
  const html = fs.readFileSync(path.join(dist, u, 'index.html'), 'utf8');
  const canon = meta(html, /<link rel="canonical" href="([^"]+)">/);
  const ogUrl = meta(html, /<meta property="og:url" content="([^"]+)">/);
  const ogImg = meta(html, /<meta property="og:image" content="([^"]+)">/);
  check(`canonical and og:url on ${SITE} ${u}`, canon === SITE + u && ogUrl === SITE + u && ogImg === SITE + '/og.png', `${canon} ${ogUrl}`);
  const title = meta(html, /<title>([^<]*)<\/title>/);
  const ogTitle = meta(html, /<meta property="og:title" content="([^"]*)">/);
  const twTitle = meta(html, /<meta name="twitter:title" content="([^"]*)">/);
  const desc = meta(html, /<meta name="description" content="([^"]*)">/);
  const ogDesc = meta(html, /<meta property="og:description" content="([^"]*)">/);
  const twDesc = meta(html, /<meta name="twitter:description" content="([^"]*)">/);
  check(`title and description tags match ${u}`, !!title && title === ogTitle && title === twTitle && !!desc && desc === ogDesc && desc === twDesc, title);
  if (u === '/') {
    const expectedDesc = homeDescription(d.entries.length);
    const h1 = meta(html, /<h1 id="hero-h">([\s\S]*?)<\/h1>/);
    check('home title is the Grok Bot Pages brand line', title === HOME_TITLE, title);
    check('home description length', desc === expectedDesc && desc.length <= 160 && desc.length >= 140 && desc.length <= 155 && !desc.includes('\u2014') && desc.includes(String(d.entries.length)) && desc.includes('Grok Bot Pages'), `${desc.length} chars`);
    const ogAlt = meta(html, /<meta property="og:image:alt" content="([^"]*)">/);
    const twImg = meta(html, /<meta name="twitter:image" content="([^"]*)">/);
    check('home h1 includes Grok Bot Pages', h1 === HOME_H1_HTML && h1.includes('Grok Bot Pages') && h1.startsWith('Copy a '), h1);
    check('home og image alt matches the hero', ogAlt === OG_IMAGE_ALT && !ogAlt.includes('\u2014') && twImg === SITE + '/og.png', ogAlt);
  }
  const stray = html.replaceAll('data-project="grokpages.com"', '').match(/grokpages\.com/g);
  check(`no grokpages.com mention ${u}`, !stray, stray ? `${stray.length} found` : '');
}
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const wantLocs = ['/', '/llms.txt', '/prompts.json', ...d.entries.map((e) => `/t/${e.slug}/`)].map((u) => SITE + u);
check('sitemap lists every page on grokbotpages.com', JSON.stringify(locs) === JSON.stringify(wantLocs), `${locs.length} urls`);
check('robots.txt Sitemap line on grokbotpages.com', fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${SITE}/sitemap.xml`));
const nf = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
const nfTitles = [...nf.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => m[1]);
const nfOgTitle = nf.match(/<meta property="og:title" content="([^"]*)">/)?.[1];
const nfTwTitle = nf.match(/<meta name="twitter:title" content="([^"]*)">/)?.[1];
check('404 title on grokbotpages.com', nfTitles.length === 1 && nfTitles[0] === 'Page not found | grokbotpages.com' && nfOgTitle === nfTitles[0] && nfTwTitle === nfTitles[0] && nf.includes('<title>Page not found | grokbotpages.com</title>'));
const dashboardTitleWant = {
  'mission-control': 'Mission Control: Grok Bot Dashboard Template and Prompt',
  'jarvis-hud': 'Jarvis HUD: Grok Bot Dashboard Template and Prompt',
  'morning-brief': 'Morning brief: Grok Bot Dashboard Template and Prompt',
};
check('dashboard template slugs are the three audited pages', JSON.stringify(DASHBOARD_TEMPLATE_SLUGS) === JSON.stringify(Object.keys(dashboardTitleWant)) && DASHBOARD_TEMPLATE_SLUGS.every((slug) => d.entries.some((e) => e.slug === slug)));
for (const [slug, want] of Object.entries(dashboardTitleWant)) {
  const html = fs.readFileSync(path.join(dist, 't', slug, 'index.html'), 'utf8');
  const title = meta(html, /<title>([^<]*)<\/title>/);
  const ogTitle = meta(html, /<meta property="og:title" content="([^"]*)">/);
  const twTitle = meta(html, /<meta name="twitter:title" content="([^"]*)">/);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let ldName = '';
  try { ldName = JSON.parse(ld[1]).name; } catch { ldName = ''; }
  const entry = d.entries.find((e) => e.slug === slug);
  check(
    `dashboard template title ${slug}`,
    title === want && ogTitle === want && twTitle === want && html.includes(`<title>${want}</title>`) && !title.includes('\u2014') && !title.includes('\u2013') && ldName === entry.title,
    title,
  );
}
const otherTemplate = d.entries.find((e) => !DASHBOARD_TEMPLATE_SLUGS.includes(e.slug));
const otherHtml = fs.readFileSync(path.join(dist, 't', otherTemplate.slug, 'index.html'), 'utf8');
const otherTitle = meta(otherHtml, /<title>([^<]*)<\/title>/);
const otherWant = `${otherTemplate.title}: Grok Bot Page template | grokbotpages.com`.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
check('non-dashboard template title stays the Page template pattern', otherTitle === otherWant && otherHtml.includes(`<title>${otherWant}</title>`), otherTitle);
const nfCards = [...nf.matchAll(/<li class="card"[\s\S]*?<\/li>/g)].map((m) => m[0]);
const nfData = JSON.parse(nf.match(/<script type="application\/json" id="site-data">([\s\S]*?)<\/script>/)[1]);
const nfCardProblems = [];
if (!nf.includes("That Page isn't here. Start with one of these.")) nfCardProblems.push('lead');
if (!nf.includes('<a class="btn pri" href="/">Browse templates</a>')) nfCardProblems.push('home link');
if (nf.includes('\u2014')) nfCardProblems.push('em dash');
if (nfCards.length !== NOT_FOUND_FEATURED.length) nfCardProblems.push('count ' + nfCards.length);
NOT_FOUND_FEATURED.forEach((slug, i) => {
  const card = nfCards[i] || '';
  const entry = d.entries.find((e) => e.slug === slug);
  const open = card.match(/<a href="[^"]+" class="btn pri sm"[^>]*>/)?.[0] || '';
  const copy = card.match(/<button type="button" class="btn sm"[^>]*>/)?.[0] || '';
  const view = card.match(/<a class="btn ghost sm"[^>]*>View/)?.[0] || '';
  if (!card.includes(`data-page-slug="${slug}"`) || !open.includes('data-track="template_opened"') || !open.includes('data-position="404"') || !open.includes('data-source="404"') || !open.includes(`data-page-slug="${slug}"`)) nfCardProblems.push('open ' + slug);
  if (!copy.includes(`data-copy="${slug}"`) || !copy.includes('data-track="prompt_copied"') || !copy.includes('data-position="404"') || !copy.includes('data-source="404"') || !copy.includes(`data-page-slug="${slug}"`)) nfCardProblems.push('copy ' + slug);
  if (!view.includes(`href="/t/${slug}/"`)) nfCardProblems.push('view ' + slug);
  if (!card.includes('Open live Page') || !card.includes('Copy prompt')) nfCardProblems.push('labels ' + slug);
  if (nfData.prompts?.[slug] !== entry?.prompt) nfCardProblems.push('prompt data ' + slug);
});
check('404 renders the three featured cards', nfCardProblems.length === 0, nfCardProblems.join(' | '));

function walkFiles(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}
function hrefsOf(text) {
  return [...text.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]);
}
function isSlugPlaceholder(href) {
  const pathOnly = href.replace(/^https?:\/\/(?:www\.)?grokbotpages\.com/i, '').split(/[?#]/)[0];
  return pathOnly === '/t/slug' || pathOnly === '/t/slug/';
}
const distFiles = walkFiles(dist);
const slashProblems = [];
const slugHrefs = [];
let templateRefs = 0;
for (const f of distFiles) {
  const rel = path.relative(dist, f);
  const text = fs.readFileSync(f, 'utf8');
  if (rel !== '_redirects' && text.includes('/t/slug')) slashProblems.push(`${rel} contains /t/slug`);
  for (const href of hrefsOf(text)) {
    if (isSlugPlaceholder(href)) slugHrefs.push(`${rel} ${href}`);
    let pathPart = href.split(/[?#]/)[0];
    if (/^https?:\/\//i.test(href)) {
      if (!href.startsWith(`${SITE}/`)) {
        if (/grokbotpages\.com/i.test(href)) slashProblems.push(`${rel} bad origin ${href}`);
        continue;
      }
      pathPart = href.slice(SITE.length).split(/[?#]/)[0];
    }
    if (!pathPart.startsWith('/t/')) continue;
    templateRefs++;
    const ok = /^\/t\/[a-z0-9-]+\/$/.test(pathPart) || /^\/t\/[a-z0-9-]+\/prompt\.md$/.test(pathPart);
    if (!ok) slashProblems.push(`${rel} ${href}`);
  }
  if (/\.(html|xml|txt|json|md)$/.test(f)) {
    for (const m of text.matchAll(/https?:\/\/[^\s"'<>]*grokbotpages\.com[^\s"'<>]*/g)) {
      const url = m[0];
      if (!url.startsWith(`${SITE}/`) && url !== SITE) slashProblems.push(`${rel} bad url ${url}`);
      const pathPart = url.slice(SITE.length).split(/[?#]/)[0];
      if (pathPart.startsWith('/t/') && !/^\/t\/[a-z0-9-]+\/$/.test(pathPart) && !/^\/t\/[a-z0-9-]+\/prompt\.md$/.test(pathPart)) {
        slashProblems.push(`${rel} template url ${url}`);
      }
    }
  }
}
const readmeLinks = [...fs.readFileSync(path.resolve(import.meta.dirname, '../../README.md'), 'utf8').matchAll(/https:\/\/grokbotpages\.com\/t\/([^)\s]+)/g)];
const readmeBad = readmeLinks.filter((m) => !m[1].endsWith('/') || m[1].startsWith('slug'));
check('template urls use https://grokbotpages.com and a trailing slash', slashProblems.length === 0 && readmeBad.length === 0 && templateRefs > d.entries.length, `${templateRefs} template refs, ${readmeLinks.length} readme links${slashProblems.length ? ' ' + slashProblems.slice(0, 8).join(' | ') : ''}${readmeBad.length ? ' readme ' + readmeBad.map((m) => m[0]).join(' ') : ''}`);
check('build output has no href to /t/slug/', slugHrefs.length === 0, slugHrefs.join(' '));
const redirectLines = fs.readFileSync(path.join(dist, '_redirects'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
check('301 from /t/slug and /t/slug/ to the homepage', redirectLines.includes('/t/slug/ https://grokbotpages.com/ 301') && redirectLines.includes('/t/slug https://grokbotpages.com/ 301'), redirectLines.join(' | '));
for (const doc of ['README.md', 'CONTRIBUTING.md']) {
  const text = fs.readFileSync(path.resolve(import.meta.dirname, '../../', doc), 'utf8');
  check(`${doc} does not link /t/slug/`, !text.includes('/t/slug'));
}

const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
const llmsMiss = d.entries.filter((e) => {
  const pageUrl = `${SITE}/t/${e.slug}/`;
  return !llms.includes(e.title) || !llms.includes(e.description) || !llms.includes(pageUrl) || !llms.includes(`${pageUrl}prompt.md`);
});
check('llms.txt lists every page', llms.startsWith('# grokbotpages.com\n') && !llms.includes('\u2014') && llms.includes(`${SITE}/llms-full.txt`) && llmsMiss.length === 0, llmsMiss.map((e) => e.slug).join(' '));
const llmsFullPath = path.join(dist, 'llms-full.txt');
const llmsFullExists = fs.existsSync(llmsFullPath);
const llmsFull = llmsFullExists ? fs.readFileSync(llmsFullPath, 'utf8') : '';
const llmsFullMiss = d.entries.filter((e) => {
  const pageUrl = `${SITE}/t/${e.slug}/`;
  return !llmsFull.includes(e.title) || !llmsFull.includes(pageUrl) || !llmsFull.includes(e.url) || !llmsFull.includes(`${pageUrl}prompt.md`) || !llmsFull.includes(e.description) || !llmsFull.includes(e.prompt) || !llmsFull.includes(`Category: ${e.categories[0]}`);
});
const llmsFullHead = llmsFull.split('\n').slice(0, 6).join('\n');
const llmsFullLabels = [...llmsFull.matchAll(/^(Category|Credit|Detail|Live Page|Prompt|Description|Routine prompt):/gm)].map((m) => m[0]).join('\n');
check(
  'llms-full.txt lists every page with prompt text',
  llmsFullExists && llmsFull.startsWith('# grokbotpages.com\n') && llmsFullMiss.length === 0 && !llmsFullHead.includes('\u2014') && !llmsFullHead.includes('\u2013') && !llmsFullLabels.includes('\u2014') && !llmsFullLabels.includes('\u2013'),
  llmsFullMiss.map((e) => e.slug).join(' '),
);
const promptRows = JSON.parse(fs.readFileSync(path.join(dist, 'prompts.json'), 'utf8'));
const promptKeys = ['slug', 'title', 'category', 'description', 'url', 'prompt', 'routine_prompt'];
const promptBad = [];
if (!Array.isArray(promptRows) || promptRows.length !== d.entries.length) promptBad.push('length');
for (const e of d.entries) {
  const row = Array.isArray(promptRows) ? promptRows.find((p) => p.slug === e.slug) : null;
  if (!row) { promptBad.push('missing ' + e.slug); continue; }
  const keys = Object.keys(row);
  if (keys.length !== promptKeys.length || !promptKeys.every((k) => keys.includes(k))) promptBad.push('keys ' + e.slug);
  if (row.title !== e.title || row.category !== e.categories[0] || row.description !== e.description || row.url !== `${SITE}/t/${e.slug}/` || row.prompt !== e.prompt) promptBad.push('fields ' + e.slug);
  if (row.routine_prompt !== (e.routine || null)) promptBad.push('routine ' + e.slug);
}
check('prompts.json shape', promptBad.length === 0, promptBad.join(' '));
const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
function ldScripts(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}
function ldNodes(html) {
  const nodes = [];
  for (const raw of ldScripts(html)) {
    const data = JSON.parse(raw);
    if (Array.isArray(data)) nodes.push(...data);
    else if (Array.isArray(data['@graph'])) nodes.push(...data['@graph']);
    else nodes.push(data);
  }
  return nodes;
}
const homeLdProblems = [];
let homeLdNodes = [];
try { homeLdNodes = ldNodes(homeHtml); } catch (err) { homeLdProblems.push('parse'); }
const homeOrg = homeLdNodes.find((n) => n['@type'] === 'Organization');
const homeSite = homeLdNodes.find((n) => n['@type'] === 'WebSite');
const homeList = homeLdNodes.find((n) => n['@type'] === 'ItemList');
if (!homeOrg || !homeOrg['@id'] || homeOrg.url !== `${SITE}/`) homeLdProblems.push('organization');
if (!homeSite || !homeSite.publisher || homeSite.publisher['@id'] !== homeOrg?.['@id'] || homeSite.url !== `${SITE}/`) homeLdProblems.push('website');
if (!homeList || homeList.numberOfItems !== d.entries.length || !Array.isArray(homeList.itemListElement) || homeList.itemListElement.length !== d.entries.length) homeLdProblems.push('itemlist count');
else {
  d.entries.forEach((e, i) => {
    const item = homeList.itemListElement[i];
    if (!item || item.position !== i + 1 || item.name !== e.title || item.url !== `${SITE}/t/${e.slug}/` || item.description !== e.description) homeLdProblems.push(e.slug);
  });
}
check('home JSON-LD has Organization, WebSite, and ItemList', homeLdProblems.length === 0 && homeLdNodes.filter((n) => n['@type'] === 'Organization').length === 1 && homeLdNodes.filter((n) => n['@type'] === 'WebSite').length === 1 && homeLdNodes.filter((n) => n['@type'] === 'ItemList').length === 1, homeLdProblems.join(' '));
const siteData = JSON.parse(homeHtml.match(/<script type="application\/json" id="site-data">([\s\S]*?)<\/script>/)[1]);
check('home publishes the readme entry template', siteData.entry === d.entry && siteData.snippet === d.snippet && siteData.entry.startsWith('- [Title](public page link)') && siteData.entry.includes('Routine prompt (optional)') && !siteData.entry.includes('\u2014'));
const featHtml = homeHtml.split('id="featured"')[1]?.split('id="templates"')[0] || '';
const featBad = [];
if (!homeHtml.includes('id="featured"') || !featHtml.includes('Featured Pages') || !featHtml.includes('View a Page, or copy its prompt.')) featBad.push('section');
if ((featHtml.match(/data-location="home_featured"/g) || []).length !== FEATURED_SLUGS.length) featBad.push('location count');
for (const slug of FEATURED_SLUGS) {
  if (!featHtml.includes(`href="/t/${slug}/"`)) featBad.push('open ' + slug);
  if (!featHtml.includes(`data-copy="${slug}"`) || !featHtml.includes('data-track="prompt_copied"')) featBad.push('copy ' + slug);
  if (!featHtml.includes(`/shots/${slug}.webp`)) featBad.push('shot ' + slug);
}
check('featured section markup', featBad.length === 0 && FEATURED_SLUGS.every((slug) => d.entries.some((e) => e.slug === slug)), featBad.join(' '));
const bannerUrl = AA_BANNER_URL.replaceAll('&', '&amp;');
const promoBad = [];
const bannerAt = homeHtml.indexOf('class="aa-banner"');
const featuredAt = homeHtml.indexOf('id="featured"');
const ctaAt = homeHtml.indexOf('Get your Page listed');
if (bannerAt < 0 || !(ctaAt < bannerAt && bannerAt < featuredAt)) promoBad.push('placement');
if (!homeHtml.includes(`href="${bannerUrl}"`) || !homeHtml.includes('data-position="banner"') || !homeHtml.includes('Your analytics, as a Page your agent keeps fresh')) promoBad.push('banner');
if (homeHtml.slice(Math.max(bannerAt, 0), featuredAt).includes('data-variant') || homeHtml.slice(Math.max(bannerAt, 0), featuredAt).includes('utm_content=card')) promoBad.push('banner variant');
if (!homeHtml.includes('100k events / month free') || !homeHtml.includes('/shots/site-analytics-dashboard.webp') || !homeHtml.includes('/aa-logo.png')) promoBad.push('card contents');
if (homeHtml.includes('id="analytics-page"') || homeHtml.includes('hero-more') || homeHtml.includes('cat-note') || homeHtml.includes('one of the best uses') || homeHtml.includes('keeps the numbers fresh') || homeHtml.includes('utm_content=card"') || homeHtml.includes('utm_content=card&')) promoBad.push('old copy');
if (!homeHtml.includes('Recommended for dashboard data')) promoBad.push('footer');
const bannerHtml = homeHtml.slice(Math.max(bannerAt, 0), featuredAt);
if (bannerHtml.includes('\u2014') || bannerHtml.includes('\u2013') || bannerHtml.includes('!')) promoBad.push('punctuation');
function listItems(html) {
  const items = [];
  let from = 0;
  while (from < html.length) {
    const start = html.indexOf('<li', from);
    if (start === -1) break;
    const end = html.indexOf('</li>', start);
    if (end === -1) break;
    items.push(html.slice(start, end + 5));
    from = end + 5;
  }
  return items;
}
const gridHtml = homeHtml.split('<ul class="grid">')[1]?.split('</ul>')[0] || '';
const gridItems = listItems(gridHtml);
let templateCards = 0;
const promoAt = [];
for (const item of gridItems) {
  if (item.includes('data-aa-promo')) promoAt.push({ after: templateCards, html: item });
  else if (item.includes('data-cats')) templateCards++;
  else promoBad.push('unknown grid item');
}
const wantSpots = promoSlots(templateCards, PROMO_STEP);
if (templateCards !== gridPages('all').length) promoBad.push('grid count ' + templateCards);
if (promoAt.length !== wantSpots.length) promoBad.push('promo count ' + promoAt.length);
if (templateCards >= 45 && templateCards < 60 && JSON.stringify(wantSpots) !== '[15,30,45]') promoBad.push('spots ' + wantSpots.join(','));
wantSpots.forEach((spot, i) => {
  const variant = promoVariant(i);
  const html = promoAt[i]?.html || '';
  const url = aaCardUrl(variant.utm).replaceAll('&', '&amp;');
  if (promoAt[i]?.after !== spot) promoBad.push('pos ' + (promoAt[i]?.after ?? 'missing'));
  if (!html.includes(`data-aa-promo="${variant.id}"`) || !html.includes(variant.title) || !html.includes(variant.description)) promoBad.push('copy ' + variant.id);
  if (!html.includes('100k events / month free') || !html.includes('data-copy="site-analytics-dashboard"') || !html.includes('data-position="promo"')) promoBad.push('controls ' + variant.id);
  const copyTag = html.match(/<button[^>]*data-copy="site-analytics-dashboard"[^>]*>/)?.[0] || '';
  if (copyTag.includes('data-variant')) promoBad.push('copy variant ' + variant.id);
  const links = [...html.matchAll(/<a [^>]*>/g)].map((m) => m[0]);
  if (links.length !== 2 || links.some((a) => !a.includes(`href="${url}"`) || !a.includes(`data-variant="${variant.variant}"`) || !a.includes('data-position="promo"'))) promoBad.push('links ' + variant.utm);
  if (html.includes('\u2014') || html.includes('\u2013') || html.includes('!')) promoBad.push('punct ' + variant.id);
});
for (const variant of PROMO_VARIANTS) {
  const chunk = homeHtml.split(`id="aa-promo-${variant.id}"`)[1]?.split('</template>')[0] || '';
  if (!chunk.includes(`data-aa-promo="${variant.id}"`) || !chunk.includes(variant.title) || !chunk.includes(variant.description) || !chunk.includes(`utm_content=${variant.utm}`) || !chunk.includes(`data-variant="${variant.variant}"`)) promoBad.push('template ' + variant.id);
}
const catalog = `${llms}\n${JSON.stringify(promptRows)}\n${sitemap}`;
for (const variant of PROMO_VARIANTS) {
  if (d.entries.some((e) => e.title === variant.title || e.description === variant.description)) promoBad.push('catalog title ' + variant.id);
  if (catalog.includes(variant.title) || catalog.includes(variant.description) || catalog.includes('app.agentanalytics.sh') || catalog.includes('aa-promo') || catalog.includes(variant.utm)) promoBad.push('catalog files ' + variant.id);
}
for (const file of ['404.html', ...d.entries.map((e) => `t/${e.slug}/index.html`)]) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  if (html.includes('aa-banner') || html.includes('data-aa-promo') || html.includes('app.agentanalytics.sh')) promoBad.push('leak ' + file);
}
check('analytics banner and card', promoBad.length === 0, promoBad.join(' '));
check('promo slot math', JSON.stringify(promoSlots(14)) === '[]' && JSON.stringify(promoSlots(15)) === '[15]' && JSON.stringify(promoSlots(16)) === '[15]' && JSON.stringify(promoSlots(30)) === '[15,30]' && JSON.stringify(promoSlots(45)) === '[15,30,45]' && JSON.stringify(promoSlots(53)) === '[15,30,45]' && JSON.stringify(promoSlots(54)) === '[15,30,45]' && JSON.stringify(promoSlots(60)) === '[15,30,45,60]' && promoVariant(0).id === 1 && promoVariant(1).id === 2 && promoVariant(2).id === 3 && promoVariant(3).id === 1 && promoVariant(3).utm === 'card-1');
const pitched = d.entries.filter((e) => /Agent Analytics/.test(e.description)).map((e) => e.slug);
const pitchBad = [];
if (JSON.stringify(pitched) !== JSON.stringify(['site-analytics-dashboard'])) pitchBad.push('slugs ' + pitched.join(','));
for (const slug of ['site-analytics-dashboard', 'cheapest-power-hours', 'ship-velocity']) {
  const html = fs.readFileSync(path.join(dist, 't', slug, 'index.html'), 'utf8');
  const has = html.includes('class="aa"');
  if ((slug === 'site-analytics-dashboard') !== has) pitchBad.push(slug + (has ? ' has line' : ' missing line'));
  if (slug === 'site-analytics-dashboard' && !html.includes('recommended for dashboard data')) pitchBad.push('copy');
  if (slug !== 'site-analytics-dashboard' && html.includes('class="aa"')) pitchBad.push(slug + ' false line');
  if (html.includes('rebuild this Page from your')) pitchBad.push(slug + ' old note');
}
const nfHtml = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
if (!nfHtml.includes('Recommended for dashboard data') || nfHtml.includes('keeps the numbers fresh')) pitchBad.push('404 footer');
check('analytics credit line only on Agent Analytics pages', pitchBad.length === 0, pitchBad.join(' '));
function ldNames(node) {
  return [].concat(node.author || [], node.creator || []).map((p) => (p && typeof p === 'object' ? p.name : p)).filter(Boolean);
}
for (const e of d.entries) {
  const problems = [];
  const html = fs.readFileSync(path.join(dist, 't', e.slug, 'index.html'), 'utf8');
  if ((html.match(/id="prompt"/g) || []).length !== 1) problems.push('id=prompt');
  if ((html.match(/id="routine-prompt"/g) || []).length !== (e.routine ? 1 : 0)) problems.push('routine id');
  if (!html.includes('<link rel="alternate" type="text/markdown" href="prompt.md">')) problems.push('alternate');
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ld) problems.push('json-ld missing');
  else {
    try {
      const data = JSON.parse(ld[1]);
      const creditName = (e.by[0] || e.pageBy || {}).name;
      const ok = data['@context'] === 'https://schema.org' && data['@type'] === 'CreativeWork' && data.name === e.title && data.description === e.description && data.url === `${SITE}/t/${e.slug}/` && data.text === e.prompt && (!creditName || ldNames(data).includes(creditName));
      if (!ok) problems.push('json-ld fields');
    } catch (err) { problems.push('json-ld parse'); }
  }
  const mdPath = path.join(dist, 't', e.slug, 'prompt.md');
  if (!fs.existsSync(mdPath)) problems.push('prompt.md missing');
  else {
    const md = fs.readFileSync(mdPath, 'utf8');
    if (!md.startsWith(`# ${e.title}\n`)) problems.push('title');
    if (!md.includes(`${SITE}/t/${e.slug}/`)) problems.push('source');
    if (!md.includes(e.prompt)) problems.push('prompt body');
    if (e.routine) {
      if (!md.includes('## Routine prompt\n') || !md.includes(e.routine)) problems.push('routine section');
    } else if (md.includes('## Routine prompt')) problems.push('unexpected routine');
    if (md.includes('\u2014')) problems.push('em dash');
  }
  check(`agent prompt ${e.slug}`, problems.length === 0, problems.join(', '));
}
for (const e of d.entries) {
  const problems = [];
  const html = fs.readFileSync(path.join(dist, 't', e.slug, 'index.html'), 'utf8');
  let nodes = [];
  try { nodes = ldNodes(html); } catch (err) { problems.push('json-ld parse'); }
  const types = nodes.map((n) => n['@type']);
  const work = nodes.filter((n) => n['@type'] === 'CreativeWork');
  const crumbs = nodes.filter((n) => n['@type'] === 'BreadcrumbList');
  if (work.length !== 1) problems.push('CreativeWork count ' + work.length);
  if (crumbs.length !== 1) problems.push('BreadcrumbList count ' + crumbs.length);
  if (new Set(types).size !== types.length) problems.push('duplicate types');
  if (work[0] && (work[0].name !== e.title || work[0].description !== e.description || work[0].url !== `${SITE}/t/${e.slug}/` || work[0].text !== e.prompt)) problems.push('CreativeWork fields');
  const items = crumbs[0]?.itemListElement;
  if (!Array.isArray(items) || items.length !== 2) problems.push('breadcrumb length');
  else {
    if (items[0].position !== 1 || items[0].name !== 'Home' || items[0].item !== `${SITE}/`) problems.push('breadcrumb home');
    if (items[1].position !== 2 || items[1].name !== e.title || items[1].item !== `${SITE}/t/${e.slug}/`) problems.push('breadcrumb template');
  }
  check(`detail JSON-LD ${e.slug}`, problems.length === 0, problems.join(', '));
}
const readmeText = fs.readFileSync(path.resolve(import.meta.dirname, '../../README.md'), 'utf8');
const listingCredit = (slug) => {
  const lines = readmeText.split('\n');
  const at = lines.findIndex((l) => l.includes(`/t/${slug}/`));
  let i = at;
  while (i >= 0 && !lines[i].startsWith('- [')) i--;
  return i >= 0 ? lines[i] : '';
};
const statusUrlsIn = (text) => [...text.matchAll(/https:\/\/(?:www\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+/gi)].map((m) => m[0]);
const inspiredStatus = (text) => text.match(/Inspired by \[[^\]]+\]\((https:\/\/(?:www\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+)\)/i)?.[1] || '';
const inspiredProblems = [];
let inspiredShown = 0;
let inspiredAbsent = 0;
for (const e of d.entries) {
  const credit = listingCredit(e.slug);
  const creditStatuses = statusUrlsIn(credit);
  const sourceUrl = inspiredStatus(credit);
  const html = fs.readFileSync(path.join(dist, 't', e.slug, 'index.html'), 'utf8');
  const inspiredBlock = html.match(/<p class="inspired">[\s\S]*?<\/p>/)?.[0] || '';
  const creditSection = html.match(/<section class="box"><h2>Credit<\/h2>[\s\S]*?<\/section>/)?.[0] || '';
  const h1At = html.indexOf('<h1>');
  const inspiredAt = html.indexOf('<p class="inspired">');
  const descAt = html.indexOf('<div class="dtop">') >= 0 ? html.indexOf('<p>', html.indexOf('<h1>')) : -1;
  let work = null;
  try { work = ldNodes(html).find((n) => n['@type'] === 'CreativeWork'); } catch { work = null; }
  if (creditStatuses.length) {
    inspiredShown++;
    const wantUrl = sourceUrl || creditStatuses[0];
    if (!inspiredBlock) inspiredProblems.push(e.slug + ' missing top line');
    if (!inspiredBlock.includes('Inspired by ')) inspiredProblems.push(e.slug + ' missing Inspired by');
    if (!inspiredBlock.includes(`href="${wantUrl}"`)) inspiredProblems.push(e.slug + ' url');
    if (!inspiredBlock.includes('rel="noopener"') || !inspiredBlock.includes('target="_blank"')) inspiredProblems.push(e.slug + ' link attrs');
    if (!/@[A-Za-z0-9_]+/.test(inspiredBlock.replace(/<[^>]+>/g, ''))) inspiredProblems.push(e.slug + ' handle');
    if (inspiredAt < 0 || h1At < 0 || inspiredAt < h1At || inspiredAt > html.indexOf('<h2>Credit</h2>') || (descAt >= 0 && inspiredAt > descAt)) inspiredProblems.push(e.slug + ' not near top');
    if (!creditSection.includes('Inspired by ')) inspiredProblems.push(e.slug + ' bottom credit');
    if (!work || work.isBasedOn !== wantUrl) inspiredProblems.push(e.slug + ' json-ld');
    if (e.inspiration?.url !== wantUrl) inspiredProblems.push(e.slug + ' parsed url');
    if (inspiredBlock.includes('\u2014') || inspiredBlock.includes('\u2013')) inspiredProblems.push(e.slug + ' dash');
  } else {
    inspiredAbsent++;
    if (inspiredBlock || html.includes('class="inspired"')) inspiredProblems.push(e.slug + ' unexpected top line');
    if (work && work.isBasedOn) inspiredProblems.push(e.slug + ' unexpected json-ld');
    if (e.inspiration) inspiredProblems.push(e.slug + ' unexpected parsed inspiration');
  }
}
check('inspired listings render the X post credit near the top', inspiredProblems.length === 0 && inspiredShown > 0 && inspiredAbsent > 0, `${inspiredShown} with source, ${inspiredAbsent} without ${inspiredProblems.join(' | ')}`);
const traderHtml = fs.readFileSync(path.join(dist, 't', 'trader-social-sentiment-tracker-example', 'index.html'), 'utf8');
const traderTop = traderHtml.match(/<p class="inspired">[\s\S]*?<\/p>/)?.[0] || '';
check(
  'trader listing inspired line names Stoic Trader and links the post',
  traderTop.includes('Inspired by Stoic Trader (@StoicTA)') && traderTop.includes('href="https://x.com/StoicTA/status/2137978024519950590"') && traderTop.includes('rel="noopener"') && traderHtml.indexOf('class="inspired"') < traderHtml.indexOf('<h2>Prompt</h2>'),
  traderTop,
);

const mdRes = await fetch(base + '/t/mission-control/prompt.md');
check('prompt.md is served as markdown', mdRes.status === 200 && (mdRes.headers.get('content-type') || '').includes('markdown'));
const promptsRes = await fetch(base + '/prompts.json');
check('prompts.json is served', promptsRes.status === 200 && (promptsRes.headers.get('content-type') || '').includes('json'));

// Agent Analytics wiring. The tracker request is aborted so a test stub is not replaced
// by the localhost dev logger, and so the no-global case stays empty.
const SNIPPET = '<script async src="https://api.agentanalytics.sh/tracker.js" data-project="grokpages.com" data-token="aat_7a16c5a08900e1aa55e2d7a97f26167b063a0d5d73a4477c"></script>';
const POS = {
  template_opened: ['featured', 'grid', 'detail_top', 'caption', 'links_box', '404'],
  prompt_copied: ['card', 'detail_top', 'prompt_block', 'home_featured', '404', 'promo'],
  snippet_copied: ['section_button', 'code_header'],
  entry_snippet_copied: ['section_button', 'code_header'],
  outbound_clicked: ['header', 'footer', 'credit', 'links_box', 'how_to', 'banner', 'promo'],
};
const entryBySlug = Object.fromEntries(d.entries.map((e) => [e.slug, e]));
const catSlugs = new Set(d.categories.map((c) => c.slug));
const siblingsOf = (e) => d.entries.filter((o) => o.slug !== e.slug && o.categories.some((c) => e.categories.includes(c)));
const readTracks = (pg) => pg.$$eval('[data-track]', (els) => els.map((el) => ({
  event: el.getAttribute('data-track'),
  href: el.getAttribute('href'),
  page_slug: el.getAttribute('data-page-slug'),
  position: el.getAttribute('data-position'),
  location: el.getAttribute('data-location'),
  category: el.getAttribute('data-category'),
  source: el.getAttribute('data-source'),
  target: el.getAttribute('data-target'),
  target_url: el.getAttribute('data-target-url'),
  target_type: el.getAttribute('data-target-type'),
  target_slug: el.getAttribute('data-target-slug'),
  copy: el.getAttribute('data-copy'),
  filter: el.getAttribute('data-filter'),
  snippet: el.getAttribute('data-snippet'),
  instructions: el.getAttribute('data-instructions'),
})));
const aaEvents = (pg) => pg.evaluate(() => window.__aaEvents.slice());
async function expectEvents(pg, expected, label) {
  const got = await aaEvents(pg);
  const ok = got.length === expected.length && expected.every((exp, i) => {
    const g = got[i];
    if (!g || g.name !== exp.name) return false;
    const keys = Object.keys(exp.props).sort();
    const gotKeys = Object.keys(g.props).sort();
    return keys.join(',') === gotKeys.join(',') && keys.every((k) => g.props[k] === exp.props[k]);
  });
  check(label, ok, JSON.stringify(got));
}
const clearAa = (pg) => pg.evaluate(() => { window.__aaEvents = []; });
const fire = (pg, selector) => pg.evaluate((sel) => {
  const el = document.querySelector(sel);
  el.addEventListener('click', (e) => e.preventDefault(), { capture: true });
  el.click();
}, selector);

const paths = ['/', ...d.entries.map((e) => `/t/${e.slug}/`), '/404.html'];
const seen = { positions: new Set(), types: new Set(), targets: new Set(), sources: new Set(), pageUrls: new Set() };
for (const pathName of paths) {
  const raw = await (await fetch(base + pathName)).text();
  check(`snippet once ${pathName}`, raw.split(SNIPPET).length - 1 === 1 && !raw.includes('aa.set'));
  if (pathName === '/' || pathName === '/404.html') {
    const appAt = raw.indexOf('<script type="module" src="/assets/app.js"></script>');
    check(`app.js is not blocked on the tracker ${pathName}`, appAt !== -1 && appAt < raw.indexOf(SNIPPET));
  }
  await page.goto(base + pathName, { waitUntil: 'domcontentloaded' });
  const tracks = await readTracks(page);
  const bare = await page.$$eval('a[href]', (els) => els.filter((a) => /^https?:/i.test(a.getAttribute('href') || '') && !a.getAttribute('data-track')).map((a) => a.getAttribute('href')));
  const problems = [];
  if (bare.length) problems.push('untracked ' + bare.join(' '));
  const detailSlug = pathName.startsWith('/t/') ? pathName.split('/')[2] : '';
  for (const t of tracks) {
    if (t.event === 'category_filtered') {
      seen.sources.add(t.source);
      if (!['click', 'link'].includes(t.source)) problems.push('bad source ' + t.source);
      if (t.source === 'click' && (t.category !== t.filter || (t.category !== 'all' && !catSlugs.has(t.category)))) problems.push('chip ' + t.category);
      if (t.source === 'link' && (!catSlugs.has(t.category) || t.href !== `/#c=${t.category}`)) problems.push('tag ' + t.category);
    } else if (t.event === 'template_opened') {
      seen.positions.add('template_opened:' + t.position);
      const entry = entryBySlug[t.page_slug];
      if (!POS.template_opened.includes(t.position) || !entry || t.href !== entry.url) problems.push('template ' + t.position + ' ' + t.page_slug);
      if (!entry || t.category !== slugify(entry.categories[0])) problems.push('template category ' + t.page_slug + ' ' + t.category);
      if (t.position === '404' && (pathName !== '/404.html' || t.source !== '404')) problems.push('template 404 source ' + t.page_slug + ' ' + t.source);
      if (t.position !== '404' && t.source) problems.push('template source ' + t.position + ' ' + t.source);
    } else if (t.event === 'prompt_copied') {
      seen.positions.add('prompt_copied:' + t.position);
      const entry = entryBySlug[t.page_slug];
      if (!POS.prompt_copied.includes(t.position) || t.copy !== t.page_slug || !entry) problems.push('prompt ' + t.position);
      if (!entry || t.category !== slugify(entry.categories[0])) problems.push('prompt category ' + t.page_slug + ' ' + t.category);
      if (t.position === 'home_featured' && t.location !== 'home_featured') problems.push('home featured location');
      if (t.position !== 'home_featured' && t.location) problems.push('unexpected location ' + t.location);
      if (t.position === '404' && (pathName !== '/404.html' || t.source !== '404')) problems.push('prompt 404 source ' + t.page_slug + ' ' + t.source);
      if (t.position !== '404' && t.source) problems.push('prompt source ' + t.position + ' ' + t.source);
    } else if (t.event === 'snippet_copied') {
      seen.positions.add('snippet_copied:' + t.position);
      if (!POS.snippet_copied.includes(t.position) || t.copy !== 'snippet' || t.page_slug || t.snippet) problems.push('snippet ' + t.position);
    } else if (t.event === 'entry_snippet_copied') {
      seen.positions.add('entry_snippet_copied:' + t.position);
      if (!POS.entry_snippet_copied.includes(t.position) || t.copy !== 'entry' || t.snippet !== 'readme_entry' || t.page_slug || t.instructions) problems.push('entry ' + t.position);
    } else if (t.event === 'listing_instructions_viewed') {
      if (t.instructions !== 'pull_request_steps' || t.href || t.snippet || t.page_slug) problems.push('instructions ' + t.instructions);
    } else if (t.event === 'get_listed_clicked') {
      seen.targets.add(t.target);
      const hrefOk = t.target === 'open_pr' ? (t.href || '').endsWith('/edit/main/README.md') : t.target === 'contributing' && (t.href || '').endsWith('/blob/main/CONTRIBUTING.md');
      if (!hrefOk || t.snippet || t.instructions) problems.push('get_listed ' + t.target + ' ' + t.href);
    } else if (t.event === 'outbound_clicked') {
      seen.positions.add('outbound_clicked:' + t.position);
      seen.types.add(t.target_type);
      if (t.target_type === 'page') seen.pageUrls.add(t.href);
      if (!POS.outbound_clicked.includes(t.position) || !['repo', 'page', 'other'].includes(t.target_type)) problems.push('outbound enum ' + t.position + ' ' + t.target_type);
      if (t.target_url !== t.href || t.target_type !== targetType(t.href)) problems.push('outbound ' + t.href + ' typed ' + t.target_type);
      if (d.entries.some((e) => e.url === t.href)) problems.push('live page marked outbound ' + t.href);
    } else if (t.event === 'related_clicked') {
      if (t.page_slug !== detailSlug || !entryBySlug[t.target_slug] || t.target_slug === t.page_slug || t.href !== `/t/${t.target_slug}/`) problems.push('related ' + t.page_slug + ' -> ' + t.target_slug);
    } else problems.push('unknown event ' + t.event);
  }
  if (pathName === '/') {
    const chips = tracks.filter((t) => t.event === 'category_filtered' && t.source === 'click');
    if (chips.length !== d.categories.length + 1) problems.push('chip count ' + chips.length);
    if (!chips.some((t) => t.category === 'all')) problems.push('missing all chip');
    const featured = tracks.filter((t) => t.event === 'template_opened' && t.position === 'featured');
    const expectFeat = !FEATURED_SLUGS.includes(d.entries[0].slug);
    if (expectFeat ? (featured.length !== 1 || featured[0].page_slug !== d.entries[0].slug) : featured.length !== 0) problems.push('featured');
    const grid = tracks.filter((t) => t.event === 'template_opened' && t.position === 'grid');
    if (grid.length !== (expectFeat ? d.entries.length - 1 : d.entries.length)) problems.push('grid ' + grid.length);
    if (tracks.filter((t) => t.event === 'prompt_copied' && t.position === 'card').length !== d.entries.length) problems.push('card copies');
    const picks = tracks.filter((t) => t.event === 'prompt_copied' && t.position === 'home_featured');
    if (picks.length !== FEATURED_SLUGS.length || !FEATURED_SLUGS.every((slug) => picks.some((t) => t.page_slug === slug && t.location === 'home_featured'))) problems.push('home featured ' + picks.map((t) => t.page_slug).join(','));
    if (!tracks.some((t) => t.event === 'snippet_copied' && t.position === 'section_button')) problems.push('section_button');
    if (!tracks.some((t) => t.event === 'snippet_copied' && t.position === 'code_header')) problems.push('code_header');
    if (!tracks.some((t) => t.event === 'entry_snippet_copied' && t.position === 'section_button' && t.snippet === 'readme_entry')) problems.push('entry section_button');
    if (!tracks.some((t) => t.event === 'entry_snippet_copied' && t.position === 'code_header' && t.snippet === 'readme_entry')) problems.push('entry code_header');
    if (tracks.filter((t) => t.event === 'listing_instructions_viewed').length !== 1) problems.push('instructions');
    if (tracks.filter((t) => t.event === 'get_listed_clicked' && t.target === 'open_pr').length !== 1) problems.push('open_pr');
    if (tracks.filter((t) => t.event === 'get_listed_clicked' && t.target === 'contributing').length !== 2) problems.push('contributing count');
    const editor = tracks.find((t) => t.event === 'get_listed_clicked' && t.target === 'open_pr');
    if (!editor || editor.href !== `${d.repo}/edit/main/README.md`) problems.push('editor href ' + editor?.href);
    const editorLabel = await page.evaluate(() => {
      const a = document.querySelector('.glb a[data-target="open_pr"]');
      const clone = a.cloneNode(true);
      clone.querySelectorAll('.sr-only').forEach((n) => n.remove());
      return { visible: clone.textContent.trim(), full: a.textContent.replace(/\s+/g, ' ').trim() };
    });
    if (editorLabel.visible !== 'Edit README on GitHub') problems.push('editor label ' + editorLabel.visible);
    if (!editorLabel.full.includes('Submitting the pull request happens on GitHub')) problems.push('editor caveat');
  } else if (detailSlug) {
    for (const position of ['detail_top', 'caption', 'links_box']) {
      const n = tracks.filter((t) => t.event === 'template_opened' && t.position === position && t.page_slug === detailSlug).length;
      if (n !== 1) problems.push(position + ' ' + n);
    }
    for (const position of ['detail_top', 'prompt_block']) {
      if (!tracks.some((t) => t.event === 'prompt_copied' && t.position === position && t.page_slug === detailSlug)) problems.push('copy ' + position);
    }
    const related = tracks.filter((t) => t.event === 'related_clicked');
    if (related.length !== siblingsOf(entryBySlug[detailSlug]).length) problems.push('related count ' + related.length);
    if (tracks.some((t) => t.event === 'snippet_copied' || t.event === 'entry_snippet_copied' || t.event === 'listing_instructions_viewed' || t.position === 'featured' || t.position === 'grid' || t.position === 'card' || t.position === 'home_featured' || t.position === 'banner' || t.position === 'promo')) problems.push('detail has home-only track');
  } else {
    const opened = tracks.filter((t) => t.event === 'template_opened');
    const copied = tracks.filter((t) => t.event === 'prompt_copied');
    if (opened.length !== NOT_FOUND_FEATURED.length || copied.length !== NOT_FOUND_FEATURED.length) problems.push(`404 cards ${opened.length}/${copied.length}`);
    NOT_FOUND_FEATURED.forEach((slug, i) => {
      if (opened[i]?.page_slug !== slug || opened[i]?.position !== '404' || opened[i]?.source !== '404') problems.push('open ' + slug);
      if (copied[i]?.page_slug !== slug || copied[i]?.position !== '404' || copied[i]?.source !== '404') problems.push('copy ' + slug);
    });
    if (tracks.some((t) => ['snippet_copied', 'entry_snippet_copied', 'listing_instructions_viewed', 'related_clicked'].includes(t.event))) problems.push('404 has home-only events');
    if (tracks.some((t) => ['featured', 'grid', 'card', 'home_featured', 'banner', 'promo'].includes(t.position))) problems.push('404 uses a home position');
  }
  check(`data-track wiring ${pathName}`, problems.length === 0, problems.join(' | '));
}
const expectFeat = !FEATURED_SLUGS.includes(d.entries[0].slug);
const needPos = [expectFeat && 'template_opened:featured', 'template_opened:grid', 'template_opened:detail_top', 'template_opened:caption', 'template_opened:links_box', 'template_opened:404', 'prompt_copied:card', 'prompt_copied:detail_top', 'prompt_copied:prompt_block', 'prompt_copied:home_featured', 'prompt_copied:404', 'prompt_copied:promo', 'snippet_copied:section_button', 'snippet_copied:code_header', 'entry_snippet_copied:section_button', 'entry_snippet_copied:code_header', 'outbound_clicked:header', 'outbound_clicked:footer', 'outbound_clicked:credit', 'outbound_clicked:links_box', 'outbound_clicked:how_to', 'outbound_clicked:banner', 'outbound_clicked:promo'].filter(Boolean);
check('every position is used', needPos.every((p) => seen.positions.has(p)), [...seen.positions].sort().join(' '));
// A cited original Grok Page is type page. The listed example URL stays template_opened, so it is not an outbound page.
const allowedOutbound = new Set(['repo', 'page', 'other']);
check('outbound target types and get-listed targets', seen.types.has('repo') && seen.types.has('other') && [...seen.types].every((t) => allowedOutbound.has(t)) && ['open_pr', 'contributing'].every((t) => seen.targets.has(t)) && ['click', 'link'].every((s) => seen.sources.has(s)));
const ORIGINAL_PAGE = 'https://tidy-meadow-cmmjbf.pages.grok.bot';
const mentions = entryBySlug['mentions-and-app-rank'];
const mentionsHtml = fs.readFileSync(path.join(dist, 't', 'mentions-and-app-rank', 'index.html'), 'utf8');
const anchors = (html, href) => {
  const needle = `<a href="${href}"`;
  const out = [];
  let from = 0;
  while (from < html.length) {
    const at = html.indexOf(needle, from);
    if (at === -1) break;
    const end = html.indexOf('>', at);
    if (end === -1) break;
    out.push(html.slice(at, end + 1));
    from = end + 1;
  }
  return out;
};
const originalAnchors = anchors(mentionsHtml, ORIGINAL_PAGE);
const listedAnchors = mentions ? anchors(mentionsHtml, mentions.url) : [];
check('original grok page stays an outbound page credit',
  !!mentions &&
  mentions.url === 'https://mentions-and-app-rank-example-jsfv.pages.grok.bot/' &&
  targetType(ORIGINAL_PAGE) === 'page' &&
  targetType(mentions.url) === 'page' &&
  seen.pageUrls.has(ORIGINAL_PAGE) &&
  !seen.pageUrls.has(mentions.url) &&
  mentions.inspired?.source?.url === 'https://x.com/CarolinaDill/status/2118072659632115822' &&
  mentions.inspired.handles.some((h) => h.url === 'https://x.com/CarolinaDill') &&
  mentions.inspired.handles.some((h) => h.url === ORIGINAL_PAGE) &&
  mentions.pageBy?.name === 'Awesome Grok Bot Pages' &&
  originalAnchors.length > 0 &&
  originalAnchors.every((a) => a.includes('data-track="outbound_clicked"') && a.includes('data-target-type="page"') && a.includes('data-position="credit"')) &&
  listedAnchors.length > 0 &&
  listedAnchors.every((a) => a.includes('data-track="template_opened"') && !a.includes('outbound_clicked')) &&
  mentionsHtml.includes('Carolina Dill') &&
  mentionsHtml.includes('@CarolinaDill') &&
  mentionsHtml.includes('Awesome Grok Bot Pages') &&
  !mentionsHtml.includes('pending.invalid'));
const OFFICE_PAGE = 'https://escritorio-das-frutinhas-fix7.pages.grok.bot/';
const office = entryBySlug['agent-office'];
const officeHtml = fs.readFileSync(path.join(dist, 't', 'agent-office', 'index.html'), 'utf8');
const officeOriginal = anchors(officeHtml, OFFICE_PAGE);
const officeListed = office ? anchors(officeHtml, office.url) : [];
check('agent office original page stays an outbound page credit',
  !!office &&
  office.url === 'https://agent-office-example-h2a2.pages.grok.bot/' &&
  targetType(OFFICE_PAGE) === 'page' &&
  targetType(office.url) === 'page' &&
  seen.pageUrls.has(OFFICE_PAGE) &&
  !seen.pageUrls.has(office.url) &&
  office.inspired?.source?.url === 'https://x.com/ofilipeflores/status/2116360547767644433' &&
  office.inspired.handles.some((h) => h.url === 'https://x.com/ofilipeflores') &&
  office.inspired.handles.some((h) => h.url === OFFICE_PAGE) &&
  office.pageBy?.name === 'Awesome Grok Bot Pages' &&
  officeOriginal.length > 0 &&
  officeOriginal.every((a) => a.includes('data-track="outbound_clicked"') && a.includes('data-target-type="page"') && a.includes('data-position="credit"')) &&
  officeListed.length > 0 &&
  officeListed.every((a) => a.includes('data-track="template_opened"') && !a.includes('outbound_clicked')) &&
  officeHtml.includes('Filipe Flores') &&
  officeHtml.includes('@ofilipeflores') &&
  officeHtml.includes('Escritório das Frutinhas') &&
  officeHtml.includes('Awesome Grok Bot Pages') &&
  !officeHtml.includes('pending.invalid'));
const typeCases = [
  [d.repo, 'repo'],
  [d.repo + '#listing-rules', 'repo'],
  [d.repo + '/edit/main/README.md', 'repo'],
  ['https://x.ai/bot', 'other'],
  ['https://agentanalytics.sh', 'other'],
  ['https://docs.agentanalytics.sh/installation/', 'other'],
  ['https://www.youtube.com/watch?v=UClMrBShiYc', 'other'],
  ['https://youtu.be/Nk242TnA7-8', 'other'],
  ['https://x.com/AlexFinn/status/2115612249826148795', 'other'],
  ['https://mission-control-example-sgmr.pages.grok.bot/', 'page'],
  ['https://bot-org-chart-example-ujfc.pages.grok.bot/', 'page'],
  ['https://tidy-meadow-cmmjbf.pages.grok.bot', 'page'],
  ['https://mentions-and-app-rank-example-jsfv.pages.grok.bot/', 'page'],
  ['https://escritorio-das-frutinhas-fix7.pages.grok.bot/', 'page'],
  ['https://agent-office-example-h2a2.pages.grok.bot/', 'page'],
];
const typeMiss = typeCases.filter(([url, kind]) => targetType(url) !== kind).map(([url, kind]) => `${url} expected ${kind} got ${targetType(url)}`);
check('targetType is repo, grok page, or other', typeMiss.length === 0, typeMiss.join(' | '));

const barePage = await ctx.newPage();
const bareErrors = [];
barePage.on('pageerror', (e) => bareErrors.push(e.message));
await barePage.route('https://api.agentanalytics.sh/**', (route) => route.abort());
await barePage.goto(base + '/', { waitUntil: 'domcontentloaded' });
const some = d.categories.find((c) => c.count > 0);
await barePage.click(`[data-filter="${some.slug}"] b`);
await barePage.click('.gl .glb [data-copy="snippet"]');
await barePage.waitForTimeout(150);
check('handler no-ops without the AA global', bareErrors.length === 0 && (await barePage.evaluate(() => window.aa)) == null && (await barePage.getAttribute(`[data-filter="${some.slug}"]`, 'aria-pressed')) === 'true' && (await barePage.textContent('.gl .glb [data-copy="snippet"]')) === 'Copied');
await barePage.evaluate(() => { window.aa = {}; });
await barePage.click('[data-filter="all"]');
check('handler ignores aa without track', bareErrors.length === 0 && (await barePage.getAttribute('[data-filter="all"]', 'aria-pressed')) === 'true');
await barePage.evaluate(() => { window.aa = { track: () => { throw new Error('tracker failed'); } }; });
await barePage.click(`[data-filter="${some.slug}"]`);
check('throwing tracker does not break the page', bareErrors.length === 0 && (await barePage.getAttribute(`[data-filter="${some.slug}"]`, 'aria-pressed')) === 'true');
await barePage.close();

const ap = await ctx.newPage();
await ap.route('https://api.agentanalytics.sh/**', (route) => route.abort());
await ap.addInitScript(() => {
  window.__aaEvents = [];
  window.aa = { track: (name, props) => { window.__aaEvents.push({ name, props }); } };
});
await ap.goto(base + `/#c=${some.slug}`, { waitUntil: 'domcontentloaded' });
await expectEvents(ap, [{ name: 'category_filtered', props: { category: some.slug, results_count: some.count, source: 'link' } }], 'landing #c= fires category_filtered source link');
await clearAa(ap);
await ap.click('[data-filter="all"]');
await expectEvents(ap, [{ name: 'category_filtered', props: { category: 'all', results_count: d.entries.length, source: 'click' } }], 'All chip fires category_filtered source click');
await clearAa(ap);
for (const variant of PROMO_VARIANTS) {
  await fire(ap, `[data-aa-promo="${variant.id}"] .act a`);
  await expectEvents(ap, [{ name: 'outbound_clicked', props: { target_url: aaCardUrl(variant.utm), target_type: 'other', position: 'promo', variant: variant.variant } }], `promo ${variant.variant} start free records the variant`);
  await clearAa(ap);
  await fire(ap, `[data-aa-promo="${variant.id}"] h3 a`);
  await expectEvents(ap, [{ name: 'outbound_clicked', props: { target_url: aaCardUrl(variant.utm), target_type: 'other', position: 'promo', variant: variant.variant } }], `promo ${variant.variant} title records the variant`);
  await clearAa(ap);
}
// A DOM click, not Playwright's click: Playwright follows the hash without firing hashchange.
await ap.evaluate((slug) => document.querySelector(`a.tag[data-category="${slug}"]`).click(), some.slug);
await expectEvents(ap, [{ name: 'category_filtered', props: { category: some.slug, results_count: some.count, source: 'link' } }], 'category tag fires one source=link event');
await clearAa(ap);
const empty = d.categories.find((c) => c.count === 0);
if (await ap.locator('[data-more-cats]').isVisible()) await ap.click('[data-more-cats]');
await ap.click(`[data-filter="${empty.slug}"] b`);
await expectEvents(ap, [{ name: 'category_filtered', props: { category: empty.slug, results_count: 0, source: 'click' } }], 'chip click fires category_filtered with results_count');
await ap.click('[data-filter="all"]');
await clearAa(ap);
if (expectFeat) {
  await fire(ap, 'article.feat a[data-track="template_opened"]');
  await expectEvents(ap, [{ name: 'template_opened', props: { page_slug: d.entries[0].slug, position: 'featured', category: cat(d.entries[0]) } }], 'featured open fires template_opened only');
  await clearAa(ap);
  await ap.click(`article.feat [data-copy="${d.entries[0].slug}"]`);
  await ap.waitForTimeout(150);
  await expectEvents(ap, [{ name: 'prompt_copied', props: { page_slug: d.entries[0].slug, position: 'card', category: cat(d.entries[0]), success: true } }], 'card copy fires one prompt_copied after success');
} else {
  const slug = d.entries[0].slug;
  await fire(ap, `.grid [data-cats] a[data-track="template_opened"][data-page-slug="${slug}"]`);
  await expectEvents(ap, [{ name: 'template_opened', props: { page_slug: slug, position: 'grid', category: cat(d.entries[0]) } }], 'grid open fires template_opened only');
  await clearAa(ap);
  await ap.click(`.grid [data-copy="${slug}"]`);
  await ap.waitForTimeout(150);
  await expectEvents(ap, [{ name: 'prompt_copied', props: { page_slug: slug, position: 'card', category: cat(d.entries[0]), success: true } }], 'card copy fires one prompt_copied after success');
}
await clearAa(ap);
const featuredEntry = d.entries.find((e) => e.slug === 'mission-control-two-lists');
await ap.click('#featured [data-copy="mission-control-two-lists"]');
await ap.waitForTimeout(150);
await expectEvents(ap, [{ name: 'prompt_copied', props: { page_slug: 'mission-control-two-lists', position: 'home_featured', location: 'home_featured', category: cat(featuredEntry), success: true } }], 'featured home copy fires prompt_copied with location');
await clearAa(ap);
await ap.click('.gl .glb [data-copy="snippet"]');
await ap.waitForTimeout(150);
await expectEvents(ap, [{ name: 'snippet_copied', props: { position: 'section_button', success: true } }], 'section snippet copy fires snippet_copied');
await clearAa(ap);
await ap.click('.gl .glb [data-copy="entry"]');
await ap.waitForTimeout(180);
await expectEvents(ap, [{ name: 'entry_snippet_copied', props: { schema_version: 1, snippet: 'readme_entry', position: 'section_button', success: true } }], 'section entry copy fires entry_snippet_copied once');
check('entry event carries no template or personal text', !(await aaEvents(ap)).some((ev) => JSON.stringify(ev).includes('public page link') || JSON.stringify(ev).includes('github.com/handle')));
await clearAa(ap);
await ap.click('.gl-codes [data-copy="entry"]');
await ap.waitForTimeout(180);
await expectEvents(ap, [{ name: 'entry_snippet_copied', props: { schema_version: 1, snippet: 'readme_entry', position: 'code_header', success: true } }], 'code header entry copy fires entry_snippet_copied once');
await clearAa(ap);
await ap.focus('#pr-steps summary');
await ap.keyboard.press('Enter');
await ap.waitForTimeout(50);
const prFocus = await ap.$eval('#pr-steps summary', (e) => ({ outline: getComputedStyle(e).outlineStyle, visible: e.matches(':focus-visible'), active: document.activeElement === e }));
await expectEvents(ap, [{ name: 'listing_instructions_viewed', props: { schema_version: 1, instructions: 'pull_request_steps' } }], 'opening instructions fires listing_instructions_viewed once');
check('instructions summary keeps a focus ring', prFocus.outline !== 'none' && prFocus.visible && prFocus.active, JSON.stringify(prFocus));
await clearAa(ap);
await ap.click('#pr-steps summary');
await ap.waitForTimeout(50);
await expectEvents(ap, [], 'closing instructions fires nothing');
await ap.click('#pr-steps summary');
await ap.waitForTimeout(50);
await expectEvents(ap, [], 'opening instructions again fires nothing');
await clearAa(ap);
await fire(ap, '.glb a[data-target="open_pr"]');
await expectEvents(ap, [{ name: 'get_listed_clicked', props: { target: 'open_pr' } }], 'README editor fires get_listed_clicked target open_pr only');
await clearAa(ap);
await fire(ap, '.glb a[data-target="contributing"]');
await expectEvents(ap, [{ name: 'get_listed_clicked', props: { target: 'contributing' } }], 'contributing guide fires get_listed_clicked target contributing only');
await clearAa(ap);
await ap.waitForFunction(() => document.querySelector('.gl-codes [data-copy="entry"]').textContent === 'Copy');
await ap.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('no')) } });
  document.execCommand = () => false;
});
await ap.click('.gl-codes [data-copy="entry"]');
await ap.waitForTimeout(180);
await expectEvents(ap, [{ name: 'entry_snippet_copied', props: { schema_version: 1, snippet: 'readme_entry', position: 'code_header', success: false } }], 'failed entry copy fires entry_snippet_copied success false');
check('failed entry copy asks for the keyboard', (await ap.textContent('.gl-codes [data-copy="entry"]')) === 'Press Ctrl+C');
check('failed entry copy is announced', (await ap.textContent('#live')) === 'Copy failed. Select the text and copy it manually.');
await clearAa(ap);
await fire(ap, 'header a[data-track="outbound_clicked"]');
const headerHref = await ap.getAttribute('header a[data-track="outbound_clicked"]', 'href');
await expectEvents(ap, [{ name: 'outbound_clicked', props: { target_url: headerHref, target_type: targetType(headerHref), position: 'header' } }], 'header external link fires outbound_clicked only');
const withRelated = d.entries.find((e) => siblingsOf(e).length > 0);
const detailEntry = withRelated || d.entries[0];
if (!detailEntry) {
  console.log('SKIP  related link fires related_clicked only  the list has no entries');
} else {
  await ap.goto(base + `/t/${detailEntry.slug}/`, { waitUntil: 'domcontentloaded' });
  await clearAa(ap);
  if (withRelated) {
    await fire(ap, 'a.rel');
    await expectEvents(ap, [{ name: 'related_clicked', props: { page_slug: withRelated.slug, target_slug: siblingsOf(withRelated)[0].slug } }], 'related link fires related_clicked only');
  } else {
    console.log('SKIP  related link fires related_clicked only  no entry shares a category with another, so there is no related link');
  }
  await clearAa(ap);
  await fire(ap, 'figure figcaption a[data-track="template_opened"]');
  await expectEvents(ap, [{ name: 'template_opened', props: { page_slug: detailEntry.slug, position: 'caption', category: cat(detailEntry) } }], 'caption open fires template_opened only');
  await clearAa(ap);
  await ap.evaluate(() => {
    window.__aaEvents = [];
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('no')) } });
    document.execCommand = () => false;
  });
  await ap.click('.codeh [data-copy]');
  await ap.waitForTimeout(150);
  await expectEvents(ap, [{ name: 'prompt_copied', props: { page_slug: detailEntry.slug, position: 'prompt_block', category: cat(detailEntry), success: false } }], 'failed copy fires prompt_copied success false');
}
await ap.close();

const nfPage = await ctx.newPage();
await nfPage.route('https://api.agentanalytics.sh/**', (route) => route.abort());
await nfPage.addInitScript(() => {
  window.__aaEvents = [];
  window.aa = { track: (name, props) => { window.__aaEvents.push({ name, props }); } };
});
const nfNav = await nfPage.goto(base + '/t/does-not-exist/', { waitUntil: 'domcontentloaded' });
check('missing path keeps HTTP 404', nfNav.status() === 404);
check('404 document title is unchanged', (await nfPage.title()) === 'Page not found | grokbotpages.com');
const nfDom = await nfPage.evaluate(() => ({
  cards: document.querySelectorAll('.nf .card').length,
  app: !!document.querySelector('script[src="/assets/app.js"]'),
  tracker: !!document.querySelector('script[src*="agentanalytics.sh/tracker.js"]'),
}));
check('404 shows three cards and loads click tracking', nfDom.cards === NOT_FOUND_FEATURED.length && nfDom.app && nfDom.tracker, JSON.stringify(nfDom));
await clearAa(nfPage);
await fire(nfPage, 'header a[data-track="outbound_clicked"]');
const nfHeaderHref = await nfPage.getAttribute('header a[data-track="outbound_clicked"]', 'href');
await expectEvents(nfPage, [{ name: 'outbound_clicked', props: { target_url: nfHeaderHref, target_type: targetType(nfHeaderHref), position: 'header' } }], '404 header link fires outbound_clicked');
for (const slug of NOT_FOUND_FEATURED) {
  const entry = d.entries.find((e) => e.slug === slug);
  await clearAa(nfPage);
  await fire(nfPage, `.nf a[data-track="template_opened"][data-page-slug="${slug}"]`);
  await expectEvents(nfPage, [{ name: 'template_opened', props: { page_slug: slug, position: '404', category: cat(entry), source: '404' } }], `404 open ${slug} fires template_opened position and source 404`);
  await clearAa(nfPage);
  await nfPage.evaluate(() => navigator.clipboard.writeText(''));
  await nfPage.click(`.nf [data-copy="${slug}"]`);
  await nfPage.waitForTimeout(150);
  const nfClip = await nfPage.evaluate(() => navigator.clipboard.readText());
  check(`404 copy prompt ${slug}`, nfClip === entry.prompt, `${nfClip.length} chars`);
  await expectEvents(nfPage, [{ name: 'prompt_copied', props: { page_slug: slug, position: '404', category: cat(entry), source: '404', success: true } }], `404 copy ${slug} fires prompt_copied position and source 404`);
}
await nfPage.close();

const utmPage = await ctx.newPage();
await utmPage.route('https://api.agentanalytics.sh/**', (route) => route.abort());
await utmPage.addInitScript(() => {
  window.__aaEvents = [];
  window.aa = { track: (name, props) => { window.__aaEvents.push({ name, props }); } };
});
await utmPage.goto(base + '/?utm_source=x&utm_campaign=test', { waitUntil: 'domcontentloaded' });
await utmPage.click('.gl .glb [data-copy="entry"]');
await utmPage.waitForTimeout(180);
await utmPage.click('#pr-steps summary');
await utmPage.waitForTimeout(50);
await utmPage.evaluate(() => {
  const a = document.querySelector('.glb a[data-target="open_pr"]');
  a.addEventListener('click', (e) => e.preventDefault(), true);
  a.click();
});
const contribEvents = await aaEvents(utmPage);
const entryEv = contribEvents.find((ev) => ev.name === 'entry_snippet_copied');
const viewEv = contribEvents.find((ev) => ev.name === 'listing_instructions_viewed');
const prEv = contribEvents.find((ev) => ev.name === 'get_listed_clicked');
check('utm session does not attach utm to contributor events', !!entryEv && entryEv.props.schema_version === 1 && entryEv.props.success === true && entryEv.props.utm_source === undefined && entryEv.props.utm_campaign === undefined && !!viewEv && viewEv.props.schema_version === 1 && viewEv.props.instructions === 'pull_request_steps' && viewEv.props.utm_source === undefined && !!prEv && Object.keys(prEv.props).join(',') === 'target' && prEv.props.target === 'open_pr', JSON.stringify(contribEvents));
await utmPage.click('#featured a.btn.pri[href="/t/news-pulse/"]');
await utmPage.waitForURL(/\/t\/news-pulse\/$/);
await utmPage.click('.codeh [data-copy="news-pulse"]');
await utmPage.waitForTimeout(150);
await utmPage.evaluate(() => {
  const a = document.querySelector('.dtop a[data-track="template_opened"]');
  a.addEventListener('click', (e) => e.preventDefault(), true);
  a.click();
});
const utmEvents = await aaEvents(utmPage);
const newsEntry = d.entries.find((e) => e.slug === 'news-pulse');
const copiedEv = utmEvents.find((ev) => ev.name === 'prompt_copied');
const openedEv = utmEvents.find((ev) => ev.name === 'template_opened');
check('utm survives navigation onto prompt_copied', !!copiedEv && copiedEv.props.utm_source === 'x' && copiedEv.props.utm_campaign === 'test' && copiedEv.props.category === cat(newsEntry) && copiedEv.props.page_slug === 'news-pulse' && copiedEv.props.success === true, JSON.stringify(copiedEv));
check('utm survives navigation onto template_opened', !!openedEv && openedEv.props.utm_source === 'x' && openedEv.props.utm_campaign === 'test' && openedEv.props.category === cat(newsEntry) && openedEv.props.page_slug === 'news-pulse' && openedEv.props.position === 'detail_top', JSON.stringify(openedEv));
await utmPage.close();

// Tracker download held open: landing and clicks queue, then flush in order when aa.track appears.
const qp = await ctx.newPage();
let releaseHold;
const hold = new Promise((resolve) => { releaseHold = resolve; });
await qp.route('https://api.agentanalytics.sh/**', async (route) => { await hold; await route.abort(); });
await qp.addInitScript(() => { window.__aaEvents = []; });
await qp.goto(base + `/#c=${some.slug}`, { waitUntil: 'domcontentloaded' });
await qp.evaluate(() => { for (var i = 0; i < 40; i++) document.querySelector('[data-filter="all"]').click(); });
check('events wait while the tracker is still loading', (await aaEvents(qp)).length === 0 && (await qp.evaluate(() => window.aa)) == null);
await qp.evaluate(() => { window.aa = { track: (name, props) => { window.__aaEvents.push({ name, props }); } }; });
await qp.waitForTimeout(400);
const flushed = await aaEvents(qp);
check('queued landing flushes before later clicks', flushed.length === 32 && flushed[0].name === 'category_filtered' && flushed[0].props.source === 'link' && flushed[0].props.category === some.slug && flushed[0].props.results_count === some.count && flushed[1].props.source === 'click' && flushed[1].props.category === 'all' && flushed[1].props.results_count === d.entries.length && flushed.every((ev, i) => i === 0 || (ev.props.source === 'click' && ev.props.category === 'all')));
releaseHold();
await qp.close();

const loadAll = async (pg) => { await pg.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); }); };
if (shotDir) {
  fs.mkdirSync(shotDir, { recursive: true });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await loadAll(page);
  await page.screenshot({ path: path.join(shotDir, 'home-desktop-full.png'), fullPage: true });
  await page.click('[data-filter="agent-orchestration"]');
  await page.screenshot({ path: path.join(shotDir, 'home-desktop-filtered.png'), fullPage: true });
  await page.goto(base + '/t/mission-control/', { waitUntil: 'networkidle' });
  await loadAll(page);
  await page.screenshot({ path: path.join(shotDir, 'detail-mission-control-desktop.png'), fullPage: true });
  const m = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  await mp.goto(base + '/', { waitUntil: 'networkidle' });
  await loadAll(mp);
  await mp.screenshot({ path: path.join(shotDir, 'home-mobile.png') });
  await mp.screenshot({ path: path.join(shotDir, 'home-mobile-full.png'), fullPage: true });
  await mp.goto(base + '/t/mission-control/', { waitUntil: 'networkidle' });
  await loadAll(mp);
  await mp.screenshot({ path: path.join(shotDir, 'detail-mission-control-mobile.png'), fullPage: true });
  const overflow = await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  check('mobile detail has no horizontal overflow', !overflow);
  await mp.goto(base + '/', { waitUntil: 'networkidle' });
  check('mobile home has no horizontal overflow', !(await mp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)));
  await m.close();
  console.log('Screenshots in', shotDir);
}
const mNav = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mNavPage = await mNav.newPage();
await mNavPage.goto(base + '/', { waitUntil: 'networkidle' });
const navAt390 = await mNavPage.evaluate(() => {
  const want = ['Templates', 'Get listed'];
  const nav = document.querySelector('.site-header nav');
  const found = want.map((label) => [...nav.querySelectorAll('a')].find((a) => a.textContent.trim() === label));
  const box = found.map((a) => {
    if (!a) return null;
    const s = getComputedStyle(a);
    const r = a.getBoundingClientRect();
    return { t: a.textContent.trim(), display: s.display, w: Math.round(r.width), h: Math.round(r.height), left: Math.round(r.left), right: Math.round(r.right) };
  });
  const vw = document.documentElement.clientWidth;
  const ok = box.every((a) => a && a.display !== 'none' && a.w > 8 && a.h > 8 && a.h <= 40 && a.left >= 0 && a.right <= vw + 1);
  return { ok, box, overflow: document.documentElement.scrollWidth > vw };
});
check('mobile nav links visible at 390px', navAt390.ok && !navAt390.overflow, JSON.stringify(navAt390.box));
const gl390 = await mNavPage.evaluate(() => {
  const gl = document.getElementById('get-listed');
  gl.scrollIntoView();
  const vw = document.documentElement.clientWidth;
  const buttons = [...gl.querySelectorAll('.glb .btn, .glb a.btn')].map((a) => {
    const b = a.getBoundingClientRect();
    const clone = a.cloneNode(true);
    clone.querySelectorAll('.sr-only').forEach((n) => n.remove());
    return { t: clone.textContent.trim(), left: Math.round(b.left), right: Math.round(b.right), h: Math.round(b.height), w: Math.round(b.width) };
  });
  const summary = document.querySelector('#pr-steps summary').getBoundingClientRect();
  return {
    overflow: document.documentElement.scrollWidth > vw + 1,
    buttons,
    off: buttons.filter((b) => b.left < -1 || b.right > vw + 1 || b.h < 32 || b.w < 24),
    summary: { h: Math.round(summary.height), w: Math.round(summary.width), left: Math.round(summary.left), right: Math.round(summary.right) },
    vw,
  };
});
check('get listed controls fit at 390px', gl390.overflow === false && gl390.off.length === 0 && gl390.summary.h >= 32 && gl390.summary.left >= 0 && gl390.summary.right <= gl390.vw + 1, JSON.stringify(gl390));
await mNavPage.goto(base + '/t/does-not-exist/', { waitUntil: 'networkidle' });
const nf390 = await mNavPage.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const buttons = [...document.querySelectorAll('.nf .act .btn, .nf .act a.btn')].map((a) => {
    const b = a.getBoundingClientRect();
    return { t: a.textContent.replace(/\s+/g, ' ').trim(), left: Math.round(b.left), right: Math.round(b.right), h: Math.round(b.height) };
  });
  return {
    title: document.title,
    cards: document.querySelectorAll('.nf .card').length,
    overflow: document.documentElement.scrollWidth > vw + 1,
    off: buttons.filter((b) => b.left < -1 || b.right > vw + 1 || b.h < 32),
    vw,
  };
});
check('404 cards fit at 390px', nf390.title === 'Page not found | grokbotpages.com' && nf390.cards === 3 && nf390.overflow === false && nf390.off.length === 0, JSON.stringify(nf390));
await mNavPage.goto(base + '/t/mission-control/', { waitUntil: 'networkidle' });
const mobileShot = await mNavPage.evaluate(() => {
  const img = document.querySelector('.viewport img');
  return { src: img ? img.currentSrc : '', w: img ? img.naturalWidth : 0 };
});
check('mobile detail uses 390px capture', mobileShot.src.includes('-full-mobile.webp') && mobileShot.w > 0 && mobileShot.w <= 800, `${mobileShot.src} ${mobileShot.w}px`);
await mNav.close();
await b.close();
server.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
