# PR #20 independent layout defect review

Verdict: **FAIL**, one blocking finding, F1.

Reviewed HEAD `5e8d6bb9fedd5753ce388e746b72e13ed2b74ed7`, UI hash `38b713193e7643e7b7f0f74bfd8078d180bc099d8d02a13ff528b607eacf2d5e`, against `origin/main`. Codex reviewed Claude's implementation. This review covers layout and interaction on the two beta pages. The reviewer did not evaluate or alter copy, the fixed download URL, page source, data or baselines, and made no commit or push.

## F1: enlarged label extends beyond its button

At 320 CSS px with a 32 px browser default font, the download label's second line extends beyond the filled button on both pages, in both regions and both themes. The button occupies x=116.19–271.00, width 154.81 px; its text occupies approximately x=101.49–285.70, width 184.22 px. Each end extends about 14.7 px beyond the fill. The button's 34 px label remains whole in the DOM but loses contrast where letters cross onto the card: 1.268:1 in light mode and 1.081:1 in dark mode, below even the 3:1 large-text threshold (WCAG 1.4.3).

Keep the fixed labels and URL. Make the install button accommodate enlarged text within its fill, for example by adjusting narrow-layout padding/available width or allowing the long label word to wrap. Recheck both pages at 320 px / 32 px default text and repeat the affected gates. The issue occurs in eight of the 72 layout cells. No page-level horizontal scrollbar occurs, so an overflow-only check misses it.

`F1-button-overflow.jpg` shows all four page/theme combinations in viewport captures. `button-detail.json` records actual text and button bounds; `contrast.json` records computed contrast. `large-text-and-zoom.jpg` places the failing 320 px cards beside passing 390 px, desktop and native 200% zoom states.

## Coverage and passing observations

The reviewer inspected both pages live and measured 72 layout cells: both routes, both regions, light/dark, 320/390/1440 px, and actual browser default fonts 16/24/32 px. Root sizes were 16/24/32 px and body sizes 17/25.5/34 px. The remaining 64 cells show no button-text escape, card overflow or off-screen text. The install note reflows inside the card in all cells. At default text the note-to-button gap is about 16 px and the button is at least 52 px tall. The English label wraps inside the button at 320 px without loss at default text.

All 48 native desktop page-zoom cells pass: both pages, regions and themes at 100/110/125/150/175/200%. Effective widths are 1440/1309/1152/960/823/720 CSS px, with the corresponding zoom/device-pixel ratios recorded in `layout-report.json`. This result does not clear the separate combined narrow-width/default-text defect.

Sixteen keyboard and language round trips cover both pages, regions, themes and 390/1440 px. Tab reaches the download anchor after the skip and language links, with a visible 2 px focus ring and 3 px offset. Enter requests the fixed ZIP destination; the review intercepted that request before contacting the external host. Download-server behavior, ZIP contents and app installation are outside scope. Hover and held-press feedback work with ordinary/reduced motion. This static anchor has no application loading, validation, disabled or error state.

Normal-state button text contrast is 6.114:1 light / 7.494:1 dark, note contrast 5.943:1 / 7.245:1, and focus-ring contrast against the card 4.823:1 / 6.932:1. Eight language-switch strips cover both directions and themes with ordinary/reduced motion; each contains before, 301–304 ms and settled frames. No blank content frame was found. W0's beta first-arrival portion and W3's beta language-switch portion are recorded in `.ds/reviews/steps/`.

All 29 built HTML pages were scanned. Exactly `ratametsuri/beta/index.html` and `en/ratametsuri/beta/index.html` carry `data-beta-links-ready` on their `<html>` element; no other placement occurs. This fulfills the existing D28 slot behavior and introduces no model or navigation change.

## Baselines and limits

All sixteen changed baselines were inspected against `origin/main`; their normal-size changes match the filled install slot and downstream vertical reflow. The manifest records each SHA-256, dimensions and changed bounds. The sheets include the distinct Finnish light phone region renders. Header, card styling, course steps and footer keep the established hierarchy. Because the defect verdict fails, `baselines_approved` is empty: the UX review guide permits baseline approval only with a passing verdict. The manifest records inspection, not approval.

Five JPEG sheets and bounded JSON preserve the review; raw captures stay outside the committed evidence. No physical-device, Safari, screen-reader, text-only-zoom, app-installation, editorial or full performance review is claimed.

## Automated gate

`node tools/ds/ds.mjs gate --json` exited 1: one `terms.forbidden` error in the fixed install data, outside this layout review, and 46 warnings. The reviewer records the command result without assessing or changing the copy. The invariants and accessibility modules report no errors. The automated large-text and narrow-width checks run separate cells; they do not cover F1's combination.

`gate.json` preserves the report; `gate-warnings.md` lists all 46 warnings: 19 missing decision Supersedes fields, one missing model-results configuration, one accepted retrofit notice, 17 allowed skip-link target warnings, and eight advisory contrast uncertainties. No warning was suppressed.

Fresh full-site visual regression exits 0 with no findings (`visual.json`).

Final `node tools/ds/ds.mjs review verify --base origin/main --branch jarkko/ratametsuri-beta-download --json` exits 1. Its seventeen errors consist of one `review.blocking` for F1 and sixteen `review.baseline-unapproved` because the failing review withholds approval. It reports no schema or missing-evidence error. Fifteen local warnings comprise one `review.uncommitted-input` and fourteen `review.uncommitted-evidence`, including the two modified walkthrough records. Those warnings remain expected until the coordinator commits the artifacts; committing alone does not clear F1 or approve the baselines.
