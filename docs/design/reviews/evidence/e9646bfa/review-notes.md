# PR #20 merged-layout review

Verdict: **PASS**, no findings. F1 remains closed with the merged walkthrough.

Reviewed HEAD `7abb4332d56d7a5d37df732dcb282db69a688227`, UI hash `e9646bfac138b00fddad8d25216a3e5357cf5690ad1bf049aa9f7734cbcabe11`, against `origin/main`, after merge `267e4f2` and baseline refresh `7abb433`. Codex reviewed Claude's implementation. Scope covers layout and interaction on both beta pages, including the combination of the live install slot and PR #12's walkthrough. The reviewer did not assess or alter copy, the fixed URL, source, data, termbase or baselines, and made no commit or push.

## Combined layout

All 72 layout cells pass: both pages, `fi-FI`/`en-GB`, light/dark, 320/390/1440 px, and actual browser default text 16/24/32 px. Root sizes remain 16/24/32 px and body sizes 17/25.5/34 px. No install-card or label escape, text clipping or horizontal overflow occurs. The note stays within the card and the download target remains at least 44 by 44 px.

F1's eight original cells still pass. At 320 CSS px with 32 px default text, the button measures 154.81 by 104 px and the label occupies 93.63 px across, leaving about 30.6 px inside the fill on either side. Both lines retain the button's text contrast. `install-and-F1.jpg` and `button-detail.json` record the result.

Thirty-six additional checks cover the merged walkthrough at 320/390/1440 px, default text 16/24/32 px, and both languages/themes. They measure the introduction, install card, walkthrough, support card and footer; no section intersection occurs. Walkthrough text-node rectangles remain within the viewport, and all grouped keycaps fit their boxes. These checks cover four keycap groups per cell. `combination-report.json` records the geometry without assessing the instructions' wording or meaning.

On phones, the live install card precedes the walkthrough and the support card follows it with clear spacing. On desktop, the install/support column remains beside the walkthrough without overlap. The longer merged content retains the established heading and paragraph rhythm. `merged-pages.jpg` shows complete normal layouts; `walkthrough-large-text.jpg` shows section crops at the largest default text, including the narrowest cell. The crop edges in that evidence sheet are screenshot boundaries, not page clipping.

All 48 native desktop page-zoom cells pass at 100/110/125/150/175/200%, across both pages, regions and themes. Effective CSS widths are 1440/1309/1152/960/823/720 px. No text loss or overflow occurs; browser zoom enlarges the label while preserving the complete control.

## Interaction, marker and baselines

Sixteen fresh keyboard/language round trips pass across both pages, regions, themes and 390/1440 px. Tab reaches the download anchor with a visible 2 px focus ring and 3 px offset. Enter requests the fixed ZIP destination; the review intercepts that request before external contact. Hover and held-press feedback work with ordinary/reduced motion. Eight new three-frame language-switch strips cover both directions and themes with ordinary/reduced motion; content remains visible. Steps are appended to W0 and W3. This static anchor has no application loading, validation, disabled or error state.

Button text contrast is 6.114:1 light / 7.494:1 dark, note contrast 5.943:1 / 7.245:1, and focus-ring contrast against the card 4.823:1 / 6.932:1. `contrast.json` records computed values.

The repeat scan of all 29 HTML pages finds `data-beta-links-ready` on exactly the two beta `<html>` elements, with no other placement. Existing D28 covers the slot behavior. The merged layout introduces no new model, lifecycle or navigation change relative to current main.

All sixteen new beta baselines were inspected against current `origin/main` and are approved individually by SHA-256. The expected changes are the live install note/button and downstream vertical reflow beside or before the merged walkthrough. `baseline-manifest.json` records every file, dimensions and changed bounds; the baseline sheet shows before/after details and `merged-pages.jpg` shows full current pages.

Seven of eight region-paired baseline images have identical pixels. The English dark desktop pair differs in 245 pixels within x=126–141, y=242–838, along the decorative gutter; text, cards and their geometry are unchanged. Both gutter variants were inspected in the baseline sheet and approved by their own hashes. `baseline-region-pairs.json` records those comparisons. No previous-head baseline approval was carried forward to the new files.

Five JPEG sheets and bounded reports preserve this review; bulk captures remain outside committed evidence. No physical-device, screen-reader, Safari, text-only-zoom, app-installation, editorial or full performance review is claimed.

## Automated gate

Current-head `node tools/ds/ds.mjs gate --json` exits 0 with zero errors and 46 warnings. The automated terms check passes; this records the result without editorial assessment. `gate.json` preserves the report and `gate-warnings.md` lists every warning: 19 missing decision Supersedes fields, one missing model-results configuration, one accepted retrofit notice, 17 allowed skip-link target warnings and eight advisory contrast uncertainties. No warning was suppressed.

Fresh full-site `node tools/ds/ds.mjs run visual --json` exits 0 with no findings (`visual.json`). This verifies the re-recorded baselines at the merged HEAD; no previous-head visual result substitutes for this run.

Final `node tools/ds/ds.mjs review verify --base origin/main --branch jarkko/ratametsuri-beta-download --json` exits 0 with zero errors. Seventeen expected local warnings comprise one `review.uncommitted-input` and sixteen `review.uncommitted-evidence`, including the two modified walkthrough records. The coordinator must commit the new verdict and evidence before CI can consume them. `review-verify.json` records acceptance and every warning.
