# Awwwards gap analysis — mohit portfolio

Rubric: Awwwards evaluation system (Design 40%, Usability 30%, Creativity 20%, Content 10%),
developer review across six areas. Site-of-the-Day winners average 7.2–7.6; every category
should sit at 8+ to contend. This is a self-score from code reading plus a clean production
build (`npm run build` passes, all pages static). No screenshot jury pass was run, so
visual-composition judgments are inferred from markup and tokens, not measured frames.

**Verdict: 6.4 weighted — Honorable Mention territory.** Strong, honest, well-engineered
portfolio; not yet an award site. The gap is concentrated in Creativity (no signature moment,
no single concept) and the developer review (SEO scaffolding, page transitions).

---

## Per-criterion scores

### Concept / Creativity — 5/10

Evidence:
- The site's implicit idea is "backend engineer's terminal" (`components/hero-terminal.tsx`
  tabs with `$` prompts, mono microtype everywhere, `ArchitectureFlow` pipeline chips in
  `components/ui/architecture-flow.tsx`). That idea is never promoted to a driver: it appears
  as styling, not as the thing the site is.
- No signature moment. Nothing on the page is memorable enough to screenshot and share.
- The most original asset in the codebase — a 2200-point particle globe with orbiting
  hand-drawn satellites and a magnetic cursor lens, ~300 lines of projection math
  (`components/particle-globe.tsx`) — is **dead code**. Grep for imports finds none.
  `components/ist-clock.tsx`, `components/globe-satellites.ts`, and `lib/landmask.ts` are
  also orphaned. The one distinctive piece was built and then unplugged.
- The assembled vocabulary (floating pill dock, bento grid, spotlight cards, glass header)
  is the current shadcn/magic-portfolio composite — recognizable as a template family,
  which the rubric explicitly discounts.
- `--accent: #7aff78` on `--background: #080808` (`app/globals.css:13, 6`) is acid-green on
  black, on the skill's "avoid unless the concept demands it" list. The concept doesn't
  demand it; it's a default.

### Art direction / Design — 6.5/10

Evidence for:
- A real token system: named palette roles, both themes complete
  (`app/globals.css:5–79`), one radius family, consistent shadows, one easing curve
  `cubic-bezier(0.22,1,0.36,1)` reused in `globals.css` and `components/ui/text-reveal.tsx`.
- Display type is set like display type: `clamp(3.5rem,10vw,7.5rem)`, `leading-[0.86]`,
  `tracking-[-0.065em]` (`components/hero.tsx:88`). Good instinct.

Evidence against:
- Every section is the same family: `max-w-6xl` container, `py-16 sm:py-20 lg:py-24`
  rhythm, contents inside `rounded-2xl border border-border bg-card` boxes
  (`components/experience.tsx`, `components/skills.tsx`, `components/writing.tsx`,
  `components/projects-showcase.tsx`). No full-bleed moment, no layout-family variation,
  no poster frames. The page reads as one long card list.
- Three typefaces (Inter, Geist, JetBrains Mono) with Geist as display — Geist is Next's
  default font. Nothing in the type says anything.
- Microtype is scaled past legibility: 8.5px in `architecture-flow.tsx:20`, 9.5px hero stat
  labels (`hero.tsx:124`), 10–10.5px mono used as the primary label voice everywhere. The
  mono-label-with-tracking pattern is repeated on every element, which flattens hierarchy
  rather than creating it.

### Typography — 6/10

Covered above: correct display mechanics (clamp, negative tracking, tight leading), but
generic families, labels too small, and the mono-eyebrow pattern used as decoration on
every block rather than carrying information.

### Motion choreography — 5.5/10

Evidence for:
- Hero word-rise with mask and GSAP SplitText, fonts-loaded gate, reduced-motion bypass,
  hover spring physics (`components/SplitText.tsx`) — genuinely careful work.
- Dock pill and filter pill use shared `layoutId` springs
  (`components/header.tsx:106`, `projects-showcase.tsx:75`) — the right tool.
- `MotionConfig reducedMotion="user"` at the root (`app/layout.tsx:44`); Lenis disabled
  under reduced motion (`components/smooth-scroll.tsx:14`); a global
  `prefers-reduced-motion` kill switch in `globals.css:233`.
- Terminal tab swap with AnimatePresence (`components/hero-terminal.tsx:58`).

Evidence against:
- **Hard cuts between pages.** No view transitions, no shared elements from home project
  card to `/projects`. "Craft lives between states" is the exact criterion this fails.
- `BlurFade` (blur+rise, `components/ui/text-reveal.tsx:38`) is bolted onto every section
  with near-identical delays — the "fade-up on every section" anti-pattern.
- Primary hovers are mostly color/opacity swaps: CTA is `hover:opacity-90`
  (`hero.tsx:105`), project card is a border darkening plus an arrow nudge
  (`projects-showcase.tsx:74`), footer and social links are color-only. No motion verb
  unifies the interaction language.
- Two animation engines (GSAP + motion) plus Lenis run side by side; the skill's
  one-clock rule is structurally violated, which is why nothing choreographs *together*.
- Idle state: apart from the ping dot, the site is static at rest. Fine for a quiet brief,
  but this brief has a 2200-particle globe sitting unused in the source tree.

### Content — 7.5/10

Evidence for:
- Real, specific copy throughout: 11 projects each with problem, architecture steps, and
  engineering decisions (`lib/projects.ts`), two published papers (ACM ICDCN '26, Elsevier
  TCS) linked to real DOIs, an honestly marked unpublished entry (`lib/posts.ts:33`), a
  working contact form with honeypot and rate-limit handling
  (`components/contact-form.tsx`, `app/api/send-email/route.ts`).
- No filler verbs, no invented credentials. This is the site's strongest dimension.

Evidence against:
- Hero repeats its verb: "I build the systems behind reliable products." then "I build APIs
  and asynchronous services…" (`components/hero.tsx:110,113`).
- Case studies live in a drawer (`Sheet`), so depth is capped at ~4 short blocks; no
  metrics/outcomes, no images of the work.

### Performance / WPO — 7/10

- All routes static; build is fast and clean. Hero uses a 44px priority image, so LCP is
  text + tiny img. Likely fine on throttled mobile.
- Cost: GSAP + ScrollTrigger + SplitText + motion + Lenis + cmdk + lucide-react in the
  client bundle for a static one-pager. The `shadcn` and `tw-animate-css` runtime
  dependencies (`package.json`) look unused and should be dropped.
- `next.config.ts` is empty: no image config, no compression tuning.

### Accessibility — 6.5/10

Evidence for: skip link first in DOM (`app/layout.tsx:33`), `aria-current` on nav,
`aria-pressed` on toggles, `aria-expanded` on the menu, visible focus styles, decorative
elements `aria-hidden`, canvases hidden, screen-reader text kept for split headings.

Evidence against: 8.5–10.5px text sizes (see above) are an effective-communication failure
even where contrast passes; `cursor: pointer` forced on all links/buttons globally
(`globals.css:200`) is unnecessary but harmless; focus ring relies on `outline-ring/50`
which may be low-contrast on dark.

### SEO / Semantics — 5/10

- Unique title and description per page (`app/layout.tsx:24`, `app/projects/page.tsx:8`,
  `app/articles/page.tsx:8`). One `<h1>` per page, ordered headings, `<main>`, `lang`.
- Missing: `metadataBase`, canonical URLs, any OpenGraph/Twitter tags, an OG image,
  `app/sitemap.ts`, `app/robots.ts`, JSON-LD (Person schema), a custom `app/not-found.tsx`
  (the default Next 404 ships), and a `theme-color`.
- **Real bug:** `RESUME` in `lib/links.ts:6` begins with a leading space
  (`" https://drive.google.com/..."`), so every Résumé button on the site points at an
  invalid URL.

### Usability — 7/10

- Instant orientation, clear fixed dock, current section indicated via
  IntersectionObserver, command menu on ⌘K, mobile menu, sticky section headings, honest
  form feedback. Good.
- Case studies behind a tap-to-open drawer rather than navigable pages is a structural
  usability and SEO loss. No breadcrumb/state for a shared project link.

---

## Scorecard

| Criterion | Score | Weight |
|---|---|---|
| Design | 6.5 | 40% |
| Usability | 7.0 | 30% |
| Creativity | 5.0 | 20% |
| Content | 7.5 | 10% |
| **Weighted overall** | **6.4** | |

Developer review: Semantics/SEO 5, Animations/Transitions 5.5, Accessibility 6.5, WPO 7,
Responsive 7.5 (grids and the mobile menu are composed, not squished), Markup/Meta 5.

Site-of-the-Day needs ~7.4+. The path is almost entirely in Creativity and continuity.

---

## What would make this win — 10 changes

1. **Ship the signature moment: wire the particle globe in.**
   `components/particle-globe.tsx` (unused, ~300 lines) becomes the hero's right column or
   a full-bleed band behind `#contact`, replacing or wrapping `HeroTerminal`
   (`components/hero.tsx:186`). Give it an idle input so it breathes at rest, pause it
   off-screen and under reduced motion. This single change moves Creativity more than
   anything else available. Delete `components/ist-clock.tsx`,
   `components/globe-satellites.ts`, `lib/landmask.ts` if they stay orphaned.

2. **Promote "the site is a running system" to the one concept and build one driver.**
   The terminal, the pipeline chips, the live status pill, and the globe should all obey
   one clock (scroll progress or time): grid brightness, globe rotation, terminal cursor,
   section transitions all mapped from the same variable, in one module mounted per page.
   Today each effect is local (`SplitText.tsx`, `text-reveal.tsx`, `spotlight-card.tsx`),
   so nothing agrees. This is the difference between "components" and "a site".

3. **Build real case-study pages.** Replace the `Sheet` drawer in
   `components/projects-showcase.tsx:196` with `/projects/[slug]` routes rendering
   `CaseStudy` (already written, `projects-showcase.tsx:210`), and add a shared-element
   transition (View Transitions or GSAP Flip) from card to page. Award juries read case
   studies; a drawer caps Content at 7.

4. **Add page transitions; kill the hard cuts.** `app/page.tsx`, `app/projects/page.tsx`,
   `app/articles/page.tsx` currently hard-swap. Even a simple curtain/clip transition
   authored per route (Next View Transitions, or a transition layer in
   `app/layout.tsx`) closes the biggest "craft lives between states" gap.

5. **One animation engine, one easing family, no default BlurFade.** Pick GSAP (already
   paying for SplitText + ScrollTrigger) or motion, drop the other from
   `package.json`. Replace the blanket `BlurFade` in `experience.tsx`, `skills.tsx`,
   `writing.tsx`, `projects-showcase.tsx` with a choreographed scroll pass: a scrubbed
   pinned stage for one section, staggered reveals tuned per section, everything on GSAP's
   ticker.

6. **Fix the Résumé URL and complete the SEO scaffolding.** Trim the leading space in
   `lib/links.ts:6`. Add `metadataBase` + OG/Twitter tags + a generated OG image in
   `app/layout.tsx`; create `app/sitemap.ts`, `app/robots.ts`, a Person JSON-LD block, and
   a designed `app/not-found.tsx`.

7. **Give primary targets a real hover in the site's motion verb.** The CTA's
   `hover:opacity-90` (`components/hero.tsx:105`), the project card's border nudge, and
   the archive tile should get one shared treatment (e.g. a pipeline-progress underline
   that fills left-to-right, echoing `ArchitectureFlow`) instead of color/opacity swaps.
   `components/projects-showcase.tsx:74,239`, `components/contact.tsx:56`.

8. **Break the card monotony: one layout family per section.** Home is five consecutive
   rounded-card grids in the same container (`app/page.tsx:16-38`). Make Experience a
   borderless index list with a scrubbed progress rail, Skills an interactive
   terminal-tab panel (reusing `HeroTerminal`'s pattern), keep the bento for Work only,
   and give Contact the full-bleed globe moment. Vary `py-16/20/24` deliberately.

9. **Typography with a voice, and a legibility floor.** Replace Inter/Geist defaults with
   one characterful display family (the mono can stay as the system voice). Raise all
   8.5–10.5px mono labels to ≥11px with AA contrast — `components/ui/architecture-flow.tsx:20`,
   `components/hero.tsx:124`, `components/section-heading.tsx` and the
   `font-mono text-[10px]` pattern across `experience.tsx`, `skills.tsx`,
   `writing.tsx`, `site-footer.tsx`.

10. **Rework or justify the accent.** Acid green `#7aff78` on near-black
    (`app/globals.css:13`) is a defaulted trope. Either ground it in the concept (the
    terminal's "live" status color, used *only* for live/active states) and reduce it to
    a trace element, or move to a quieter signal color; then verify the light theme's
    `#137a15` equivalences by screenshot, since `--ws-*` leftovers in `globals.css:80-104`
    suggest an abandoned design pass that should be deleted.

Done together, 1–4 move the weighted score from ~6.4 toward the 7.4+ band: the content is
already award-grade, the engineering is solid, and what's missing is one idea executed
without exception.
