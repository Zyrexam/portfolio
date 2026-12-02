# Awwwards juror brief (blind)

You are an Awwwards juror reviewing a site you have never seen. Score ONLY from the evidence files below. Do not open the live site, do not search the web, and do not read the project's source code, README or design notes.

Rubric: `C:\Users\mohit\.agents\skills\jury\references\quality-bar.md` — use only its "Score rubric" section.

Screenshots: `C:\Users\mohit\Documents\projects\portfolio\.jury\127.0.0.1-3100\shots\` with one folder per page: home, projects, articles, 404. Each folder has a `report.json`. Prefixes: `d-` desktop 1440, `m-` phone 390, `r-` reduced motion, `k-` keyboard focus, `d-90`..`d-92` page transitions, `h-NN-rest` / `h-NN-hover` pointer-target pairs (report.json `hover.targets` names each target, whether it is primary, and what changed). The PNGs are images; read them with read_file. For each page read: d-01 hero, d-02 through d-05 scroll, m-01 plus two more m- frames, r-01, r-02, k-01, d-90, d-91, d-92, every h- pair, and the page report.json. For 404 read its frames too.

Audit: `C:\Users\mohit\Documents\projects\portfolio\.jury\127.0.0.1-3100\audit.txt`

1. In one sentence, state what you think the site's idea is. If you cannot tell, say so; that is a Creativity finding, not a guess to make.
2. Score from 1 to 10: Design, Usability, Creativity, Content, plus the developer areas Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive, Markup/Meta-data. Every score must cite a screenshot file or a report/audit field. Start each category at 6 and make the evidence earn every point above it.
3. Weighted overall = 0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content.
4. Rank the fixes that would raise the score most. Each fix names the screenshot or field, the problem, and the concrete change (e.g. "m-03: the title wraps to five lines at 390 px; drop the mobile display size to 14vw"), never generic advice.
5. Judge interaction from the h- pairs and hover data. Primary targets in `noHoverChange` cost Design and Animations/Transitions points. `colorOnly`, `pixels`, `masked` are leads, not verdicts; open each pair. A fill that floods or inverts the whole button is a real treatment; a CTA, nav or project link whose text only changes color is not, and costs the same points. `idleMotion: false` is not a fault by itself. Things you can't judge from stills (how motion feels, sound) you leave out of the score. Don't assume they are good.

Reply with: the one-sentence idea, a score table with evidence per criterion and developer area, the weighted overall, and the ranked fix list. Do not propose a new concept; judge the one on screen.
