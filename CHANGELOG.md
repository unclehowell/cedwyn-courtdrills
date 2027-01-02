# Changelog

All notable changes to Court Drills (cedwyn-courtdrills). The format follows Keep a Changelog; versions use semantic versioning (MAJOR.MINOR.PATCH).

## [1.1.1] - 2027-01-01

Patch release: data rebuild only. No content, point, ID or link changes.

### Changed

- `public/data/slice.json` rebuilt with `tools/build_slice.py` from `public/data/central.json` (synced 2026-12-29):
  - `counts.central_fields_held`: 4 -> 8 (all 8 cited EV records now hold their central fields).
  - `missing_from_central`: 4 -> 0. EV-0103, EV-0105, EV-0122 and EV-0225 are now in `records`.
  - `central_synced_utc`: 2026-11-08T06:08:48Z -> 2026-12-29T07:15:12Z.
  - `sha256`: `3a19242b6a7b55689548b7309d2b0dcfb2be476c808ba045a67236e838a62af5` (1.1.0) -> `8beafa345117dbc1e7364ea2910def5ccc84c6c73029068e2ed486253bca6e7c` (1.1.1). The earlier data-only rebuild (before the version bump) had `60dbe553399c11ee0c3cc5867a8249a8faab8bdf092d4cbab37172489e17bab6`.
- `public/data/register.json`: `version` 1.1.0 -> 1.1.1, `built` 2026-12-27 -> 2027-01-01.
- `public/data/slice.json`: `register_version` 1.1.1, `built` 2027-01-01 (from register.json).
- `public/llms.txt`: version line now 1.1.1, built 2027-01-01.
- `public/sitemap.xml`: `lastmod` 2027-01-01 for register.json and llms.txt.

### Added

- `CHANGELOG.md` (this file).
- `agent.md`: agent rules and data update steps for this repository.

### Documentation

- `APP-README.md`: v1.1.1 entry added.
- `README.md`: current version and pointers to CHANGELOG.md and agent.md.

### Dashboard landing (owner feedback, 2 January 2027, same PR #8)

- Landing rebuilt as a dashboard of gauges and bars only, with labels and stats only and no body text or prose: 4 gauge cards (points 23, on the record 18 / 23 = 78%, family's case 5 / 23 = 22%, central fields held 8 / 8 = 100%), 3 category bars (procedural unfairness 10, court mistakes 8, other miscarriages of justice 5) and 8 chronology bars (1955–1988).
- All explanatory text moved into the modal, shown only when a gauge, bar or label is selected: the about/status text, basis definitions, category and proceeding text, the 8 EV records, and for each point the what happened, quote, why it matters and sources. Deep link `#<point id>` still opens the point modal.
- Built to Cedwyn Brand guideline v0.1.0, as of 2027-01-01 (https://github.com/unclehowell/cedwyn-brand): glass surfaces with solid fallback, floating cards, two-layer soft shadows, 16–24 px radii, tiny sans labels, tabular numerals, glass modal, fine-pointer tilt (off on touch and reduced motion). Shared BucklerFamily header, footer and day/night theme kept from `ghf-boot.js` (`data-ghf-native="auto"`; day tokens light, night tokens dark).
- Front end split into small self-contained assets: `assets/dashboard.css`, `dashboard-hero.css`, `dashboard-charts.css`, `dashboard-modal.css`, `dashboard-responsive.css`, `dashboard-core.js`, `dashboard-detail.js`, `dashboard-view.js` and `dashboard.js`. `public/index.html` rewritten; `public/llms.txt` updated to describe the dashboard and modal.
- Cloudflare preview (non-production deployment on the existing project `bucklerfamily-courtdrills`, branch `freebuff/slice-refresh`): https://b122eaa7.bucklerfamily-courtdrills.pages.dev/ (alias https://freebuff-slice-refresh.bucklerfamily-courtdrills.pages.dev/). Deployment ID `b122eaa7-c757-44ee-8304-dc4df5fb2057`.
- Verified 2 Jan 2027: asset sha256 values match local files; `/` 200; browser at desktop 1440 px and mobile 390 px, day and night themes; shared header (`.ghf-v2`) and legal footer (8 links) present; 4 gauges and 11 bars render; no horizontal overflow; modal selection tested for gauge, category bar, year bar and point; mobile modal fits; `#P02` deep link works; O04 wording unchanged and cautious.

### Unchanged

- 23 points (18 on the record, 5 the family's case), 10 procedural unfairness, 8 court mistakes, 5 other miscarriages of justice.
- 8 cited evidence records: EV-0049, EV-0094, EV-0103, EV-0105, EV-0122, EV-0147, EV-0225, EV-0244.
- `public/data/central.json`, point text, O04 wording, sources and links.

### Notes

- Not deployed. Draft PR #8 only. No merge or publish without owner approval. Apex remains live 1.1.0.
- Cloudflare preview: https://b122eaa7.bucklerfamily-courtdrills.pages.dev/, deployment ID `b122eaa7-c757-44ee-8304-dc4df5fb2057` on project `bucklerfamily-courtdrills` (preview environment, branch `freebuff/slice-refresh`). A separate preview project or Worker could not be created: the account is at the Pages project limit (8000027) and the Workers Free limit of 100 (10037); all three connected Cloudflare handles resolve to the same account. The second Google-sign-in account (Sion) is not connected.
- github.io mirror: 404, `has_pages: false`. Pages enablement is an owner decision and is not done by this release.

### Rollback

- Preview rollback: delete preview deployment `b122eaa7-c757-44ee-8304-dc4df5fb2057` on project `bucklerfamily-courtdrills` (Cloudflare dashboard or API). That removes the preview only; production and `main` are untouched.
- Before merge: close PR #8. `main` and the live site are unchanged.
- After merge: revert the PR #8 merge commit on `main` (GitHub "Revert" on PR #8, or `git revert -m 1 <merge-sha>`). That returns the landing and `slice.json` to the 1.1.0 state: `central_fields_held: 4`, `missing_from_central` = EV-0103, EV-0105, EV-0122, EV-0225, `register_version: 1.1.0`, the old sha256, and the old plain register page; `register.json`, `llms.txt` and docs return to 1.1.0.
- After deploy: after the revert lands on `main`, Cloudflare Pages rebuilds the apex. Check `https://bucklerfamily.estate/courtdrills/data/slice.json` shows the old counts again. Keep the mirror unpublished until the release is rechecked. No force-push; no parallel PR.

## [1.1.0] - 2026-12-27

### Changed

- Apex address throughout; retired subdomains and WordPress links removed (Strasbourg decision now EV-0122).
- Range corrected to 1955–1989 and the records since; status line added (public enquiry; suspected, not a finding; set-aside threshold not met).
- M08 gains the 1841 tithe occupation evidence with the Bute-landowner cut against it.
- O04 press dates no longer presented as the decision day.
- O05 gains ATISN 26-0080.

### Added

- `public/data/slice.json` (generated by `tools/build_slice.py`) and `FLYWHEEL.md`.

### Notes

- Points unchanged at 23 (18 on the record, 5 the family's case).
- `public/data/central.json` was stale (8 Nov 2026) at this release; refreshed 2026-12-29.
- github.io fallback mirror was 404 on 27 Dec 2026; publish and verify in the same bundle.
