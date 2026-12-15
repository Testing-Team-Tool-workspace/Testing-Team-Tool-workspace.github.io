# Current verified state

- Repository: `https://github.com/Testing-Team-Tool-workspace/Testing-Team-Tool-workspace.github.io`; GitHub Pages URL: `https://testing-team-tool-workspace.github.io/` (manual `workflow_dispatch` deploy only; pushes to `main` do not auto-deploy).
- Working branch: `main`. Check `git log -1` for the latest commit.
- Frontend: React/Vite with a Testing Team warm palette (`#D62828`, `#F77F00`, `#FCBF49`, `#EAE2B7` on warm obsidian `#14100E`, with `#003049` blue removed — `Testing Team Task Manager`, verification shield badge, QA matrix splash loader, and testing hero/banner backgrounds). GitHub Pages deploys only when `.github/workflows/deploy-pages.yml` is manually dispatched. Backend: Supabase project `fmwmpbgbmjwlphytfsxd` (org `pjeeqnesytpwwidfwneb`, `eu-central-1`); all 8 migrations applied and `admin-users` Edge Function deployed. Completely isolated from the Hardware production tool (`hardware-workspace` / `xqhxjolkaqqxqblqvrwg`).
- The detailed handoff guide predates recent Gantt releases; use current code and Git history for those features. Existing release and migration guards remain in place.
- Known deployment constraint: earlier SQL Editor changes may not appear in Supabase migration history. Reconcile before any database workflow deployment.
- Gantt project and product rows support manager drag ordering; task rows can be sorted locally by date, status, or name. The eligible assignee directory refreshes while the app is open.
- Blocked tasks do not add to daily weight totals: the Gantt capacity overlay and the Team Workload today-weight badges exclude `status === 'blocked'` tasks (commit `71fbdcd`).
- The Gantt controls show a live Cairo clock with large 12-hour hh:mm:ss AM/PM time above a smaller DD/MM/YYYY date, and the Gantt Today indicator/calculations use `useTodayCairo()` / `getTodayCairo()` so they update across midnight in long-lived tabs.
- The Tools scientific calculator offers Classic, Explorer, and Modern keypad layouts. They share the existing calculation engine; the selected layout is saved in the browser.
- The Notes tool stores each signed-in user's notes in `public.personal_notes`, protected by owner-only RLS. Managers and members can open a prefilled task from a note; viewers can keep private notes but cannot create shared tasks. The note remains after conversion.
- The Tools tab includes an embedded Online Smith Chart with a full-page link. The workspace header wraps its brand, navigation, counts, and actions as browser zoom changes.
- Production migration history was reconciled against existing objects on 16 November 2026. All local migrations through `202611160001_personal_notes.sql` are recorded as applied; the previously missing Brevo retry migration was applied as part of that reconciliation.
- Local untracked user files existed at the start of this setup: `User Guides/`, `hardware-tool-projects.json`, and `production-clear-proof.png`. Preserve them; never stage the JSON or image.

Only write verified facts here. Do not treat historical task counts as a live database check.
