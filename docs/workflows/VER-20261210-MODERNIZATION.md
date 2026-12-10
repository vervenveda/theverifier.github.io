# The Verifier — Development workflow log

**Checkpoint:** 2026-12-10 · VER-FA05B  
**Repository:** vervenveda/theverifier.github.io  
**Inspected main:** `c1fdfa3d2c261540cde75f782f87c3f7aa3b4826`  
**Canonical public site:** https://vervenveda.com/theverifier.github.io/  
**Owner:** Jennifer Kay Pearl / Verve N Veda  
**Motto:** Truth · Facts · Accountability

This is a public-safe engineering and design record, not a private operations manual. It consolidates decisions from the December 10 modernization session. The README and EDITORIAL_STANDARD.md remain the authorities for public purpose and editorial policy. Preserve earlier dated workflow records, including [TR-03D5C-20261202](TR-03D5C-20261202.md); this checkpoint supersedes its RC5 implementation details on the homepage, not its source-integrity intent.

## 1. Verified checkpoint

- 39 pull requests, #7–#45 inclusive, verified merged; all 39 merge timestamps are December 10, 2026 UTC.
- 22 canonical newsroom inventory entries; 15 displayed on the homepage; 18 editorial columns.
- Eight-story homepage briefing; 70 quotations in Words Worth Remembering.
- Three quiz learning modes and 18 quiz regression tests introduced across the quiz series.
- Latest functional increment #45: [Canonical Shell Guardian PASS](https://github.com/vervenveda/theverifier.github.io/actions/runs/48629994900), [Verifier Integrity Audit PASS](https://github.com/vervenveda/theverifier.github.io/actions/runs/48629994869).
- Owner reported satisfaction with the refreshed homepage, vintage applications and functioning quiz. This is owner visual/functional feedback, not a measured browser-performance report.
- Source inspection and CI are not evidence that every page, publisher URL, translator language, print flow or mobile state has been tested.

## 2. Canonical topology and component ownership

| Surface | Owner / canonical path | Decision |
|---|---|---|
| Homepage | index.html | One public landing, no duplicate catalogs |
| Homepage presentation | assets/verifier-home.css | Scoped presentation; consolidate only with parity evidence |
| Page typography | assets/verifier-typography.css | Shared tokens and page-specific typography; canonical chrome owns its own typography |
| Homepage directory controller | assets/verifier-home.js | Loads canonical newsroom and editorial registries; filtering, favorites, navigation |
| Briefing and reading dialog | assets/verifier-home-extension.js | Eight-story publisher discovery; no second newsroom inventory |
| Newsroom inventory | data/verifier-newsroom-directory.json | 22 records; homepage visibility is a separate policy |
| Editorial inventory | data/verifier-editorial-columns.json | 18 editorial columns |
| Publisher inventory | data/sources.json | Single source registry; inclusion is not endorsement |
| Published editions | data/generated/latest.json, science.json, education.json | Same-origin generated reporting; preserve provenance |
| Feed generation | scripts/build_news_feed.py; .github/workflows/build-news-feed.yml | Shared publisher ingestion and specialist editions |
| Common safety and persistence | assets/verifier-safety.js; assets/verifier-local-cloud.js; assets/verifier-news-data.js | Treat external data as untrusted; device-local storage, clear cache status |
| Newsroom shell adapter | assets/verifier-newsroom-shell.js | Reuse official VNV engines; do not fork shared components |
| Chrome reconciliation | assets/verifier-chrome-v3.js | Existing header/translator alignment and support-control cleanup |
| First-paint chrome | assets/verifier-chrome-first-paint.css | Homepage static copy of reconciliation rules; parity regression guards drift |
| Editorial integrity | assets/editorial-integrity.js; assets/editorial-evidence-registry.js; EDITORIAL_AUDIT_QUEUE.md | Preserve opinion labels, corrections and supporting evidence |
| Quiz | assets/verifier-quiz-engine.js; assets/verifier-literacy-engine.js; assets/verifier-quiz-modes.js | Shared selection, instructional bank and learning-mode composition |

### Public homepage order

Canonical 333 ticker → auto-populating ticker → official header with embedded translator and hamburger → clock/breadcrumb/navigation → hero → Daily News Briefing → Newsroom Desks → Editorial Columns → Words Worth Remembering → Editorial Standards → Public Network → supplemental public resources → footer/support integration. Fixed utility toolbars are independent of this reading flow.

### Catalog consolidation

Keep registry records and compatible routes unless deletion is separately approved. Exclude these seven IDs from the homepage: `ultimate-news`, `interactive-live-dashboard`, `news-ticker`, `plera-search`, `portfolio`, `science-daily`, `violence-data`. Directory redirects to homepage #apps; interactive dashboard redirects to Interactive Edition Explorer; Science Daily redirects to Science News. Other hidden cards are not evidence of deleted engines. Keep the two vintage desks separate: Vintage News is a reading/digest desk; Historical Digest includes selection, indexing and archive maintenance. Neither currently establishes access to a dedicated historical newspaper database.

## 3. Design contract

Use the iconic Verifier style, with individual newsroom identities where approved. These are target standards, not an assertion that every legacy surface already complies.

| Role | Standard |
|---|---|
| Titles | Cinzel, Georgia serif fallback |
| Body/UI | Nunito, Brandon Grotesque where available, then accessible sans-serif fallback |
| Hero eyebrow | Verve N Veda, 33px, centered |
| Main hero title | 66px desktop, responsive scaling |
| Hero descriptor | 24px desktop |
| Section headings | 33–44px |
| Card titles | 24px |
| Reading body | 18px baseline |
| UI / metadata | 16px minimum for page-owned text |
| Weight | 400–444 preferred; avoid heavy bold |
| Geometry | 7px corners; fine 1px borders; generous internal padding |
| Controls | Charcoal / cream, concise labels, visible focus; target 44px touch controls |
| Layout | Centered, symmetrical, balanced rows; last odd card centered when appropriate; mobile single column |
| Reading windows | Generous width, typically up to 1080px where implemented; briefing currently has its own width |
| Accordions | Supplementary tools default collapsed; preserve primary reading surface |
| Contrast | Cream on dark surfaces, charcoal on cream; do not use shadow as a substitute for sufficient contrast |
| Motion | Respect reduced motion; avoid startup transitions or loading overlays that disguise layout instability |

### Palette reference

| Surface | Hex |
|---|---|
| Midnight navy application | #0C1D35 |
| Deep navy | #0B0C1E |
| Readable slate | #60606F |
| Homepage hero slate | #7C7C8A |
| Reading cream | #FFFEFA |
| Charcoal controls and quote band | #292929 |
| Fine dark borders | #000000 |
| Muted gold accent | #C7A978 |
| Quote attribution | #D8C59E |

Specialist palettes (key source-confirmed colors; not exhaustive):

| Desk | Identity |
|---|---|
| EcoPulse | Earthy sage #62695E |
| Science | Observatory slate #48566B; blue accent #526C9B |
| Education | Academic slate #65585B; burgundy #462E3B; deep plum #352A30 |
| Young Readers | Discovery teal #286A83; explorer blue #183E60; gold #E5B64A, lavender #AF8ED4, mint #63BCA6, peach #E69668 |
| Quiz | Lavender slate #62596E; deep plum #302941; soft lavender #E9E2F0 |
| Both vintage desks | Parchment #C6B69B, light parchment #E5DCC9, walnut #594838, ivory #EEE4D1 |

The quote gallery precedes Editorial Standards. Quote text reaches 44px desktop, with author and work attribution, optional source link and theme, previous/pause/next controls and reduced-motion support. Preserve the 70-entry bank; legacy attributions and newly added source links still require a full independent source audit before any claim that all are verified.

## 4. Core shell and translation

- Official VNV header, 333 ticker and auto-populating ticker are reused, not reimplemented. Keep the hamburger upper right and translator centered in the existing language slot.
- Compact translator exposes language selector, percent and translated/untranslated counts. Avoid multiple instances, duplicated rails and competing loaders.
- Homepage now has one campus-phrases script, one interlingual core, loader 1.1.2 and language RC12; offline-only and curated-only flags are explicitly retained before initialization. This is the Verifier homepage configuration, not a change to global ecosystem translator policy. Coverage remains to be measured.
- Lower-left universal tools and lower-right canonical ecosystem toolbar are preserved. Toolbar version 1.0.11 provides minimize X and Tools reopen behavior; verify live on each affected page.
- Header Support Free Access button is redundant; remove only the header duplicate. Footer support card, donation behavior and toolbar support function remain.
- Avoid global page selectors that override canonical chrome. Keep compatibility fallback for applications without the static first-paint stylesheet.
- No third-party publisher article text or quotation should be silently modified by translation; preserve exclusions on publisher and quotation surfaces.

## 5. Application and editorial progress

| Workstream | Merged changes |
|---|---|
| Homepage and editorial desks (#7–19) | Shared shell, eight-story briefing, wider reading windows, restored 18 columns, simplified cards, balanced grids and compatible redirects |
| Modern News (#20–21) | Neutral missing-image handling, full-width spotlight, collapsed watchlist/trends/briefing |
| Source Directory (#22) | Balanced source cards, readable metadata and catalog simplification |
| EcoPulse (#23) | Earth-themed design and available publisher imagery |
| Science (#24–30) | Startup/rendering repairs, dedicated edition, scientific disciplines, discovery grid, reading windows, Science Daily consolidation, categorized open science library |
| Universal shell (#31) | Balanced header and current minimizable toolbar across the repository |
| Education (#32) | Dedicated five-publisher edition, two-column discovery, future-dated items separated, reading dialog, watchlist/favorites |
| Young Readers (#33) | Age-banded curated destinations, local Moon illustration, family guidance; no unrestricted adult feed or guarantee of child safety |
| Daily News Quiz (#34–39) | Source-backed questions, ambiguity guards, balanced distribution, literacy scenarios, three modes, timer/storage/feed resilience |
| Vintage desks (#40–41) | Matching parchment identity, full-width layouts, contrast, filters, selection, export and archive refinements |
| Quotes and standards (#42–43) | Reversed hierarchy, distinguished quote band, 60→70 entries, source links on added records |
| Startup stability (#44–45) | Removed four redundant translator references; static hero shortcut and correct quote counter; first-paint header CSS and bounded loading reservations |

### Quiz rules

Daily News: up to ten published-news questions. Critical Thinking: up to ten hypothetical instructional scenarios, no live feed required after assets are loaded. Comprehensive: up to seven news plus three literacy questions. Mixed-newsroom target for ten news questions: General 3, Science 2, Education 2, EcoPulse 2, Editorial 1; adapt to eligible inventory. EcoPulse classification uses relevance rules, not an independent edition. Prefer unseen items and publisher diversity, reject unsafe links and future-dated/stale records, deduplicate and avoid ambiguous answers. Show evidence and explanations; never fabricate missing questions. Timing is optional; score actual round length. History is browser-local when storage works, not a public leaderboard. Instructional examples are not real reports. Recognition questions do not independently verify publisher claims.

### Editorial and data boundaries

Distinguish discovery from verification, commentary from fact and summaries from full publisher articles. Maintain source/date attribution, original links, corrections and uncertainty. Use publisher images only when available and appropriate; don't invent article images or imply reuse rights. Preserve user-controlled archives and preferences; disclose stale or unavailable data. Local Cloud is device-local, not a remote account service. Public documentation must not contain credentials, private operational procedures, protected user data or confidential planning.

## 6. Workflow and merge discipline

1. Inspect current main and relevant component ownership before changing source.
2. Make one bounded increment (bubble), avoid unrelated changes, preserve approved UI and stable routes/storage keys.
3. Create a pull request, attach scope, known limits and regression evidence.
4. Hold until Canonical Shell Guardian and Verifier Integrity Audit pass and mergeability is confirmed; investigate failures rather than disable safeguards.
5. Owner merges; verify the resulting main before dependent changes. Avoid unnecessary stacked pull requests.
6. Visually inspect the deployed main page; test keyboard, mobile, translation, print and fallback behavior as applicable. Distinguish simulated runtime tests from actual browser results.
7. Append a dated checkpoint or add a new dated workflow log for subsequent sessions. Never rewrite history to imply unperformed checks.

## 7. Outstanding work and acceptance gates

- VER-FA05C: audit accumulated homepage CSS and obsolete directory/UI selectors; remove only rules proven superseded or unused across relevant states. Preserve the newly approved visuals.
- VER-FA05D: measure hard-refresh/cold-cache behavior, layout shifts and initial header ordering on desktop and mobile; verify translator and menu, footer support, toolbar minimize/reopen, loading failures and browser back/forward restoration. The reserved heights in #45 are provisional estimates, not measured improvements.
- Inspect font loading, asynchronous briefing/catalog/column rendering and dynamic quote sizing before claiming the flash is eliminated.
- Audit quote attribution, exact wording, source accessibility and translation exclusions; expand toward 150–333 only through sourced increments.
- Verify scheduled specialist edition regeneration, live image availability, reading/printing workflows and external source access.
- Continue youth source accessibility, science/education research coverage and international breadth; don't imply all proposed later enhancements are complete.

## 8. Merge ledger

GitHub PR metadata, inspected at this checkpoint. Times are UTC, not local time. A merge confirms source integration, not deployment or manual acceptance.

| PR | Increment | Merged |
|---|---|---|
| [#7](https://github.com/vervenveda/theverifier.github.io/pull/7) | VER-FA01B — Universal header and Verifier news ticker refinement | 2026-12-10 11:51:28 UTC |
| [#8](https://github.com/vervenveda/theverifier.github.io/pull/8) | VER-FA01C — Eight-story briefing and in-page reading dialogs | 2026-12-10 12:07:49 UTC |
| [#9](https://github.com/vervenveda/theverifier.github.io/pull/9) | VER-FA01D — Restore editorial cards below Newsroom Desks | 2026-12-10 12:18:01 UTC |
| [#10](https://github.com/vervenveda/theverifier.github.io/pull/10) | VER-FA01E — Synchronize editorial landing-page reading palette | 2026-12-10 12:31:16 UTC |
| [#11](https://github.com/vervenveda/theverifier.github.io/pull/11) | VER-FA01F — Newsroom landing-page palette cohort 1 | 2026-12-10 12:41:57 UTC |
| [#12](https://github.com/vervenveda/theverifier.github.io/pull/12) | VER-FA02A — Editorial core shell and wider reading windows | 2026-12-10 12:40:19 UTC |
| [#13](https://github.com/vervenveda/theverifier.github.io/pull/13) | VER-FA02B — Restore Newsroom Desks and separate Verifier Directory | 2026-12-10 12:49:54 UTC |
| [#14](https://github.com/vervenveda/theverifier.github.io/pull/14) | VER-FA02C — Simplify newsroom and directory card labels | 2026-12-10 12:59:13 UTC |
| [#15](https://github.com/vervenveda/theverifier.github.io/pull/15) | VER-FA02D — Canonical core components across newsroom applications | 2026-12-10 13:08:29 UTC |
| [#16](https://github.com/vervenveda/theverifier.github.io/pull/16) | VER-FA02E — Daily Top 30 editorial palette and typography | 2026-12-10 13:31:28 UTC |
| [#17](https://github.com/vervenveda/theverifier.github.io/pull/17) | VER-FA02F — Research & Primary Source Feed visual refinement | 2026-12-10 13:49:25 UTC |
| [#18](https://github.com/vervenveda/theverifier.github.io/pull/18) | VER-FA02G — Research Feed chrome cleanup and News Ticker card removal | 2026-12-10 14:06:41 UTC |
| [#19](https://github.com/vervenveda/theverifier.github.io/pull/19) | VER-FA02H — Consolidate redundant newsroom destinations and refine Explorer | 2026-12-10 14:29:32 UTC |
| [#20](https://github.com/vervenveda/theverifier.github.io/pull/20) | VER-FA02I — Modern News Engine visual and reading refinement | 2026-12-10 14:39:15 UTC |
| [#21](https://github.com/vervenveda/theverifier.github.io/pull/21) | VER-FA02J — Full-width Modern News spotlight and desk accordions | 2026-12-10 14:46:26 UTC |
| [#22](https://github.com/vervenveda/theverifier.github.io/pull/22) | VER-FA02K — Global Source Directory refinement and catalog consolidation | 2026-12-10 14:52:59 UTC |
| [#23](https://github.com/vervenveda/theverifier.github.io/pull/23) | VER-FA02L — EcoPulse environmental redesign and article imagery | 2026-12-10 15:08:39 UTC |
| [#24](https://github.com/vervenveda/theverifier.github.io/pull/24) | VER-FA02M — Science News observatory and open-access research | 2026-12-10 15:16:08 UTC |
| [#25](https://github.com/vervenveda/theverifier.github.io/pull/25) | VER-FA02N — Science News startup and rendering recovery | 2026-12-10 15:22:57 UTC |
| [#26](https://github.com/vervenveda/theverifier.github.io/pull/26) | SCI-01A/B — Dedicated scientific edition and source isolation | 2026-12-10 15:34:03 UTC |
| [#27](https://github.com/vervenveda/theverifier.github.io/pull/27) | SCI-02A — Scientific disciplines and contextual reporting | 2026-12-10 15:38:44 UTC |
| [#28](https://github.com/vervenveda/theverifier.github.io/pull/28) | SCI-02B — Dynamic scientific discovery grid and reading windows | 2026-12-10 15:55:59 UTC |
| [#29](https://github.com/vervenveda/theverifier.github.io/pull/29) | SCI-02C — Science Daily consolidation and catalog simplification | 2026-12-10 16:01:55 UTC |
| [#30](https://github.com/vervenveda/theverifier.github.io/pull/30) | SCI-03A — Expand and categorize Open Science Library | 2026-12-10 16:02:16 UTC |
| [#31](https://github.com/vervenveda/theverifier.github.io/pull/31) | VER-SHELL03 — Balanced headers and current minimizable ecosystem toolbar | 2026-12-10 16:25:02 UTC |
| [#32](https://github.com/vervenveda/theverifier.github.io/pull/32) | EDU-01A/B — Education News dedicated edition and discovery grid | 2026-12-10 16:42:52 UTC |
| [#33](https://github.com/vervenveda/theverifier.github.io/pull/33) | YRN-01A — Young Readers Newsroom discovery redesign | 2026-12-10 16:49:21 UTC |
| [#34](https://github.com/vervenveda/theverifier.github.io/pull/34) | QUIZ-01A/B — Source-backed Daily News Knowledge Challenge | 2026-12-10 16:58:08 UTC |
| [#35](https://github.com/vervenveda/theverifier.github.io/pull/35) | QUIZ-02A — Expanded question formats and ambiguity checks | 2026-12-10 17:00:35 UTC |
| [#36](https://github.com/vervenveda/theverifier.github.io/pull/36) | QUIZ-02B — Balanced newsroom distribution and EcoPulse coverage | 2026-12-10 17:23:32 UTC |
| [#37](https://github.com/vervenveda/theverifier.github.io/pull/37) | QUIZ-03A.1 — News literacy and evidence reasoning bank | 2026-12-10 17:24:59 UTC |
| [#38](https://github.com/vervenveda/theverifier.github.io/pull/38) | QUIZ-03A.2 — Daily News, Critical Thinking and Comprehensive modes | 2026-12-10 17:28:02 UTC |
| [#39](https://github.com/vervenveda/theverifier.github.io/pull/39) | QUIZ-03B — Runtime regression and feed resilience | 2026-12-10 17:33:10 UTC |
| [#40](https://github.com/vervenveda/theverifier.github.io/pull/40) | VINT-01A/B/C — Vintage News parchment reading desk and core alignment | 2026-12-10 18:42:36 UTC |
| [#41](https://github.com/vervenveda/theverifier.github.io/pull/41) | VINT-02A — Historical Digest vintage reading desk and contrast | 2026-12-10 18:55:24 UTC |
| [#42](https://github.com/vervenveda/theverifier.github.io/pull/42) | VER-FA04A — Quote gallery prominence and editorial standards hierarchy | 2026-12-10 19:24:31 UTC |
| [#43](https://github.com/vervenveda/theverifier.github.io/pull/43) | VER-FA04B — Expand Words Worth Remembering to 70 quotations | 2026-12-10 19:24:03 UTC |
| [#44](https://github.com/vervenveda/theverifier.github.io/pull/44) | VER-FA05A — Homepage startup consolidation and first-render stability | 2026-12-10 19:34:07 UTC |
| [#45](https://github.com/vervenveda/theverifier.github.io/pull/45) | VER-FA05B — First-paint header and loading stability | 2026-12-10 19:38:42 UTC |

## 9. Related records

- [README](../../README.md)
- [Editorial standard](../../EDITORIAL_STANDARD.md)
- [Editorial audit queue](../../EDITORIAL_AUDIT_QUEUE.md)
- [Prior translator workflow checkpoint](TR-03D5C-20261202.md)
- [Current homepage](https://vervenveda.com/theverifier.github.io/)

**End of checkpoint — preserve reader independence, free public access and source transparency.**
