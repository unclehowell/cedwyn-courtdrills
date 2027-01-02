# Agent notes — Court Drills (cedwyn-courtdrills)

Rules for agents that read, edit or release this repository.

## Standing rules

- Suspected, not alleged. Do not state a suspicion as a finding.
- Catalogue evidence only Parcel A/B/A1/C plus root-title links. Everything else stays in the Kissed Frogs quarantine.
- Dashboard landing: gauges and bars only, with labels and stats only. No body text or prose on the landing. All explanatory text goes in the modal, shown only on selection of a gauge, bar or label.
- Design standard: Cedwyn Brand guideline v0.1.0, as of 2027-01-01 (https://github.com/unclehowell/cedwyn-brand). Check the guideline version and as-of date before changing any webapp, and record them in the PR. Keep the shared BucklerFamily header, footer and day/night theme; visual QA must confirm them. Use glass panels, floating cards, soft shadows, 16–24 px radii, tiny sans labels, tabular numerals and safe pointer motion.
- Proper release: semver bump, CHANGELOG entry, README and agent.md in the same PR, Cloudflare preview link in the PR before deploy, rollback plan in the PR.
- No merge, deploy or publish without owner approval. One approval bundle only.
- No public URL until the page is live and rendered on the apex AND the github.io mirror.
- Proton Mail is never published.
- Never assign Tab.
- PR only. Update the pending PR; do not open a parallel PR or trigger a parallel preview redeploy.
- O04 wording stays cautious (press dates are report dates, not proof of the decision day). Change it only when the owner directs, in the same PR.
- Auto-merge only after 4 hours of idle time; activity resets the timer.

## Data rules

- `public/data/register.json` is the single source of truth for the 23 points.
- `public/data/central.json` is derived and read-only. Never hand-edit it; `tools/sync_central.py` rewrites it.
- `public/data/slice.json` is generated. Never hand-edit it; rebuild with `tools/build_slice.py`.
- A cited record missing from `central.json` is listed in `missing_from_central`. Never invent it.
- When `register.json` changes, keep `public/index.html` and `public/llms.txt` in step.

## Update steps

1. Edit `public/data/register.json` only (and `public/index.html` / `public/llms.txt` when the points change).
2. Run `python3 tools/sync_central.py`, then `python3 tools/build_slice.py`.
3. Check counts reconcile: 23 points (18 on record, 5 the family's case), 10 P / 8 M / 5 O, 8 cited evidence records, slice sha256.
4. Bump the patch version in `register.json`, update the version line in `llms.txt`, add a `CHANGELOG.md` entry, update `APP-README.md`, `README.md` and this file.
5. Check the front end against the brand guideline: gauges, bars, labels and stats only on the landing; explanatory text only in the modal; shared header, footer and day/night theme present. Visual QA at desktop and mobile widths plus the modal selection test.
6. Open or update one PR with the preview link, the preview deployment ID and the rollback plan (delete the preview deployment). Wait for owner approval.
7. After approval: merge, re-release with a PATCH bump (+0.0.1), then check the apex renders. Publish and check the mirror only when the owner has enabled it, then share one URL.

## Preview and QA (PR #8, 2 January 2027)

- Preview URL: https://b122eaa7.bucklerfamily-courtdrills.pages.dev/ (branch alias: https://freebuff-slice-refresh.bucklerfamily-courtdrills.pages.dev/).
- Preview deployment ID: `b122eaa7-c757-44ee-8304-dc4df5fb2057` on the existing Cloudflare Pages project `bucklerfamily-courtdrills`, branch `freebuff/slice-refresh`, environment `preview`. Non-production; production is untouched.
- Rollback of the preview: delete deployment `b122eaa7-c757-44ee-8304-dc4df5fb2057` on project `bucklerfamily-courtdrills` (Cloudflare dashboard or API). That removes the preview only; `main` and the apex stay as they are.
- Why the existing project: the Cloudflare account is at the Pages project limit (HTTP 400, 8000027) and the Workers Free limit of 100 (HTTP 403, 10037). The three Cloudflare handles offered in this workspace all resolve to the same account `42a4a8d7bfb96321118ada213638d050` (`Hywelapbuckler@gmail.com's Account`); the second Google-sign-in account (Sion) is not connected. A separate preview project or Worker cannot be created until a slot is free or that account is connected.
- Visual QA 2 Jan 2027: desktop 1440 px and mobile 390 px, day and night themes; shared header (`.ghf-v2`: WALES, PATAGONIA, ‹ COURT DRILLS ›) and footer (8 legal links) present; 4 gauges, 3 category bars, 8 year bars; no horizontal overflow; modal selection tested for gauge, category bar, year bar and point; mobile modal fits the viewport; deep link `#P02` opens the point modal; O04 wording unchanged and cautious. Screenshots: `qa-desktop-day.png`, `qa-mobile-day.png`, `qa-mobile-modal.png`, `qa-desktop-night.png` in the chat workspace.

## Current blockers

- github.io mirror: 404; `has_pages: false`. Owner decision: do not enable Pages.
- Cloudflare Pages project `bucklerfamily-courtdrills` is documented with source branch `courtdrills`, while the repo default branch is `main`. Check the branch setting before deploy.
- `WATCH_SEAT_TOKEN` is not in this chat's environment. Watch MCP write tools need a bearer token. GitHub (PR #8) is the fallback channel.
