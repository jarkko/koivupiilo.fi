# PR 16 independent UX defect review

Reviewed source head `64dcb15fe2cc676cbefcb63e273f269a95cbc2e7`, branch `jarkko/large-text-overflow`, UI hash `ffd4fb1bf6fc03670c1ac8f68a74e65565a7bb387ed950b73c3f41db5d85f260`. Fresh GPT reviewer of the Claude implementation; task `task_0da0a2e8b42b`, dispatch `ctx_850c811bc87c`. The coordinator owns push and the remaining PR workflow.

## Scope and method

I read AGENTS.md, the design kit, model, house rules, termbase, strategy and web/WCAG/interaction checklists, and the canonical kit `guides/ux-review/SKILL.md`. D19/D23 govern the current routes and voice. The approved production appearance and baselines provide the visual reference. This review judges geometry and the technical effect of discretionary characters. It makes no Finnish editorial verdict under D23. The Finnish skill informed the limited compound-seam check requested in the dispatch; the English writing follows stop-slop. I changed only review files and evidence.

The production build `BRIDGETOWN_ENV=production bundle exec rake deploy` exited 0 (`build-result.json`). Notices: npm unknown user config `14.18`, stale baseline-browser-mapping data and stale Browserslist data. I changed no dependencies.

`native-review.mjs` uses fresh Chrome profiles with actual browser `default_font_size` values 16 and 32. Orca lacks this preference, so native Chrome supplements the embedded-browser journeys. I reused the existing output server at `127.0.0.1:4190` after rebuilding production output. Native contexts block external requests. No real analytics event or email was sent.

## Layout result

All 17 configured routes at 320/390/1440 CSS px, light/dark and defaults 16/32 pass: **204 cases, zero horizontal overflow, zero text rectangles outside the viewport, zero header/footer link overlaps**. `native-report.json` records the measurements and full screenshot paths. Twelve `matrix-*.jpg` sheets cover the complete matrix; four `targets-*.jpg` sheets show the changed offer names and email buttons. The sheets crop or resize existing captures; full captures remain under `shots/`.

I reversed the changed CSS declarations and removed the two new soft hyphens inside the running browser. All **102 default-size element geometry comparisons are exact**, including document height. This checks both shared classes throughout the site. The first harness used the stricter `overflow-wrap: normal`; I corrected the harness to restore `inherit`, which gives the original computed `break-word` from body, then repeated the 102 comparisons (`default-comparison.json`, also reflected in `native-report.json`). At 320/default32 the exact inherited-rule reversal reproduces **61 px coaching overflow and 21 px Studio overflow**; restoring the fix reduces both to zero (`exact-reproduction.json`). The Studio button caps horizontal padding at 24 px while the label and hit area continue to grow. The compound headings use their intended seam when constrained; neither needs an arbitrary break in the measured matrix.

Some initial JPEG comparisons differ in paint pixels despite identical geometry. `text-and-pixels.json` quantifies all 41 pairs: at most 0.0067% of pixels differ by more than 16 luminance levels. The focused settled PNG current/prior comparisons on both affected Finnish pages have **zero differing pixels** at default 16. The restored control capture differs by one low-intensity pixel on Studio and zero on coaching. This review does not treat screenshot byte inequality as a layout change. The pinned visual comparison supplies the separate baseline check.

All **48 native page-zoom cases** at 100/110/125/150/175/200%, 1440 desktop, both themes and the four FI/EN Studio/coaching pages preserve content without horizontal scroll. Eight full 200% captures remain under `shots/zoom200-*`. All **16 increased-text-spacing cases** at 320 px, both themes/defaults and those four pages pass. Eight actual Tab walks reach the email controls with visible focus and targets at least 44×44. No screenshot or simulator result claims hardware, Safari or speech output testing.

The two old entry routes `/tyot/` and `/en/work/` also pass **24 width/theme/font cases** and reach their expected product-list destination (`redirects-report.json`). Archived KVNN client mockups remain outside the kit's site/review scope.

## Discretionary characters and copying

The new U+00AD characters occur only inside the two descriptive service headings on `/valmennus/`. Neither enters the page title, metadata, canonical/alternate URLs, link destinations, attributes or structured data. The rendered-output parser also checks existing soft hyphens elsewhere; it finds none in head content or attributes (`text-and-pixels.json`). Existing product-page and ignored KVNN text occurrences are separate from this change.

Browser selection **does retain one U+00AD per service name** in both themes and defaults; this is recorded without claiming that clipboard text is sanitized. These are descriptive headings, not identifiers or values submitted to another service. The email address and mailto subject remain clean. Orca's native browser find locates both full compound names entered without the discretionary character (`browser-find.json`). I found no consequential copy/metadata leak in this use. A consumer comparing copied body text byte for byte would still need to normalize discretionary characters; the site does not make that comparison. I did not replace or inspect the user's system clipboard.

## Executed journeys and continuity

`orca-journeys.json` records **81 CLI observations and 22 actual link activations**. I opened the Finnish front in dark mode, activated `Valmennuksesta tarkemmin`, inspected the offers/contact section, activated `Kaikki tuotteet`, and inspected the sports products. I switched each of the eight page pairs to English and back, preserving the route all sixteen times. At English desktop/light I activated `About the studio`, inspected the email action and its subject, then activated `Company` and checked the company facts. I also followed `Tuotteet` → `Ratametsuri` and inspected the product state. I inspected Studio/coaching email controls in both languages and the company destinations. The mail client and external product sites remain outside this scoped regression review.

The journey script initially assumed two link labels; it stopped before acting when it could not find them. I read the actual labels, corrected the script to `In English` on product pages and `About the studio` on the English front, then resumed the remaining observations. The execution log preserves both harness errors and the final successful completion. Neither was a product failure.

`transitions-report.json` and `transition-strips-font16.jpg` / `transition-strips-font32.jpg` record **32 before/about-300-ms/settled strips** for front-to-Studio/coaching navigation, both languages, appearances, defaults and normal/reduced motion. The midpoint times are recorded. I found no blank frame, wrong-language state or new discontinuity. The static CSS/copy change introduces no form, loading, disabled, error, destructive, offline mutation or saved-data lifecycle state.

The executed affected portions of W0–W4 are recorded under `.ds/reviews/steps/`. I checked company destinations as additional coverage without claiming a new external-product-footer certification of W5. Existing model D22/D23 exceptions still apply to reply-time/capacity requirements.

## Automated checks and verdict

**PASS: no new defect.** The owned design gate exits 0 with zero errors and **47 inherited warnings**: 19 `model.decision-no-supersedes`, one `model.no-results`, one `retrofit.baselined`, 17 `invariants.tap-target` and nine `a11y.color-contrast`. `gate-warnings.md` lists each warning; `gate.json` contains the results. The target warnings concern documented keyboard-only skip links; the contrast warnings require manual checks on existing elements. This diff changes no text, background or focus colour. No warning, budget, baseline or retrofit entry was weakened.

The independent pinned visual comparison exits 0 with no findings (`visual.json`), across the configured routes/widths/themes/regions; I changed no baseline. Final review verification is recorded in `review-verify.json` after the review/evidence commit. The diff adds no screen, flow, object, lifecycle, navigation or vocabulary; `review verify` therefore requires no quality critique. Production deployment, external-device validation and full Lighthouse recertification belong to their normal workflow and are not claimed here.
