// grokbotpages.com: category filter, copy buttons, and Agent Analytics clicks. No dependencies.
import { captureUtm, withUtm } from './utm.js';
import { promoSlots, PROMO_STEP } from './promo.js';
(function () {
  var utm = {};
  try { utm = captureUtm(location.search, window.sessionStorage) || {}; } catch (e) { utm = {}; }
  var data = {};
  var el = document.getElementById('site-data');
  if (el) { try { data = JSON.parse(el.textContent); } catch (e) {} }

  // Copy with the Clipboard API, falling back to a hidden textarea.
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacy(text); });
    }
    return legacy(text);
  }
  function legacy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }
  var live = document.getElementById('live');
  function announce(msg) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); } }

  // window.aa.track is the Agent Analytics snippet API (https://docs.agentanalytics.sh/reference/tracker-js/).
  // The tracker is async, so calls made before it arrives are queued and flushed in order.
  // A missing snippet, a tracker that never loads, and a throwing tracker are all ignored.
  var TRACK_KEYS = ['page_slug', 'position', 'location', 'category', 'source', 'target', 'target_url', 'target_type', 'target_slug', 'snippet', 'instructions', 'variant'];
  // schema_version is added here for new contributor actions only. Existing events keep their property set.
  var SCHEMA_VERSION = { entry_snippet_copied: 1, listing_instructions_viewed: 1 };
  function withSchema(name, props) {
    var version = SCHEMA_VERSION[name];
    var body = props || {};
    if (!version) return body;
    var next = { schema_version: version };
    for (var key in body) {
      if (Object.prototype.hasOwnProperty.call(body, key) && key !== 'schema_version') next[key] = body[key];
    }
    return next;
  }
  var pending = [];
  var PENDING_CAP = 32;
  var watching = false;
  var gaveUp = false;
  var watchTimer = null;
  function aaReady() { return !!(window.aa && typeof window.aa.track === 'function'); }
  function flushPending() {
    if (!aaReady()) return false;
    var batch = pending;
    pending = [];
    for (var i = 0; i < batch.length; i++) {
      try { window.aa.track(batch[i].name, batch[i].props); } catch (e) {}
    }
    return true;
  }
  function abandon() {
    gaveUp = true;
    pending = [];
    if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
  }
  function watchAa() {
    if (watching || gaveUp) return;
    watching = true;
    var script = document.querySelector('script[src*="agentanalytics.sh/tracker.js"]');
    if (script) {
      script.addEventListener('load', flushPending);
      script.addEventListener('error', abandon);
    }
    var tries = 0;
    watchTimer = setInterval(function () {
      if (flushPending() || ++tries >= 100) {
        clearInterval(watchTimer);
        watchTimer = null;
        if (!aaReady()) abandon();
      }
    }, 50);
  }
  function readParams(node) {
    var props = {};
    for (var i = 0; i < TRACK_KEYS.length; i++) {
      var key = TRACK_KEYS[i];
      var val = node.getAttribute('data-' + key.replace(/_/g, '-'));
      if (val !== null && val !== '') props[key] = val;
    }
    return props;
  }
  function track(name, props) {
    var body = withUtm(name, withSchema(name, props), utm);
    try {
      if (aaReady()) { window.aa.track(name, body); return; }
      // window.aa without track is unusable. After the wait, further calls no-op.
      if (window.aa || gaveUp || pending.length >= PENDING_CAP) return;
      pending.push({ name: name, props: body });
      watchAa();
    } catch (e) {}
  }
  function visibleCount() { return document.querySelectorAll('[data-cats]:not([hidden])').length; }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-copy]');
    if (btn) {
      var key = btn.getAttribute('data-copy');
      var text = key === 'snippet' ? data.snippet : key === 'entry' ? data.entry : (data.prompts || {})[key];
      if (!text) return;
      var label = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', label);
      var copiedName = key === 'snippet' ? 'Snippet' : key === 'entry' ? 'README entry' : 'Prompt';
      copyText(text).then(function () {
        btn.textContent = 'Copied'; btn.classList.add('done');
        announce(copiedName + ' copied to clipboard');
        return true;
      }, function () {
        btn.textContent = 'Press Ctrl+C'; announce('Copy failed. Select the text and copy it manually.');
        return false;
      }).then(function (success) {
        if (btn.getAttribute('data-track')) {
          var copied = readParams(btn);
          copied.success = success === true;
          track(btn.getAttribute('data-track'), copied);
        }
        setTimeout(function () { btn.textContent = label; btn.classList.remove('done'); }, 1800);
      });
      return;
    }

    var node = ev.target.closest('[data-track]');
    if (!node) return;
    var name = node.getAttribute('data-track');
    if (!name || node.hasAttribute('data-copy')) return;
    // The instructions disclosure tracks on toggle, once, so the summary click is not a second event.
    if (name === 'listing_instructions_viewed') return;
    // source=link is recorded from fromHash after the filter applies (and after a full
    // navigation to /#c=), so a tag click is not also counted here.
    if (name === 'category_filtered' && node.getAttribute('data-source') === 'link') return;
    var props = readParams(node);
    if (name === 'category_filtered') {
      props.category = props.category || node.getAttribute('data-filter') || '';
      props.source = props.source || 'click';
      props.results_count = visibleCount();
    }
    track(name, props);
  });

  document.addEventListener('toggle', function (ev) {
    var node = ev.target;
    if (!node || node.nodeType !== 1 || node.tagName !== 'DETAILS' || !node.open) return;
    if (node.getAttribute('data-track') !== 'listing_instructions_viewed') return;
    if (node.getAttribute('data-tracked') === '1') return;
    node.setAttribute('data-tracked', '1');
    track('listing_instructions_viewed', readParams(node));
  }, true);

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-expand]');
    if (!btn) return;
    var vp = document.getElementById(btn.getAttribute('aria-controls'));
    if (!vp) return;
    var open = !vp.classList.contains('is-expanded');
    vp.classList.toggle('is-expanded', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Collapse screenshot' : 'Expand screenshot';
  });

  // Detail screenshots: fixed crop plus Expand, and the 390px capture below 720px.
  document.querySelectorAll('.viewport').forEach(function (vp) {
    var img = vp.querySelector('img');
    if (!img) return;
    vp.id = 'shot';
    vp.removeAttribute('tabindex');
    vp.removeAttribute('role');
    vp.removeAttribute('aria-label');
    var src = img.getAttribute('src') || '';
    var mobile = src.replace(/-full\.webp$/, '-full-mobile.webp');
    if (mobile !== src) {
      var picture = document.createElement('picture');
      var source = document.createElement('source');
      source.setAttribute('media', '(max-width: 720px)');
      source.setAttribute('srcset', mobile);
      var fresh = document.createElement('img');
      fresh.alt = img.alt;
      fresh.decoding = 'async';
      fresh.loading = 'eager';
      picture.appendChild(source);
      picture.appendChild(fresh);
      img.replaceWith(picture);
      fresh.src = src;
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shot-expand';
    btn.setAttribute('data-expand', '');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'shot');
    btn.textContent = 'Expand screenshot';
    vp.insertAdjacentElement('afterend', btn);
  });

  // Category chips are home-only. Click tracking for data-track links is already bound
  // above, so the 404 page still records template_opened, prompt_copied, and outbound clicks.
  var chips = document.querySelectorAll('[data-filter]');
  if (!chips.length) return;
  var cards = document.querySelectorAll('[data-cats]');
  var empty = document.getElementById('empty');
  var status = document.getElementById('filter-status');
  var labels = document.querySelectorAll('[data-all-only]');
  var moreBtn = document.querySelector('[data-more-cats]');
  function setEmptyVisibility(active) {
    var open = moreBtn && moreBtn.getAttribute('aria-expanded') === 'true';
    var hiddenLeft = 0;
    document.querySelectorAll('.chip.empty').forEach(function (c) {
      var show = open || c === active;
      c.parentElement.hidden = !show;
      if (!show) hiddenLeft++;
    });
    if (!moreBtn) return;
    if (open) moreBtn.textContent = 'Show fewer categories';
    else if (hiddenLeft === 0) { moreBtn.parentElement.hidden = true; return; }
    else moreBtn.textContent = 'Show ' + hiddenLeft + ' empty ' + (hiddenLeft === 1 ? 'category' : 'categories');
    moreBtn.parentElement.hidden = false;
  }
  function apply(cat, push) {
    var shown = 0;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === cat)); });
    cards.forEach(function (card) {
      var on = cat === 'all' || card.getAttribute('data-cats').split(' ').indexOf(cat) !== -1;
      card.hidden = !on; if (on) shown++;
    });
    labels.forEach(function (l) { l.hidden = cat !== 'all'; });
    placePromos();
    var active = document.querySelector('[data-filter="' + cat + '"]');
    var name = cat === 'all' ? '' : active.getAttribute('data-name');
    setEmptyVisibility(active);
    if (empty) {
      empty.hidden = shown !== 0;
      var n = empty.querySelector('[data-empty-name]'); if (n) n.textContent = name;
    }
    if (status) status.textContent = cat === 'all' ? 'Showing all ' + shown + ' Pages' : 'Showing ' + shown + (shown === 1 ? ' Page' : ' Pages') + ' in ' + name;
    if (push) history.replaceState(null, '', cat === 'all' ? location.pathname : '#c=' + cat);
    if (!push) {
      var tpl = document.getElementById('templates');
      if (tpl) tpl.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    if (active) active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' });
  }
  if (moreBtn) moreBtn.addEventListener('click', function () {
    var open = moreBtn.getAttribute('aria-expanded') !== 'true';
    moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    setEmptyVisibility(document.querySelector('.chip[aria-pressed="true"]'));
  });
  setEmptyVisibility(null);
  chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.getAttribute('data-filter'), true); }); });
  function fromHash() {
    var m = location.hash.match(/^#c=([a-z0-9-]+)$/);
    if (m && document.querySelector('[data-filter="' + m[1] + '"]')) {
      apply(m[1], false);
      track('category_filtered', { category: m[1], results_count: visibleCount(), source: 'link' });
    }
  }
  function promoSource(id) {
    var tpl = document.getElementById('aa-promo-' + id);
    return tpl && tpl.content && tpl.content.firstElementChild;
  }
  function placePromos() {
    var sources = [1, 2, 3].map(promoSource);
    // Leave the server-rendered cards in place if a variant template is missing.
    if (sources.some(function (src) { return !src; })) return;
    document.querySelectorAll('#templates .grid [data-aa-promo]').forEach(function (n) { n.remove(); });
    document.querySelectorAll('#templates .grid').forEach(function (grid) {
      var pages = [];
      grid.querySelectorAll('.card[data-cats]').forEach(function (card) {
        if (!card.hidden) pages.push(card);
      });
      var spots = promoSlots(pages.length, PROMO_STEP);
      for (var i = spots.length - 1; i >= 0; i--) pages[spots[i] - 1].after(sources[i % sources.length].cloneNode(true));
    });
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
  placePromos();
})();
