# PR 14 independent re-review

**Verdict: PASS.** The previous desktop F1 is resolved, the original large-font phone fix still passes, the all-route visual check passes and the owned design gate passes. No new finding or baseline approval is needed.

Reviewed source head `a12706c459c9ef5762f9bb8a34be458080c00235`, UI hash `43c4ff42c258c2bfdae9ec5916e4beae6ba6d5738a68639bdfab8a344e34280c`, branch `jarkko/header-overlap`. Independent GPT reviewer of the Claude implementation; dispatch `ctx_e359dec66022`, task `task_6238e091a77b`. Review/evidence edits only; no push, branch switch, source/configuration/baseline changes or approval of unrelated work.

## F1 verification

The only source change since the failed review is desktop margin accounting. The nav now uses `margin-inline: auto 0` and the separate language link uses `margin-inline-start: var(--sp-2)` inside the existing desktop media query. No phone, interaction, state, content or motion rule changed. Applicable instructions, the kit, model and checklists have not changed; their previously read instructions remain applicable. The current review preflight requires a defect verdict only, with no quality critique.

Fresh production deploy build passes. Fresh native review covers all 13 shared-header routes at 320/390/1440, light/dark and actual Chrome default fonts 16/32: 156 layout cases, zero header overlap and zero out-of-bounds header controls. The 52 desktop previous/current comparisons have exactly equal x/y/width/height for every header link, and equal main-content start. The previous version is reconstructed from `origin/main`'s exact header structure, stylesheet and token bytes, with the same self-hosted font. Representative desktop FI link x positions: 120, 997.96875, 1078.359375, 1144.90625, 1242.53125, 1328.328125 CSS px, matching the coordinator's rounded live positions. This independently resolves the prior review's desktop F1.

Fresh native browser zoom uses Chrome Appearance → Page zoom at every offered 100/110/125/150/175/200% step across all shared-header routes and both themes: 156 cases, no page overflow, header overlap or out-of-bounds controls. This uses native browser zoom, not CSS zoom or an injected root font size. Fresh native keyboard checks cover 320/390/1440, FI/EN Studio, both themes and defaults 16/32: 24 cases, the seventh stop is always the language link with a visible in-bounds focus ring, and Enter preserves the page in the other language.

## Explicit evidence reuse

`reuse-validation.json` compares all 104 phone cases against `92ebf6a3`: header, wordmark, language-link and nav geometry, link labels/destinations/states, main-content start, and overflow are exactly identical. The desktop media-query-only fix therefore preserves the already inspected phone wrapping, hover/current-page styling, target sizes and contrast. The prior review's `state-report.json`, `contrast.json`, 16 timed before/about-300-ms/after phone language-switch strips (normal/reduced motion, both languages/themes/defaults), `transition-strips.jpg`, and 36 actual same-page language round trips remain valid. Header DOM and destinations are unchanged; fresh native keyboard geometry covers the changed desktop presentation.

The inherited 320/default-32 body overflow is also unchanged: 12 px on the front page and most shared-header routes, 21 px on Finnish Studio and 61 px on Finnish coaching. The prior old-CSS/header comparison proves inheritance, and the fresh measurements reproduce the same amounts. This is outside the PR; header links remain entirely in bounds. Native page zoom separately conforms throughout 100–200%.

No existing Finnish/English wording is edited or given an editorial verdict. No new screen, object, lifecycle, destination, term, content claim, third-party service, theme toggle or user-data mutation is introduced. Safari, screen-reader speech, real devices and a fresh full Lighthouse/CI run are unclaimed. Exact executed W0/W3 actions remain in the prior review's notes; fresh Orca journeys and native keyboard runs supplement them for this head. The dispatch restricts edits to verdict/evidence files, so walkthrough notes remain here rather than altering shared steps files.

## Fresh browser and visual results

The fresh all-route visual comparison exits 0 with no findings, covering the kit's full route/region/theme/width matrix, including `/404.html` desktop/dark in fi_FI and en_GB. No baseline was updated. The prior desktop F1's two failing cells now pass.

Eight fresh Orca keyboard/Enter walks cover FI/EN Studio, 390/1440 and light/dark. The seven stops remain skip link, home, four places, then `English`/`Suomeksi`; Enter switches the same Studio page. The first-settled captures took 474–548 ms, recorded honestly rather than called 300-ms frames. The existing embedded-browser `:focus-visible` limitation remains visible in its raw observations; the 24 fresh native Chrome keyboard cases establish visible rings. Desktop hover freshly shows the outlined lenticel while the current Studio marker remains filled and the other-language link has no `aria-current`; see `desktop-hover-state.json` and `desktop-hover.png`. The 404 dark desktop was also inspected freshly in Orca; `orca-404-desktop-dark.png`.

## Gate and verification

A gate process was already running at review start, but its owner/head/result could not be established. The coordinator confirmed it had no reusable report and requested an owned current-head gate. The owned gate against the successful deploy build exits 0: zero errors, 47 inherited warnings. Counts are 19 model.decision-no-supersedes, 1 model.no-results, 1 retrofit.baselined, 17 invariants.tap-target and 9 a11y.color-contrast; `gate-warnings.md` retains every warning. No earlier unverified gate result is used as evidence, and no failing check was rerun to obtain green. The review browser and local server are closed. The verdict and all newly cited evidence are committed; final `review verify` is recorded in `review-verify.json`. The coordinator owns the remaining PR/CI/merge gates.
