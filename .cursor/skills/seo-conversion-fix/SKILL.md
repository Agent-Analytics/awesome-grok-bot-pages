---
name: seo-conversion-fix
description: Implement a Grok Bot Pages Analyst [SEO/CRO Ticket] for grokbotpages.com. Inspect source and the live URL, make the smallest compliant SEO or conversion fix, build and test, then open a held PR. Use when a ticket names a target URL, GSC or Agent Analytics evidence, and an exact proposed change.
---

# SEO/CRO ticket to Auto-PR

Use this skill for the GSC + Agent Analytics SEO/Conversion Loop on `https://grokbotpages.com`. The site is generated from `README.md`. Do not invent a data file.

## 1. Input contract

Require an `[SEO/CRO Ticket]` from Grok Bot Pages Analyst with all of:

- Target URL or template slug. Examples: `/`, `/t/<slug>/`, `/llms.txt`, `/llms-full.txt`, or a category filter (`/#c=<slug>` on `/`; there is no dedicated category HTML route).
- GSC and/or Agent Analytics evidence: impressions, clicks, CTR, position, visit-to-CTA conversion rate, and a UTC date window.
- Exact proposed change: title, meta description, JSON-LD, listing copy, CTA wording or placement, or template markup.
- Success metric and measurement window (UTC).

If any field is missing, stop and ask. Do not invent metrics, copy, or a date window.

GSC property: `sc-domain:grokbotpages.com`. Agent Analytics project id: `grokpages.com` (tracker `data-project` in `site/scripts/build.mjs`; served domain is `grokbotpages.com`).

## 2. Inspect before editing

Read the files that own the target, then confirm the live issue:

1. `README.md` (listing titles, descriptions, credits, prompts).
2. `site/scripts/parse.mjs` (README parser; slug from the Template page URL or the title).
3. `site/scripts/build.mjs` (titles, meta, JSON-LD, CTA markup, `llms.txt`, `llms-full.txt`, sitemap).
4. `site/scripts/test.mjs` (pinned titles, descriptions, JSON-LD, dash checks).
5. Also read `site/README.md`, `site/src/app.js`, `site/src/promo.js`, and `site/src/styles.css` when the ticket touches client behavior, promo CTAs, or layout.
6. Fetch the live `https://grokbotpages.com` URL for the ticket. Confirm the issue still exists.

If live HTML already matches the proposed change, stop. Do not open a PR.

Map the target to source and generated output:

| Target | Edit | Generated file |
| --- | --- | --- |
| `/` title, H1, meta, home JSON-LD, home CTAs | `HOME_TITLE`, `HOME_H1_HTML`, `homeDescription()`, `home()`, `homeLd()` in `site/scripts/build.mjs` | `site/dist/index.html` |
| `/t/<slug>/` listing copy or description | Matching entry in `README.md` | `site/dist/t/<slug>/index.html` |
| `/t/<slug>/` title | `detailTitle()` and `DASHBOARD_TEMPLATE_SLUGS` in `site/scripts/build.mjs` | `site/dist/t/<slug>/index.html` |
| `/t/<slug>/` JSON-LD | `jsonLd()` or `breadcrumbLd()` in `site/scripts/build.mjs` | `site/dist/t/<slug>/index.html` |
| `/t/<slug>/` CTA wording or placement | `detail()`, `actions()`, or `copyButton()` in `site/scripts/build.mjs` | `site/dist/t/<slug>/index.html` |
| `/llms.txt` | `llmsTxt()` in `site/scripts/build.mjs` | `site/dist/llms.txt` |
| `/llms-full.txt` | `llmsFullTxt()` in `site/scripts/build.mjs` | `site/dist/llms-full.txt` |
| `/#c=<slug>` category filter | Category heading or chip labels via `README.md` and `home()` in `site/scripts/build.mjs` | `site/dist/index.html` |
| Promo CTA copy | `site/src/promo.js` | `site/dist/index.html` |

If `site/scripts/test.mjs` pins the old string (`HOME_TITLE`, `homeDescription`, `dashboardTitleWant`, or similar), update only the matching assertion.

## 3. Minimal, compliant fix

Make the smallest targeted change that satisfies the ticket. Leave unrelated listings, layouts, screenshots, and prompts alone.

Rules for public copy, titles, meta tags, JSON-LD, generated files, commit messages, and PR text:

- UTC timestamps only.
- Zero location hints: no local timezones, city or country names used as a zone, or UTC offsets.
- Zero em dashes and zero en dashes. Use a comma, colon, period, or ASCII hyphen.

Do not run `site/scripts/shots.mjs` unless the ticket explicitly requests screenshots. Never run it unscoped (`cd site && npm run shots` with no slug recaptures every Page). A scoped run is `cd site && npm run shots -- <slug>`.

Do not run `site/scripts/og.mjs` unless the ticket asks for a new OG image.

## 4. Build and test

From the repo root:

```sh
cd site && npm ci && npm run build && npm test
```

If `site/node_modules` already exists, `npm ci` is still the install to use before this check. Require 0 test failures (`npm test` prints `N passed, 0 failed`).

Inspect generated output for the target route and confirm the rendered `<title>`, `<meta name="description">`, JSON-LD, or copy matches the ticket:

- `/` -> `site/dist/index.html`
- `/t/<slug>/` -> `site/dist/t/<slug>/index.html`
- `/llms.txt` -> `site/dist/llms.txt`
- `/llms-full.txt` -> `site/dist/llms-full.txt`
- `/#c=<slug>` -> category chips and cards in `site/dist/index.html`

`site/scripts/build.mjs` fails the build if generated HTML, `llms.txt`, `llms-full.txt`, `prompts.json`, or a `prompt.md` contains an em dash.

## 5. Open PR (held for merge approval)

- Never push to `main`. Never merge.
- Branch from latest `main`. Commit only the ticket files.
- PR title: `SEO/CRO: <concise change>`
- PR body must include:
  - GSC/AA evidence from the ticket (metrics and UTC window)
  - Exact before/after summary
  - Build/test pass counts
  - Post-merge reminder: log an Agent Analytics project annotation on `grokpages.com` with `append_project_annotation` (`project`: `grokpages.com`, `occurred_at`: UTC timestamp, `title` and `note` with merge SHA and change summary)
  - This exact hold line: `Do not merge. Held for Danny's direct "yes" in Pages Studio chat.`
- Leave the PR open. Wait for that yes before any merge.
