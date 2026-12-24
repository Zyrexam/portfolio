# Portfolio design direction

Final direction (user-decided, 2026-12-17): **Abhishek P P's whole dark UI,
Mohit's content.** The earlier paper-and-ink pass was superseded by the user's
choice of Abhi's dark grid theme ("Full Abhi dark grid"). Abhi's content and
widgets are not copied (no music player, GitHub heatmap, guestbook, insights,
quotes, terminal, command palette, or guestbook).

## Design system (from abhishekpp.site dark mode)

### Theme
- Dark only. `themeColor: #0a0a0a`, `colorScheme: dark`. No theme toggle.
- Tokens: background `#0a0a0a`, foreground `#fafafa`, card `#171717`,
  primary `#e5e5e5`, secondary `#a1a1a1`, muted `#262626`, border
  `rgba(255,255,255,.1)`, input `rgba(255,255,255,.15)`, ring `#737373`.
- Grid: 40px cells on desktop (`32px` under 640px), 1px faint lines
  (`rgba(255,255,255,.051)`) over `#0a0a0a` on `.site-frame`.
- Corner brackets: 34px L-brackets at the banner's top-left and bottom-right
  (foreground 80%), hidden under 640px.
- Type: Geist (sans), Geist Mono (logo, footer, counters), Caveat (one
  handwritten note next to the avatar). `next/font/google`.

### Surfaces
- Glass card: radius 18px, border `rgba(255,255,255,.2)`, background
  `rgba(0,0,0,.3)`, ring `rgba(255,255,255,.1)`, `backdrop-filter:
  blur(28px) saturate(1.8) contrast(1.04)`.
- Sticky header: 56px, glass blur, bottom border `rgba(255,255,255,.08)`,
  content max-width 720px (18 × 40px cells).
- Mobile: floating glass bottom dock with icon links (`sm:hidden`), header
  shows logo + résumé pill.

### Components
- Hero: 4-cell banner with the dark desk photo (mug and backlit keyboard)
  cropped to a wide strip, with corner-frame brackets; 104px
  circular monogram avatar pulled over the banner's bottom edge + Caveat note;
  name (text-3xl/4xl bold tracking-tight); role line; white Resume pill +
  quiet Let's Talk pill; two-paragraph bio max-w-xl; social icon row; pulsing
  emerald availability line + currently-building line.
- Section heads: secondary "Featured" caption + 2xl bold title; uppercase
  tracked labels (`text-xs font-bold tracking-[0.2em] uppercase`) for
  "Tech Stack" and "Let's talk".
- Projects: 2-up glass cover cards from 640px; cover 16/10 (16/11 on sm),
  `object-cover object-top`, hover zoom 1.035; body min-h 280px p-5; caption,
  title + GitHub icon, `line-clamp-4` summary, "Technologies" label + 28px
  white icon tiles, bordered "View Details →" button; centered glass
  "Show all" pill.
- Tech stack: white pills (`min-h-9 rounded-lg px-3 py-1.5 text-sm
  font-medium`, inset black ring) with 20px brand icon from
  `/stack-icons.svg`; hover translate-y-px scale 1.03.
- Experience: 40px logo-tile grid `40px minmax(0,1fr) auto` on desktop,
  role bold + org/meta secondary, dates/location right-aligned, body indented
  3.25rem on desktop, square bullets, Research badge green with pulse dot.
- Writing: vertical list; each row title + excerpt + calendar/date line, with
  "Read more →" (or external arrow) at right; no separators (matches Abhi).
- Contact: uppercase "Let's talk" label; 2 glass cards — channels list with
  icons, hover rows, footer strip (availability + location); message form with
  compact labels, dark inputs, full-width bordered submit button with arrow.
- Footer: border-top; mono © and "Built with" line left; social links + back
  to top right.

## Content & constraints
- All content is Mohit's: projects, experience, stack, writing, contact.
- Résumé stays the Drive link; email never rendered; contact form keeps
  honeypot and status states.
- No portrait photo asset: the `MK` monogram avatar stands in for Abhi's
  photo, and the banner is a dark desk photo (mug and backlit keyboard).
- Project list stays a 2-column grid (never full-width stacked cards).
- One h1 per page, visible focus, reduced motion honoured.
- `app/globals.css` is the single source of custom styling; tokens mapped into
  Tailwind via `@theme inline`.
