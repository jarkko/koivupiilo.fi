# PR #20 independent layout re-review

Verdict: **PASS**, no findings. F1 from the `38b71319` review is closed.

Reviewed HEAD `56ae204921dad4e9130fb41617851f6bff27e5a7`, UI hash `651e660b64482695b60415aec5a0ded37a2ecf19bba7087be0dc737ebc2f87d0`, against `origin/main`. Codex reviewed Claude's implementation. Scope remains layout and interaction on both beta pages, in both regions and themes. Copy and the fixed URL were not assessed or changed. The reviewer made no source, data, termbase or baseline edit, commit or push.

## F1 closure and nearby layouts

At 320 CSS px with a 32 px browser default font, the button remains 154.81 px wide and now measures 104 px tall. The label uses 17.28 px type and occupies 93.63 px across, leaving about 30.6 px inside the fill on either side. Both lines fit; no letter crosses onto the card. Text contrast therefore remains 6.114:1 in light mode and 7.494:1 in dark mode, above the 4.5:1 minimum for this smaller label. `F1-fixed.jpg` shows both languages and themes; `button-detail.json` records measured bounds.

All 72 layout cells pass: both pages, `fi-FI`/`en-GB`, light/dark, 320/390/1440 px, and actual browser default fonts 16/24/32 px. Root sizes remain 16/24/32 px and body sizes 17/25.5/34 px. No install-card or label escape, text clipping or horizontal overflow occurs. The note stays within the card, and the download target remains at least 44 by 44 px.

The fix uses a viewport-sized label only within its narrow media query. Forty-eight additional checks pass around its edges: 311/312/313 px with default text 16 px, 467/468/469 px with default text 24 px, and 319/320/321/623/624/625 px with default text 32 px, in both languages and themes. The query switches at the expected boundaries without loss of text or target size (`boundary-report.json`).

All 48 native desktop page-zoom cells pass at 100/110/125/150/175/200%, across both pages, regions and themes. Effective CSS widths are 1440/1309/1152/960/823/720 px. Native zoom enlarges the label while preserving the complete control. This separately verifies text resizing rather than inferring it from the viewport-sized label at large default text.

## Interaction, marker and baselines

Sixteen fresh keyboard/language round trips pass across both pages, regions, themes and 390/1440 px. Tab reaches the download anchor with its 2 px focus ring and 3 px offset; Enter requests the fixed ZIP destination and the review intercepts it before external contact. Hover and held-press feedback pass with ordinary/reduced motion. Eight new three-frame language-switch strips cover both directions and themes with ordinary/reduced motion; content remains visible. Steps are appended to W0 and W3.

The computed note contrast remains 5.943:1 light / 7.245:1 dark; focus-ring contrast against the card remains 4.823:1 / 6.932:1. The unchanged normal-state ratios remain valid because neither colors nor backgrounds changed.

All 29 built HTML pages were scanned again: exactly the two beta `<html>` elements carry `data-beta-links-ready`, with no other placement. Existing D28 still covers the filled install slot; this fix changes no model, lifecycle or navigation structure.

All sixteen beta baselines retain the SHA-256 recorded at the previous review. Their normal-size slot update and downstream reflow remain intended, and this passing review approves each hash in `baselines_approved`. The new baseline sheet includes both distinct Finnish phone-light region renders.

The prior successful full-site visual result is reused, with its limits recorded in `evidence-reuse.json`: the changed selector applies only below 19.5em, so it is inactive at baseline phone/desktop widths with the default 16 px font. Nineteen of twenty fresh normal card/focus comparisons have identical pixels; one differs at two border pixels by one RGB green level, with unchanged geometry. No new full-site visual run is claimed. The current matrix, exact baseline hashes and before/after sheet support approval at this HEAD.

Five JPEG sheets and bounded JSON preserve the review; bulk captures remain outside committed evidence. No physical-device, screen-reader, Safari, text-only-zoom, app-installation, editorial or full performance review is claimed.

## Final automated results

Current-head `node tools/ds/ds.mjs gate --json` exits 0 with zero errors and 46 warnings. The automated terms check passes; this records the result without editorial assessment. `gate.json` preserves the report and `gate-warnings.md` lists every warning: 19 missing decision Supersedes fields, one missing model-results configuration, one accepted retrofit notice, 17 allowed skip-link target warnings and eight advisory contrast uncertainties. No warning was suppressed.

`node tools/ds/ds.mjs review verify --base origin/main --branch jarkko/ratametsuri-beta-download --json` exits 0 with zero errors. Sixteen expected local warnings comprise one `review.uncommitted-input` and fifteen `review.uncommitted-evidence`, including the two modified walkthrough records. The coordinator must commit the new verdict and evidence before CI can consume them. `review-verify.json` records the accepted review and all warnings.
