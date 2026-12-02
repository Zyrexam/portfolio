# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and engineering managers hiring for backend, distributed-systems, and AI engineering roles. They open the site from a CV or a referral, usually skim it on a phone first, and decide within a couple of minutes whether to read further or schedule a call. Researchers and collaborators are a secondary audience.

## Product Purpose

A personal engineering portfolio for Mohit Kumar, a software development engineer graduating from IIT Jodhpur in 2026. It exists to turn a skim into an interview by showing how his systems work and why they were built that way, not by claiming competence. Success is a hiring manager opening a project, reading the architecture, and wanting to talk.

## Positioning

The work is documented as systems: stage by stage, with the failure each decision prevents. Caper's single-process Rust workspace, Bourse's journal-backed matching engine, VideoScale's Kafka and FFmpeg pipeline, Workflow-Engine's SQLite resume, and the payment idempotency layer. A neighbouring portfolio can copy the project names but not the reasoning or the trade-offs.

## Operating Context

Reviewed in a browser during a hiring loop, often on a phone between other candidates. Readers scan for role fit, stack match, and evidence of production thinking. They may open GitHub or a paper from a project or article. The site is light only, so it must stay legible on a phone outdoors as well as on a large display at night.

## Capabilities and Constraints

Routes: `/` (intro, three featured projects, and one internship), `/projects` (seven projects: four featured with previews and three compact), `/projects/[slug]` (architecture and decisions), `/experience`, `/stack`, `/articles`. All content lives in `lib/projects.ts`, `lib/posts.ts`, `lib/links.ts`, and the section components. The email address must never be rendered in the UI. No invented metrics, employers, clients, or awards. Every project, paper, and essay listed is real.

## Evidence on Hand

Seven projects with descriptions, architecture steps, and decisions; two peer-reviewed papers (ACM ICDCN '26, Elsevier TCS); three Medium essays; an experience timeline from IIT Jodhpur research and teaching roles; a stack inventory; Codeforces 1300+, LeetCode 1500+, 800+ problems solved. Links to GitHub, LinkedIn, LeetCode, Medium, the papers, and the résumé.

## Product Principles

1. Show the mechanism, not the adjective: every claim is followed by how it works.
2. A hiring reader should understand the role fit in one screen and the depth in one project.
3. One system: type, colour, spacing, and motion behave the same on every page.
4. Keep the content honest and the interface quiet enough to read it.
5. Nothing on the page may look like a template the reader has seen on ten other portfolios.

## Accessibility & Inclusion

WCAG AA contrast for all text and UI, visible keyboard focus, reduced-motion support, semantic headings and landmarks, and touch targets of at least 24px.
