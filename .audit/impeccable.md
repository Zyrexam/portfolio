# Impeccable UX/Design Audit — Mohit Kumar Portfolio

**Target:** `c:\Users\mohit\Documents\projects\portfolio` (Next.js 16, React 19, Tailwind 4, shadcn, motion, GSAP, Lenis)
**Method:** Static code read of `app/page.tsx`, `app/projects/page.tsx`, `app/articles/page.tsx`, all components in `components/` and `components/ui/`, `app/globals.css`, `lib/*`, and `app/api/send-email/route.ts`. No live browser session was run; findings are grounded in code evidence (file + line). Rendered-pixel checks (exact contrast on final compositing, FPS) were not executed — the contrast math below is computed from the token hex values.
**Mode:** Experience (portfolio — the artifact leads, the interface recedes).

---

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3/4 | Solid labels/landmarks/live regions, but focus-visible treatment is inconsistent and micro-type (8.5–10px) undermines readability |
| 2 | Performance | 3/4 | Three animation runtimes (motion + GSAP + Lenis) ship together; otherwise lean |
| 3 | Theming | 4/4 | Complete dark + light token system, consistently used; minor legacy cruft |
| 4 | Responsive Design | 2/4 | `ArchitectureFlow` chips risk clipping on ≤360px; mobile menu doesn't lock body scroll |
| 5 | Implementation Integrity | 3/4 | Coherent, product-specific system; dead components and an unused legacy token layer (`--ws-*`) are drift |
| **Total** | | **15/20** | **Good — address weak dimensions** |

Rating band: **Good (14–17)**. Issue counts: **P0: 0 · P1: 5 · P2: 9 · P3: 5**.

---

## Implementation Integrity Verdict

**Pass.** The site expresses a coherent, product-specific system: a floating glass "dock" header with a layout-animated active pill, a live terminal panel in the hero, bento-grid project cards with spotlight glow, numbered section headings (`01`–`05`), and a case-study sheet. Nothing is interchangeable with an unrelated product. The drift signals are localized: an unused `--ws-*` token layer in `globals.css:37–70` (imported from another design system and aliased but never referenced by a component), and three never-imported components (`components/particle-globe.tsx`, `components/globe-satellites.ts`, `components/ist-clock.tsx`).

---

## Executive Summary

The portfolio is in good shape: a complete two-theme token system, real accessibility effort (skip link, live-region form status, honeypot, labeled landmarks, reduced-motion branches in every animation primitive), and disciplined section rhythm (`py-16 sm:py-20 lg:py-24`, `max-w-6xl`, `px-5 sm:px-6` everywhere). The five P1s cluster around: (1) a responsive overflow risk in the architecture-flow chips on small phones, (2) sub-10px typography used as the workhorse label style (~38 occurrences), (3) inconsistent keyboard focus styling across interactive chrome, (4) server-side validation failures surfaced as a generic retry message with no field-level errors, and (5) future-dated article cards that damage credibility.

---

## Detailed Findings by Severity

### P1 — Major

**[P1] ArchitectureFlow chips can overflow/clip on narrow viewports**
- Location: `components/ui/architecture-flow.tsx:8–30`; consumers `components/projects-showcase.tsx:178`, `lib/projects.ts:33` (flows of 4 stages)
- Category: Responsive
- Impact: Chips are `shrink-0` with `whitespace-nowrap` in a non-wrapping `flex` row inside `SpotlightCard`, which is `overflow-hidden` (`components/ui/spotlight-card.tsx:35`). On a 360px phone, card content width is ~240px; four 8.5px chips plus separators and gaps measure ~250–290px, so the last stage is silently clipped — the data flow, a core content element, becomes unreadable exactly where the overflow is worst.
- Fix: Make the row horizontally scrollable (`overflow-x-auto` + `flex-nowrap` + `scrollbar-none`) or wrap (`flex-wrap`), or truncate to the first 3 stages with a `+N` marker on small screens. Long term: cap at 3 chips below `sm`.
- Suggested command: `/impeccable adapt`

**[P1] Micro-typography below 10px is the dominant label style**
- Location: 38 occurrences of `text-[8.5px]`–`text-[11px]` mono labels across `components/hero.tsx:55,86`, `components/hero-terminal.tsx:27,44,61,73`, `components/ui/architecture-flow.tsx:20`, `components/ui/section-heading.tsx:9`, `components/projects-showcase.tsx:82,120,214`, `components/contact.tsx:67`, `components/experience.tsx:38,54`, `components/skills.tsx:38,53`, `components/writing.tsx:36`, `components/post-card.tsx:9,30`, `app/projects/page.tsx:21,42`, `app/articles/page.tsx:19`
- Category: Typography / Accessibility
- Impact: `8.5px` and `9px` uppercase mono is below comfortable legibility for anyone with reduced vision and fails the spirit of WCAG 1.4.4 (resize) since these labels don't scale with a readable baseline; they also read as noise at distance. The tracking-heavy uppercase treatment amplifies the problem (uppercase is already ~10% smaller in apparent x-height).
- WCAG/Standard: WCAG 2.2 SC 1.4.4 ( Resize Text ), advisory
- Fix: Define a single micro-label utility (`.label-xs` ≈ 11px/0.14em) and a small-label utility (12.5px), then map every `8.5/9/9.5/10px` instance up: floor at 10.5px for decorative eyebrows, 11px for functional labels (dates, stage names, nav).
- Suggested command: `/impeccable typeset`

**[P1] Focus-visible treatment is inconsistent across interactive chrome**
- Location: No `focus-visible` styles on: header nav anchors (`components/header.tsx:86–100`), icon buttons (`components/header.tsx:112,128,150`), mobile menu links (`components/header.tsx:172–189`), terminal tabs (`components/hero-terminal.tsx:32–42`), theme/command/menu buttons, filter pills (`components/projects-showcase.tsx:74–93`, which rely on the spring pill with no focus ring), footer links (`components/site-footer.tsx:15–21`). Meanwhile `components/ui/sheet.tsx:22` and `components/ui/command-menu.tsx:50` use `outline-none`, and the contact input (`components/contact-form.tsx:14`) and project card button (`components/projects-showcase.tsx:129`) define their own rings.
- Category: Accessibility
- Impact: Keyboard users get the UA default outline in some places, nothing visible where `outline-none` is applied without a replacement, and a bespoke ring in others. WCAG 2.4.7 requires a visible, consistent focus indicator; the current mix means some focus jumps are invisible against the dark background.
- WCAG/Standard: WCAG 2.2 SC 2.4.7 (Focus Visible), 1.4.11 (non-text contrast for the indicator)
- Fix: Add one global rule — `a, button, [role="button"], [tabindex]` get `focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2` — then remove the ad-hoc per-element rings. The `--ring` token already exists and is the accent.
- Suggested command: `/impeccable audit` follow-up / `/impeccable polish`

**[P1] Contact form: no field-level errors; server 400s collapse into a generic retry dead-end**
- Location: `components/contact-form.tsx:34–70` (single `status` message, no `aria-describedby`, no per-field state); `app/api/send-email/route.ts:52–66` returns specific 400 messages ("Enter a valid email address.", "One or more fields are too long.") that the client never surfaces — any non-429 non-2xx falls into the same "Your message couldn't be sent" catch.
- Category: Empty/loading/error states
- Impact: A user who trips server-side validation (e.g. an email the browser accepts but the server regex rejects, like `a@b.c` vs unusual TLD forms) is told to "try again" with no indication which field is wrong — a retry loop with no exit. The success color is also `muted-foreground` (gray), so success and failure differ only by a shade.
- Fix: Parse the 400 body and bind its message to the offending field with `aria-invalid` + `aria-describedby`; render success in `--accent` with a check icon; keep the generic catch only for 5xx/network. Also disable the submit button's `active:scale` while `isSending` (currently disabled already covers it) and add a `sending` timeout guard.
- Suggested command: `/impeccable harden`

**[P1] Article dates are in the future**
- Location: `lib/posts.ts:47,58,67` — "SEP 2026", "AUG 2026", "JUL 2026" for Medium essays that are already published (they have live `href`s)
- Category: Copy quality
- Impact: A recruiter who opens the card and sees a 2026 date on a live 2025-era essay loses trust in every other claim on the site (stats, "published at ACM ICDCN '26"). Dates are the cheapest credibility signal on a portfolio.
- Fix: Correct to actual publication dates. Also unify the date slot semantics: papers show venue ("ACM ICDCN '26", "ELSEVIER TCS"), essays show month-year — one format per type is fine, but make the slot a consistent `date` label, not mixed formats.
- Suggested command: `/impeccable clarify`

### P2 — Minor

**[P2] ArchitectureFlow is `aria-hidden`, hiding real content from screen readers**
- Location: `components/ui/architecture-flow.tsx:8`
- Impact: The pipeline stages are the only place the system's data flow appears on the card; hiding them from AT removes content, not decoration.
- Fix: Drop `aria-hidden` and add a visually hidden ordered text alternative ("Pipeline: Upload, then Kafka, then FFmpeg, then MinIO"), or expose the chips and let them read.

**[P2] Unpublished post card has full interactive affordance but no action**
- Location: `components/post-card.tsx:73–77` (div branch); hover border + spotlight glow (`components/ui/spotlight-card.tsx:35`, `post-card.tsx:65`) still apply
- Impact: The "Blockchain LLM — Not yet released" card lifts, glows, and shows the "Read" affordance treatment's slot (empty), telling users it's clickable when it isn't.
- Fix: Render unpublished cards with a static `cursor-default`, muted border, and an explicit "Unpublished — details coming" tag replacing the read row, and disable the spotlight for that card.

**[P2] Mobile menu doesn't lock body scroll or move focus**
- Location: `components/header.tsx:61–70, 158–196`
- Impact: With the glass menu open, the page scrolls behind it (no `overflow: hidden` on body, Lenis keeps running), and focus stays wherever it was — the menu is visually modal but behaves like an overlay.
- Fix: On open, set `document.body.style.overflow = "hidden"` (and `lenis.stop()` if exposed), focus the first menu link, and restore on close. Escape handling already exists.

**[P2] Three animation runtimes ship together**
- Location: `package.json` deps (motion, gsap + `gsap/SplitText` + `gsap/ScrollTrigger` + `@gsap/react`, lenis); single use of GSAP at `components/SplitText.tsx:8–11` for the hero h1; motion used everywhere else
- Impact: GSAP + SplitText + ScrollTrigger (~70–90KB gzipped) is loaded to animate two words once on load. Everything else the hero needs (mask, stagger, spring) exists in the already-bundled motion.
- Fix: Port the hero rise effect to motion (or to the existing `TextReveal`), drop GSAP entirely, and keep Lenis. One runtime, one easing vocabulary.
- Suggested command: `/impeccable optimize`

**[P2] Success state is visually indistinct from body text**
- Location: `components/contact-form.tsx:92–100` — success renders in `var(--muted-foreground)`
- Impact: The strongest confirmation moment on the site (message sent) is a gray 13px line. In an Experience-mode portfolio, the contact form is the conversion.
- Fix: Success in `--accent` with a check icon and a subtle border-left or pill; error keeps `--destructive` (already correct).

**[P2] Heading level skips on projects and articles pages**
- Location: `app/projects/page.tsx:23` (h1) → cards' `h3` (`components/projects-showcase.tsx:126`) with no h2; same on `app/articles/page.tsx:23` → `components/post-card.tsx:18`
- Impact: Assistive tech heading navigation loses the intermediate level; the grid region has no heading landmark.
- Fix: Add a visually hidden `h2` ("Projects" / "All articles") before the grid, or demote card titles to `h2`-scoped groupings.

**[P2] Filter pills use `aria-pressed` where a radiogroup is the semantics**
- Location: `components/projects-showcase.tsx:76`; also `components/hero-terminal.tsx:38`
- Impact: The filters are mutually exclusive single-select; `aria-pressed` announces "toggle button" and screen readers can't convey that selecting one unselects another.
- Fix: `role="radiogroup"` + `role="radio"` + `aria-checked` with arrow-key navigation, or keep buttons but add `aria-label="Filter projects by category"` on the container so the pressed state has context. Same for the terminal tabs (or use real `role="tablist"`).

**[P2] Reduced-motion global kill is broader than the components need**
- Location: `app/globals.css:187–194`
- Impact: The blanket `0.01ms` transition/animation kill is safe here because every interactive primitive (Lenis, MagneticButton, SplitText, MotionConfig) has its own reduced-motion branch — but it also flattens the sheet slide and command-menu scale into an instant jump. State change and hierarchy are preserved, so this passes; it just feels abrupt rather than eased.
- Fix (optional): Give `.sheet-panel` and `.command-popup` an opacity-only fade under reduced motion instead of the position/scale transform, so the panels still appear composed. Not a violation — a polish item.
- Suggested command: `/impeccable animate`

**[P2] Rate-limit message and server copy mismatch**
- Location: `app/api/send-email/route.ts:75` ("Too many messages. Please try again later.") vs client `components/contact-form.tsx:47` ("Too many messages were sent recently. Please wait a few minutes and try again."); server also sends `Retry-After` seconds the client ignores
- Impact: Minor, but the client can render "wait a few minutes" when the window has 14 minutes left.
- Fix: Read `Retry-After` on the 429 and format the actual wait ("Try again in 9 minutes").

### P3 — Polish

**[P3] Dead components and legacy token layer**
- `components/particle-globe.tsx`, `components/globe-satellites.ts`, `components/ist-clock.tsx` are imported nowhere; `app/globals.css:37–70` defines a full `--ws-*` alias layer no component references (and `--ws-gradient-sheen-dark` is `transparent, transparent` — a gradient to nothing). Delete all of it; the unused `--sidebar-*`/`--chart-*` blocks (`globals.css:144–160`) are shadcn defaults and can stay only if charts/sidebars are ever planned.

**[P3] `aria-current="true"` on section nav**
- `components/header.tsx:88` — `aria-current="location"` is the more accurate value for in-page section tracking; `true`/`page` imply a page relationship.

**[P3] Duplicate profile image**
- `profile.jpeg` exists at repo root and `public/profile.jpeg`; only the public one is referenced (`components/hero.tsx:24`). Remove the root copy.

**[P3] Header container width vs. content width**
- The dock is `max-w-3xl` (`components/header.tsx:51`) while all sections are `max-w-6xl`. On a 1440px screen the menu floats centered over content that extends well past it — intentional and attractive, but the "Work" nav then doesn't sit above the work grid. Keep, but verify at 1280px that the dock doesn't crowd (it holds 5 items + 3 buttons at `md`).

**[P3] Command-menu theme toggle icon is always Sun**
- `components/ui/command-menu.tsx:120–129` — the leading icon is fixed `Sun` regardless of current theme, unlike the header toggle which swaps. Use the same conditional so the icon communicates direction.

---

## Patterns & Systemic Issues

- **Arbitrary-value typography as a system:** ~38 hand-set pixel sizes between 8.5px and 11px instead of a small set of type tokens. This is the systemic root of the micro-type P1 and of rhythm drift between sections (eyebrow labels vary 10px/10.5px/11px with tracking 0.12–0.18em for the same role).
- **Focus styling is per-element, not global:** three different focus treatments coexist (bespoke ring, none, UA default). One rule in `@layer base` fixes the whole class of issues.
- **Copied design-system residue:** the `--ws-*` layer plus three dead canvas/clock components suggests an earlier visual iteration was replaced without cleanup — a `/impeccable distill` pass would remove the leftover weight.

## Positive Findings

- **Token discipline:** every functional color routes through `--background/foreground/card/muted/accent/border/line-strong`; light theme is complete and contrast-checked (`#8f8f8f` on `#080808` ≈ 6.2:1; light accent `#137a15` on `#f6f6f2` ≈ 5.1:1 — both pass AA).
- **Section rhythm:** every section shares `scroll-mt-28 py-16 sm:py-20 lg:py-24` + `max-w-6xl px-5 sm:px-6`; the grid gutters, card radius (`rounded-2xl`), and border tokens are uniform.
- **Motion craft:** the layoutId dock pill and filter pill springs (stiffness 400, damping 34) are consistent; `MotionConfig reducedMotion="user"`, `useReducedMotion` in MagneticButton, a reduced-motion branch in SplitText, and the Lenis early-return show genuine reduced-motion care beyond the CSS kill switch.
- **Contact plumbing:** honeypot field with `aria-hidden` + offscreen positioning, IP rate limiting with `Retry-After`, input sanitization, `aria-live` status with correct politeness, 44px inputs, labeled fields, and a privacy note. The backend is ahead of most portfolio contact forms.
- **Semantics baseline:** skip link, `main[tabIndex=-1]`, `aria-label`ed navs, `aria-expanded`/`aria-controls` on the menu button, base-ui Dialog (focus trap + Esc) for the case study sheet, `aria-busy` on the sending form, `sr-only` text in `TextReveal` so animated headings still read.
- **Copy voice:** consistent, specific, engineer-credible ("the retries and restarts between them"), with real numbers (85%, 91.19%, 800+ problems) rather than adjectives.

---

## Recommended Actions

1. **[P1] `/impeccable adapt`**: Fix ArchitectureFlow overflow (scroll/wrap/truncate on ≤sm) and lock body scroll behind the mobile menu.
2. **[P1] `/impeccable typeset`**: Consolidate 8.5–11px labels into two micro-label tokens (11px floor for functional text) and re-balance eyebrow/label rhythm.
3. **[P1] `/impeccable harden`**: Field-level contact-form errors wired to server 400 payloads; distinct success styling; Retry-After-aware 429 copy.
4. **[P1] `/impeccable clarify`**: Correct the future-dated articles in `lib/posts.ts`.
5. **[P2] `/impeccable polish`**: Global `focus-visible` ring on all interactive elements; `aria-current="location"`; command-menu theme icon.
6. **[P2] `/impeccable optimize`**: Remove GSAP (port hero rise to motion), keep Lenis.
7. **[P2] `/impeccable distill`**: Delete `--ws-*` token layer, dead components, duplicate profile image.
8. **[P2] `/impeccable animate`**: Reduced-motion opacity fade for sheet/command popups; radiogroup semantics for filters and terminal tabs.
9. **[P2] `/impeccable audit`**: Re-run after the above to confirm the responsive and a11y scores move from 2/3 to 3/4.
10. **[P3] `/impeccable polish`**: Unpublished post card affordance, hidden h2s on listing pages, final pass.

> You can ask me to run these one at a time, all at once, or in any order you prefer.
>
> Re-run `/impeccable audit` after fixes to see your score improve.
