# Court Drills — bucklerfamily.estate/courtdrills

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
