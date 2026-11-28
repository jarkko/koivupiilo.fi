# PR 9 review handoff

**FAIL — F1 (major):** both beta routes, live install URL, 390×844, actual browser default font 32 px, light/dark, fi_FI/en_GB. The primary button is 248.22 px in a 224.81 px row and consumes the right card inset. Make the flex item shrink/fit and reduce horizontal padding while preserving readable wrapping and inset focus. It remains readable/usable; no WCAG content-loss failure is asserted. See `F1-*-install-crop.jpg` and `ready-report.json`.

Reviewed head: `f6181792ef57a9821e05a5e2cfd7adb5e2a2e8bb`; unchanged UI hash: `bc5730e76d4ce32fb1fc82743c9a0726923f3623acac32cd0d50668edbaca5da`. Independent GPT review of Claude implementation. All requested layout/UX checks are complete: 96 state/matrix cases, 16 interaction journeys, 48 native zoom cases, noindex/sitemap/readiness, and live/local product comparison. Wording is excluded.

Files left uncommitted:

- `.ds/reviews/bc5730e76d4ce32fb1fc82743c9a0726923f3623acac32cd0d50668edbaca5da.defect.json`
- `.ds/reviews/bc5730e76d4ce32fb1fc82743c9a0726923f3623acac32cd0d50668edbaca5da.critique.json`
- `docs/design/reviews/evidence/bc5730e7/` (this directory; `review-notes.md` is the detailed index).
- Appended reviewer execution steps in `.ds/reviews/steps/W0.md` and `W3.md`, and O-beta1/S-beta1 in `docs/design/opportunity-tree.md`, as required by the review guides.

The critique keeps all current elements and proposes one compact real-app visual checkpoint; it is a candidate with a counter-argument and a test target, not measured evidence or publication permission.

Verification:

- Restored-source `ds gate --base origin/main --json`: **pass, zero errors, 47 warnings**. Every warning is retained in `gate-warnings.md`: 19 missing Supersedes, one model-results setting, one D20 retrofit notice, 17 allowed skip-link targets, six inherited 404 contrast uncertainties, three beta contrast uncertainties. The beta uncertainties were manually cleared: key glyphs 15.19/15.59 and footer 6.68/7.83 in light/dark, with no obscured text; `contrast-check.json` and `footer-*.jpg` hold evidence.
- `review verify --base origin/main --json`: **exit 1 as intended**, 17 errors solely from the failing verdict and sixteen withheld baseline approvals; no schema/independence/missing-evidence errors. Its 29 warnings are two uncommitted review inputs plus 27 cited uncommitted evidence files.
- Both author's check-script runs pass. Native browser zoom and the restored empty-state matrix pass; the filled-state walk finds F1 in eight cells.
- `git diff --check` passes; `git diff --exit-code -- src docs/design/baselines` is clean. The temporary install data change was restored with the requested checkout command and the final production output has neither the test URL nor readiness marker.
- Remote ds run `46155736546` was still running at the final snapshot for the reviewed head; `ci-status.json` records that truth. No remote CI pass is claimed. The owned local CI watcher was stopped; the remote run was not cancelled.

No source, baseline or UI wording changed, no commit/push, no mail sent or actual install downloaded. Dedicated review tabs/server were closed. Next action: lead fixes F1, obtains a review for the new UI hash, then commits the reviewer evidence and follows the repository gates. This review grants no baseline replacement approval.
