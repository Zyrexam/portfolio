---
version: 2
slug: "route"
primary_target: "route:/"
related_targets: []
---

# Surface: `/` and section routes

Mode: Read. The content is the interface.

## Direction contract

THESIS: A hiring manager lands on a person's page, not a portfolio shell. One narrow column, one type family, and a plain record of the work. No cards, chips, mono labels, modal sheets, command palette, or page transitions.

OWN-WORLD: Follow ricardooriol.com's register, not its content. Ground `#dccdaf` with a 22px dot grid, text `#26211a`, muted `#5c5345`, 1px hairlines at 20% alpha, and a 3px colored left border plus a 2px colored rule per entry, with orange `#d83601` underlines for links. IBM Plex Sans at weights 500 and 700 only. A 580px column with 4rem top and bottom padding. Bracketed labels for project categories and dates. Light only.

STORY: The visitor reads who Mohit is, scans seven projects, opens one, and follows the architecture and decisions to the source.

FIRST VIEWPORT: A greeting, three short paragraphs, one meta line, then selected work as a bracketed list. No portrait, status dot, rotating role, or decorative aside.

ROUTE SHAPES: home is intro plus three project rows and one internship; `/projects` is seven rows; `/projects/[slug]` is a title, problem, description, architecture, decisions, and stack; `/experience` is a dated chronology; `/stack` is three prose groups; `/articles` is a plain list of papers and essays; `/contact` is a form and a short note; `/404` is a sentence.

FINISH: one family, one column, no ornamental UI. Every route is server-rendered, every project has a URL, and the only motion is the browser's native link behaviour.
