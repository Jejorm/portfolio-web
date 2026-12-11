# Feature: studio-page

## Objective
Add a dedicated JOM Studio page at /studio (EN) and /es/studio (ES), linked from the nav and footer, with its own SEO and hreflang.

## Constraints
- Local only: no commit, push or deploy (explicit user instruction, overrides per-task commits).
- Copy comes only from the user's brief. No prices, Instagram, partner name, RUC or Vikoma.
- Follow DESIGN.md (Kinetic Index): no dashes in copy, radius 0, one accent, `.meta` only for metadata.
- TDD: off (no explicit config). Runner: pnpm test (Playwright), plus pnpm lint and pnpm build.
- Route: inline (parent). Delegation skipped because the session instructions forbid spawning agents unprompted.

## Tasks
- [x] T1 Layout: optional `alternates` prop for hreflang
- [x] T2 i18n keys (nav, footer, studio.*) in en and es
- [x] T3 Navigation: Studio link, hash links and language switcher aware of /studio
- [x] T4 Footer: Studio link and formal-name variant
- [x] T5 Studio.astro component and both page shells
- [x] T6 E2E tests for /studio
- [x] T7 Verify: lint, build, test, browser check
- [x] T8 Audit fixes: email no longer splits mid-word in Contact (spans the full row, `overflow-wrap:anywhere` instead of `break-all`); Languages value matches the size of the other values
- [x] T9 Sitemap i18n: `sitemap({ i18n })` so every URL lists its en/es alternates (affects the whole sitemap)

## Evidence
- pnpm lint ok; pnpm build ok (sitemap lists /studio/ and /es/studio/, hreflang correct); pnpm test: 72 passed, 2 failed (main.spec "announce the copied email", fails identically on the untouched baseline: Vite dev "Outdated Optimize Dep" 504 stops the Layout script; production build reveals the hero fine).
- No commit, push or deploy (per instruction).

## Next step
Report to the user. Commit, push and deploy are the user's decisions.
