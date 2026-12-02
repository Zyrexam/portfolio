# 127.0.0.1-4132: jury score

Superseded: the site was redesigned on 2026-12-02 after this review. These scores describe the prior build.

Estimate, not affiliated with Awwwards. Self-score from browser measurements and a production build on 2026-12-02; the screenshots in `.jury/127.0.0.1-4132/` were generated but not read visually by this model, so this card is not blind and not a full jury review.

**The idea, as measured:** an editorial engineering notebook on near-black, written in IBM Plex Mono with warm serif names and handwritten asides, where each route uses a different layout family.

**Critic overall: 7.2** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content)
**Jury estimate: about 8.3** (critic + 1.1, per the jury calibration file)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 7.4 | Measured `#0a0a0a` ground, IBM Plex Mono body, Instrument Serif h1 (136 px desktop / 57.6 px phone), cream `#d1c5ad`; 6 tactile controls on home, alpha borders, one radius rule. No product imagery, so the visual weight rests on type alone. |
| Usability (30%) | 8.1 | One `h1` and one canonical per page on all 7 routes, active nav, zero horizontal overflow at 375/1440, zero console errors, 2 px focus ring on every tab stop. |
| Creativity (20%) | 6.8 | Every route has a different grid signature: hero grid `572/468`, project board 5 columns, experience `180/860` timeline, stack chip wall, articles `655/393` editorial split, contact `435/589` form split. The circled word, Caveat note and 9 s role rotor are small authored details. Still no first-party visual artefact of the work. |
| Content (10%) | 8.3 | 11 projects with architecture and decisions, 2 papers, 3 essays, real dates and links. No invented metrics. |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 9 | `audit.mjs`: 0 FAIL, 6 WARN; canonical, OG image route, sitemap, robots, JSON-LD and designed 404 all present. |
| Animations/Transitions | 7 | Role rotor runs at rest, page-enter 340 ms, SplitText on every display heading, reduced-motion override in CSS. No scroll-scrubbed signature. |
| Accessibility | 8 | Muted text 7.66:1, display text 11.6:1 on the ground; input focus is a 2 px inset rule; no sub-24 px tap stops except the unfocused skip link. |
| WPO | 6 | Audit: ~359 KB gzipped JS on home, 94 KB fonts, 475 KB total; above the 300 KB aim. Mobile LCP/CLS not measured in this pass. |
| Responsive | 9 | 375/1440 DOM pass on all routes: overflow 0 / -10 (scrollbar gutter), one-column collapse on board and hero, mono floor 12 px on phones. |
| Markup/Meta-data | 9 | One `main#main`, skip link, ordered headings, `lang`, per-route titles/descriptions, `rel="noreferrer noopener"` on all external links. |

## Fixes, most score first

1. [Creativity] Add one first-party visual of the actual work (a real terminal capture, job-state table, or architecture figure) to the home page. Nothing else raises the score as much.
2. [WPO] Code-split the command palette and GSAP SplitText so the first route drops under 300 KB gzipped.
3. [Accessibility] Measure LCP/CLS on a throttled phone and axe in a full screenshot pass before calling this final.

## Measured

6 pages crawled; 0 FAIL / 6 WARN (all JS weight); zero console errors on 14 route/width pairs; muted contrast 7.66:1, display 11.6:1; overflow 0 at 375 and -10 at 1440; 1 `h1` per route; focus ring visible on all stops.

Not scored: how motion feels, and anything only visible in screenshots, which this model did not read.

## Post-card fixes applied

The 9-second role rotor was removed, the circled note lost its extra tab stop, nav gained a scale-in underline, the mobile menu now locks scroll and traps focus, SplitText no longer hides the `h1` without JavaScript, and the 404 has its own title. Rebuilt and verified: no-JS `h1` visible, menu focus inside, Escape restores scroll, zero console errors. Structural fixes (per-project URLs, SVG stage diagrams, type-token collapse) were left out.
