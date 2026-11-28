# PR 9 F1 re-review

Reviewed head `a9aaf5561b12861eda218185aa5a491cfecb826e`, UI hash `7ad3e7fddb2ea5b35e6360ab18d557c51a1bfbd0ccb6ea0221074a9f8e6eb5d1`. Independent GPT reviewer; Claude implementation. Scope remains layout/UX, with no wording judgement.

The only source delta since the independently reviewed `f618179` is two CSS additions scoped to `.bp-links .apply`: max-width/min-width containment, and reduced horizontal padding within the existing narrow-width media query. The model, install data, layouts, strings, course script, navigation, product page and baselines are unchanged. The new selector does not match anything in the empty install slot or on the product page.

Fresh checks use a production build with the same authorised test URL in the install data slot. `walk.mjs` is the earlier independent harness copied into this evidence directory, with button/row rectangles added and keyboard journeys extended to the 32 px default font. The rendering matrix covers both routes, regions and appearances at 390/768/1440/320 with default 16, plus 390/1440 with actual default 32. It checks internal/document overflow, target geometry, readiness/noindex, focus, skip, the language round trip, intercepted mailto activation, and intercepted install-link activation. Screenshots include the affected live button at large text and focused controls.

Fresh result: **48 layout cases and 16 journeys pass, zero errors**. In every former F1 case, button and row share x=116.1875 and width=224.8125; the card spans x=91.1875 through x=366, restoring a 25 px inset on each side. Body text computes to 34 px under the actual 32 px default. The two-line labels remain readable and focused outlines stay visibly clear of the card edge. `F1-fixed-*.jpg`, the default-32 full captures, focused-action screenshots and `ready-report.json` record this.

## Evidence carried forward

The task authorises reuse where nothing changed. The following committed `bc5730e7` evidence remains applicable:

- `soon-report.json` and its 48 screenshots for the unchanged empty state; `restored-contracts.json` for its original readiness/sitemap observations, with fresh restored-build checks recorded here too.
- `zoom-report.json` and physical-surface 200 percent first/help captures: the empty slot, layouts and typography are unchanged, so all 48 native page-zoom cases retain their evidence.
- `live-product-orca.jpg` and product-page matrix: no matched selector or product content changes.
- `contrast-check.json` and footer captures: the computed foreground/background pairs and footer structure are unchanged.
- `quality-assessment.md`: the F1 repair changes no instruction hierarchy or visual checkpoint. All three critique answers, O-beta1/S-beta1 and their counter-argument carry forward; no duplicate opportunity is introduced.
- All sixteen previously inspected added baselines. Each current SHA-256 was checked against the committed prior manifest; `baseline-manifest.json` records the exact matches. The passing verdict grants their approval now that F1 is resolved.

The earlier failed verdict is historical evidence, not the new verdict. The fresh result and exact next action are stated in `handoff.md`. No claim is made for Safari, real hardware, screen-reader speech, a mail-client round trip, downloading or installing the app. No source/baseline/copy edit, commit or push is part of this review; the authorised temporary install-slot mutation is restored before handoff.

## Final checks

The current-head restored-source `ds gate --base origin/main` passes with zero errors and 47 warnings: 19 missing Supersedes, one model-results setting, one D20 retrofit notice, 17 allowed skip-link targets, six inherited 404 contrast uncertainties and three beta contrast uncertainties. These are the same categories/counts as before; the beta glyph/footer selectors and colour pairs did not change, so their earlier manual contrast assessment applies. `gate.json`, `gate.stderr` and `gate-warnings.md` retain the full result and every warning. `review verify --base origin/main` passes with no schema, independence, evidence, baseline or verdict errors; only the expected uncommitted-input/evidence warnings remain. `git diff --check` passes, source/baselines are clean, and `contracts.json` confirms the restored empty state without the readiness marker or test URL.
