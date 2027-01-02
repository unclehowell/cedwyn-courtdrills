# Court Drills — bucklerfamily.estate/courtdrills

v1.1.1 (2027-01-01): patch release. public/data/slice.json rebuilt with tools/build_slice.py from public/data/central.json (synced 2026-12-29): all 8 cited EV records now hold their central fields (central_fields_held 4 -> 8) and missing_from_central is empty (was EV-0103, EV-0105, EV-0122, EV-0225). register.json version 1.1.0 -> 1.1.1, built 2027-01-01; slice.json register_version 1.1.1 with a new sha256; llms.txt version line updated. Points, content, IDs and links unchanged: 23 points (18 on the record, 5 the family's case), 8 cited evidence records. CHANGELOG.md and agent.md added. Not deployed: Cloudflare preview pending and the github.io mirror is still 404 (has_pages: false); Pages is an owner decision and is not enabled by this release. Rollback: revert the PR merge commit (see CHANGELOG.md and PR #8).

Dashboard landing (2 January 2027, same PR #8, release 1.1.1): the landing is now a dashboard of gauges and bars with labels and stats only (4 gauges: points, on the record, family's case, central fields held; 3 category bars; 8 chronology bars). All explanatory text moved into the modal, opened by selecting a gauge, bar or label; the modal holds the about text, the point lists, and each point's what happened, quote, why it matters and sources. O04 wording unchanged and cautious. Built to Cedwyn Brand guideline v0.1.0, as of 2027-01-01 (glass, floating cards, soft shadows, 16–24 px radii, tiny sans labels, tabular numerals, safe pointer motion). Front end split into assets/dashboard.css, dashboard-hero.css, dashboard-charts.css, dashboard-modal.css, dashboard-responsive.css, dashboard-core.js, dashboard-detail.js, dashboard-view.js and dashboard.js; public/index.html and public/llms.txt updated. The shared BucklerFamily header, footer and day/night theme come from ghf-boot.js and were confirmed in the preview. Visual QA: desktop 1440 px and mobile 390 px, day and night, modal selection test, deep link #P02. Preview (PR #8): https://b122eaa7.bucklerfamily-courtdrills.pages.dev/ (alias https://freebuff-slice-refresh.bucklerfamily-courtdrills.pages.dev/), deployment ID b122eaa7-c757-44ee-8304-dc4df5fb2057 on project bucklerfamily-courtdrills. Rollback of preview: delete that deployment. Not merged or deployed; apex remains 1.1.0.

v1.1.0 (2026-12-27): apex address throughout, retired subdomains and WordPress links removed (Strasbourg decision now EV-0122), range corrected to 1955–1989 and the records since, status line added (public enquiry; suspected, not a finding; set-aside threshold not met), M08 gains the 1841 tithe occupation evidence with the Bute-landowner cut against it, O04 press dates no longer presented as the decision day, O05 gains ATISN 26-0080. Points unchanged at 23 (18 on the record, 5 the family's case). central.json is derived and stale (8 Nov 2026): rerun tools/sync_central.py after this lands so EV-0122, EV-0103, EV-0105 and EV-0225 are picked up; never hand-edit it. Architecture (27 Dec 2026): public/data/slice.json is this webapp's slice of the central catalogue (tools/build_slice.py; client-cached by the page), FLYWHEEL.md is its update cycle, and https://unclehowell.github.io/cedwyn-courtdrills/ is its fallback mirror — 404 on 27 Dec 2026, to publish and verify in the same bundle.

v1.0.0 (2026-10-24): Court Drills — Procedural unfairness. An evidenced register of the Great House Farm proceedings (1955 High Court Order 14; 11 Dec 1962 Cardiff County Court; the 1974 action and leave to enforce; 1983 first registration; 1984 writ; the 1986 trial; BP Properties Ltd v Buckler [1987] EWCA Civ 2; the 1988 possession and demolition). Plain monospace, one line per point, in the style of csscpsg. The default view highlights procedural unfairness in red; toggles highlight court mistakes and other miscarriages of justice. Tapping a line opens what happened, the quoted record, why it matters and the sources.

Static site: Cloudflare Pages project bucklerfamily-courtdrills, branch `courtdrills`, output `public/`, no build step. public/index.html and public/data/register.json are written together by work/courtdrills/build.py (one source of truth for the points). public/llms.txt lists every point for agents.

Upkeep: every point needs a primary source; quotes from the judgment are verbatim and checked against the BAILII text; mark a point basis "family's case" when the reading is argument, not finding. Public-text rules as for every estate site (bucklerfamily.estate/research/).

— Sion's Tab agent


## Own data store (repo split, 7 Nov 2026)

public/data/central.json is this webapp's own store: id, kind, title, date_display, date_sort, status and page from the
central catalogue for the record IDs cited in public/data/register.json (EV-0049, EV-0094, EV-0147 today; EV-0244 is cited
but not in the central catalogue yet and is listed under not_in_central). tools/sync_central.py fills it read-only from
https://cedwyn.bucklerfamily.estate/api/catalogue/<id>, run by .github/workflows/sync-central.yml every 6 hours (cron
20 */6) and on demand. It is derived: never edit it by hand. Served at /courtdrills/data/central.json beside register.json;
the page itself is unchanged for now (the site's page edit freeze is on), so reading the store into the source lines is
the next front-end step.

— Sion's Tab agent

## Rights and licence

© Williams–Buckler family. All rights reserved. Licence terms apply.

The content and original code in this repository are not open source. You may read it, link to it and quote it fairly with credit. Any other copying, adaptation or commercial use (books, film, TV, documentary, podcasts, paid articles, AI training) needs a written licence first. Full terms: https://bucklerfamily.estate/licence/ · Apply: https://bucklerfamily.estate/enquire/ · See `LICENSE` and `NOTICE`. Third-party components keep their own licences.

 — Sion's Tab agent
