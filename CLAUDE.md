# CLAUDE.md — Amie's Design System

Context for Claude Code. Read this before making changes.

## What this repo is

The central design system (single source of truth) for Amie's projects.
It holds design tokens and a preview page. Consumer projects
(portfolio, future products) vendor a copy of the CSS. This repo contains
only the system and its preview, never the consumer apps.

## Latest status file (must follow)

`Conversation/latest-status.md` carries the current state of this project so the next
AI can start without asking. Read it after this file. Seven rules, the same across all
of Amie's projects.

1. **One file, overwritten.** It shows the current state only, never a growing log.
2. **Update it before the round ends** whenever something was finished, a file changed,
   a decision made, work handed back, a prompt sent.
3. **Real timestamps.** Run `TZ=Asia/Bangkok date "+%Y-%m-%d %H:%M"`, never guess. Thai time.
4. **Thai, short, tables** where a table reads better than prose.
5. **Status only, not knowledge.** Rules, facts and settled decisions go in this file
   (CLAUDE.md), which is why this project has no separate `reference.md`.
6. **Never invent.** Ask Amie, or write "ยังไม่ยืนยัน".
7. **Internal.** It lives in `Conversation/`, which is gitignored. Never commit it,
   never put it anywhere public.

## Files

- `amies-design-system.css` — all design tokens and shared components. This
  is the single source of truth. Edit tokens here only.
- `index.html` plus one page per topic (`color`, `typography`, `spacing`,
  `shape`, `buttons`, `navigation`, `badges`, `cards`, `editorial`, `media`) —
  the preview site. Every token and every component is documented across these.
- `ds-preview.css` and `ds-preview.js` — chrome for the preview site only, never
  part of the system. The sidebar is built from the `NAV` list in the JS, so a
  new page is registered there once and never copied into each file by hand.
- `amies-design-system.html` — a redirect to `index.html`, kept so links shared
  before the split still work. Do not add content to it.
- `README.md` — usage, local preview, layering principle.

Live preview: https://amysalami.github.io/amies_design_system/index.html

## Token system (the rules that matter)

Two-color brand system:
- `--accent` (#ffc400, amber) is PRIMARY. Use for fills and icons ONLY,
  never for text.
- `--secondary` (#1e3258, navy) is SECONDARY. Use for headings, labels, and
  any text sitting on a primary fill.
- Text on a primary (amber) surface must be `--secondary`, not white.

Other tokens: `--paper`, `--paper-2`, `--ink`, `--ink-soft`, `--line`,
`--accent-soft`, `--sage`, `--highlight`, layout (`--max`, `--wide`,
`--gutter`), radius (`--r-xs/sm/md/lg/pill`), elevation
(`--shadow-pill/lift/panel`). Fonts: Fraunces (display), Hanken Grotesk (body).

## Layering principle

- Foundations (tokens): live here, shared by all projects.
- Shared components (buttons, badge, card): may live here once genuinely reused.
- Project-specific components (e.g. a portfolio roadmap, a product data table):
  stay in that project, do not push them into this central repo.

## Local preview

Serve over http (not file://) so the CSS loads:

```bash
python3 -m http.server 8000
# open http://localhost:8000/index.html
```

## Preview page conventions

Adding a component means three things: the CSS, a demo block on the right topic
page, and a `.ds-note` under the demo naming the classes and saying when to use
it over a neighbour. Adding a whole page means adding it to `NAV` in
`ds-preview.js` as well.

Every token must appear by name somewhere in the preview. The size, weight,
leading and tracking tables on the typography page are generated from the CSS,
so they stay complete on their own, but a new colour, radius or shadow needs its
own swatch or card with the token name printed on it.

When adding a new component demo, follow this rule for whether to wrap it in
`.ds-stage`:

- **Use `.ds-stage`** when the component has no visible frame of its own.
  Examples: buttons, badges, tags, nav bar, pull quote.
- **Omit `.ds-stage`** when the component already has its own border or
  container. The component's own chrome is the demo.
  Examples: paper-card, glance (label grid), imgslot.

## Editorial conventions (kept across all surfaces)

- No em dashes or en dashes anywhere. Use commas or periods.
- Colons only as bold semi-heading lead-ins, never mid-sentence.
- Claims are evidence-based, not feeling-based.

## Distribution

Consumers currently use Path B (a vendored copy of `amies-design-system.css`).
When a second product appears, move to an npm package so updates sync via
`npm update` instead of manual copying.

The CSS header carries a `Version` line. Bump it and tag the commit on any change
to that file, patch for a value, minor for a new token or component. A consumer
has only that number to tell which copy it vendored.
