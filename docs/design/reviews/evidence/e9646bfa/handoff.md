# PR #20 merged-layout review handoff

**Layout defect verdict: PASS. No findings; F1 remains closed.**

Reviewed HEAD `7abb4332d56d7a5d37df732dcb282db69a688227`, UI hash `e9646bfac138b00fddad8d25216a3e5357cf5690ad1bf049aa9f7734cbcabe11`, after merging current main and refreshing the beta baselines. Independent Codex reviewer; Claude implementer. All new review artifacts remain uncommitted for the coordinator.

- The live install card and PR #12 walkthrough work together across 72 layout cells and 48 native zoom cells. F1's eight original cells pass; at 320 px / 32 px default text the label stays within its fill.
- Thirty-six additional merged-walkthrough checks find no section overlap or text-node escape; all 144 grouped-keycap measurements fit. Enlarged text and the install/walkthrough/support boundaries remain visible and separate.
- Keyboard focus, intercepted Enter activation, contrast, language switching and ordinary/reduced-motion transition checks pass. Only the two beta `<html>` elements carry `data-beta-links-ready` in the repeat scan of 29 pages.
- All sixteen new beta baselines are approved by their own SHA-256. The EN dark desktop region pair differs only along the decorative gutter; both variants were inspected. No old baseline approval was carried forward.
- Current-head gate exits 0 with zero errors and 46 disclosed warnings (`gate.json`, `gate-warnings.md`). Fresh full-site visual regression exits 0 with no findings (`visual.json`). Final review verification exits 0 with zero errors and seventeen expected local uncommitted-file warnings (`review-verify.json`).

Files written: `.ds/reviews/e9646bfac138b00fddad8d25216a3e5357cf5690ad1bf049aa9f7734cbcabe11.defect.json`, additions to `.ds/reviews/steps/W0.md` and `W3.md`, and this evidence directory (five JPEG sheets, bounded reports, warning record, review notes and handoff). No page source, copy, URL, data, termbase or baseline changed; no commit or push was made. No physical-device, screen-reader, app-installation, editorial or full performance review is claimed.

Next action: commit the new verdict, executed steps and evidence, then continue normal PR gates at the resulting HEAD.
