# PR #19 independent layout review

Reviewed HEAD `017fe665d5b29ce6e92c3cf1925c29a1cbcb9087`, UI hash
`9eb73033547f77f7d9e6d97cb06aea1d2f704f1ee992def0cbd78fcc39ad6db7`,
against `origin/main`. Reviewer: Codex; implementer: Claude (the two PR
commits identify Claude Opus 5.5). Run: `ctx_5eacfca074e7`, task
`task_60ed6566dbc5`. No page source, baseline, commit or push was made by
the reviewer. The approved legal wording was not evaluated or changed.

## Layout result

No blocking, major or minor layout finding was established.

Both privacy pages were inspected live in Orca. Supplemental isolated Chrome
checks use the repository's existing browser-settings approach, because Orca's
CLI does not expose native zoom or actual browser default-font preferences.
Those checks block all non-local requests. The production build uses the
repository Ruby toolchain via `/Users/jarkko/.rbenv/shims`.

The 72 layout cells cover both routes in both regions (`fi_FI`, `en_GB`),
system light/dark, 320/390/1440 px, and actual browser default-font settings
16/24/32 px. Root sizes were verified as 16/24/32 px and body sizes as
17/25.5/34 px. No horizontal overflow, clipped text, or header overlap was
found, including combined 320 px and 32 px default text.

The 48 native Chrome zoom cells cover both pages, both regions and themes
at every offered step from 100% to 200%: 100, 110, 125, 150, 175, 200.
The effective desktop CSS widths are 1440/1309/1152/960/823/720, with
device-pixel ratios 1/1.1/1.25/1.5/1.75/2. No zoom cell loses content or
overflows. This uses Chrome's Appearance setting, not CSS zoom or pinch zoom.

The long third paragraph shares the other body paragraphs' 17 px type,
26.35 px line height, and 16 px paragraph gap at default text. On desktop
the 576 px measure gives nine lines in both languages, averaging about
70 characters per line. At 390 px, the 330 px measure gives 17 Finnish
and 16 English lines (about 37/40 characters per line); at 320 px both
give 21 lines within 260 px. The paragraph is denser than those around it,
but it remains readable and visually part of the same section. Paragraph
spacing and the following section separator preserve the page's rhythm.
No text change or paragraph split is requested.

W3's privacy-page portion was walked in both regions at phone and desktop
widths. `English` and `Suomeksi` preserve `/en/privacy/` and `/tietosuoja/`;
the skip link retains visible keyboard focus. The two recorded transition
strips capture before, 300/301 ms after activation, and settled states.
Executed steps are in `.ds/reviews/steps/W3.md`. No product-user/company
journey or other unchanged walkthrough is claimed as a fresh full walk.

All 29 HTML files in `output/` were scanned. Only
`output/tietosuoja/index.html` and `output/en/privacy/index.html` put
`data-answers-for-choosing` on `<html>`. Their displayed dates are
`1.12.2026` and `1 December 2026` respectively.

## Baselines and limits

All sixteen changed privacy baselines were compared with `origin/main`.
The eight region-paired unique renders show only the intended first/third
paragraph replacements, the updated date, and downstream vertical reflow.
Header, reading measure, typography, section borders, footer and theme
styles retain the established design. The manifest records a SHA-256 and
approval evidence for every changed baseline; region pairs were checked
for equal bytes. No other baseline is approved by this review.

Four JPEG sheets preserve normal page layout and readable beta detail in
both languages, scaling/reflow, baseline before/after comparisons and
language-switch frames. Raw screenshots and harness scripts remain under
the ignored `design/shots/review-9eb73033/` directory.

This verdict covers layout only. It makes no legal, editorial, server-side
survey, physical-device, Safari, assistive-speech, or text-only-zoom claim.
No objects, lifecycle, vocabulary, navigation, new screen or model decision
is changed by this PR. No new-flow quality critique is required.

## Final automated results

Production gate exit 0: zero errors and 47 existing warnings, all preserved
in `gate.json` and listed individually in `gate-warnings.md`. Fresh full-site
visual comparison exit 0: no findings (`visual.json`). The local verifier
accepts the review; uncommitted-input/evidence warnings remain expected
until the lead commits the handoff. The owned Orca tab and static server
were closed.
