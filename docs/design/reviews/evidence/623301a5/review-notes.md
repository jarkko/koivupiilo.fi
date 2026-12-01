# PR #17 independent layout and visuals review

Reviewed head: `63dcda87a9b6c705f1f3fefd6162bc3cf6075292`; base: `origin/main`.
UI diff: `623301a539527d22f80d23975cfe67538dc445db7ed210cc9052358493d1334d`.
Reviewer: GPT, dispatch `ctx_7c050cef11ed`; implementer: Claude (the coordinator's Orca ownership record).

Scope is the owner's explicit layout-only brief: the shorter beta lead, the beta status pill and the Ratametsuri products-list row. Wording, status vocabulary/model decisions and editorial quality are excluded. This is a focused defect review, not a new verdict on the whole site.

## Executed evidence

- Production build passed with the installed Ruby 3.3.0 prepended to PATH. System Ruby and the Homebrew Ruby alias do not resolve this project's installed gems; no dependencies or project configuration were changed.
- `node design/shoot-ratametsuri-site.mjs` passed: 22 cases, FI/EN, 390/768/1440/1920, light/dark, 24 px default phone text and existing arrival motion. Its output is preserved in `site-checks.txt`.
- `capture.mjs` drove a locally served production build in Chrome, using the same browser and Playwright as the supplied site script. It records 48 layout cells: all four changed routes, 390/1440 widths, light/dark, actual browser defaults 16/24/32 px. It records another 48 native Chrome page-zoom cells: all four routes, both themes, 100/110/125/150/175/200%. Native inner widths changed from 1440 to 720 CSS px, and DPR from 1 to 2; this is browser zoom, not CSS scaling.
- No horizontal overflow, changed-element clipping or changed element outside the viewport width was found. All beta controls remain reachable by scrolling. A long page at large default text is expected; it is not claimed to retain its ordinary first-screen composition.
- In each language, clicked the actual `Ratametsuri` row, then the actual `In English` / `Suomeksi` link. Destinations preserve the product page. These are the affected portions of W1 and W3; unrelated email/contact continuations are not claimed.
- Six retained JPEG contact sheets show ordinary landing layouts, products rows, large-default-text layouts, native 200% zoom, and before/after baselines. All 24 changed baseline files are listed with SHA-256 in `baseline-manifest.json`; equivalent browser-locale variants are included in approval. `contact.py` reproduces the sheets from the gitignored full-resolution captures and committed baseline files.

## Visual verdict: pass, no findings

The pill remains subordinate to the product name: at ordinary desktop size it is about 64 × 26 px and vertically centered beside the wordmark; at phone size it sits cleanly beneath the wordmark with the language link on the first row. The short label does not produce an excessively wide empty capsule or an orphan. In large-default-text phone layouts its existing responsive treatment becomes a plain status label; the full label and dot remain visible.

The compact status and the larger beta-section heading have separate visual roles and clear spacing. The shorter lead reduces the section height by the expected line count; the heading, lead and primary action remain a coherent group. The CTA keeps its normal spacing and its stronger visual weight. There is no new hole within that group, awkward one-word lead line at ordinary widths, clipped text or competing primary treatment.

On the products index, the short status and checked date retain their established row alignment. At phone size they fit in one line at ordinary text size and wrap into the intended date line at 32 px defaults. At desktop size the status/date column remains aligned with neighboring products. No row-height or separator regression was found.

Before/after baseline inspection shows the expected narrower pill, shortened lead/section and updated row; the rest of the direction remains stable. Minor antialiasing differences between CI renders are not interpreted as layout changes.

## Limits

Chrome supplies no text-only zoom control, so that extra check is unclaimed; actual 32 px default text and every native page-zoom step through 200% were tested. No screen-reader, hardware or external survey submission is claimed. No stateful interaction changed in this data-only diff; new transition strips are not applicable. Existing arrival-motion checks passed in the supplied script. Automated gate results and any warnings are recorded separately in the handoff; baseline approval here concerns the inspected visual changes only.
