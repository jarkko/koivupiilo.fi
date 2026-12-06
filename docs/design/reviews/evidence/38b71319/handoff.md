# PR #20 review handoff

**Layout defect verdict: FAIL. F1 blocks approval.**

Reviewed HEAD `5e8d6bb9fedd5753ce388e746b72e13ed2b74ed7`, UI hash `38b713193e7643e7b7f0f74bfd8078d180bc099d8d02a13ff528b607eacf2d5e`. Independent Codex reviewer; Claude implementer. All review artifacts remain uncommitted for the coordinator.

- At 320 px with a 32 px browser default font, both download labels extend about 14.7 px beyond each side of the filled button. The escaped letters have 1.268:1 light / 1.081:1 dark contrast against the card. See `F1-button-overflow.jpg`, `button-detail.json` and `contrast.json`.
- The other 64 of 72 layout cells and all 48 native desktop zoom cells pass. Keyboard focus, intercepted Enter activation, normal contrast, paired language navigation and ordinary/reduced-motion transition checks pass. The note stays within the card.
- All 29 built HTML pages were checked: only the two beta pages carry `data-beta-links-ready` on `<html>`.
- Sixteen baseline changes match the intended normal-size slot update. Their hashes are recorded in `baseline-manifest.json`; no baseline is approved under the failing verdict.
- Gate exit 1: one `terms.forbidden` error in the fixed install data, outside this layout review, plus 46 warnings. `gate.json` records the result and `gate-warnings.md` lists every warning. No copy was assessed or changed.
- Fresh full-site visual regression exits 0 with no findings (`visual.json`). Final review verification exits 1 with seventeen errors: F1 and sixteen withheld baseline approvals; fifteen warnings concern uncommitted review inputs/evidence (`review-verify.json`). It reports no schema or missing-evidence error.

Files written: `.ds/reviews/38b713193e7643e7b7f0f74bfd8078d180bc099d8d02a13ff528b607eacf2d5e.defect.json`, additions to `.ds/reviews/steps/W0.md` and `W3.md`, and this evidence directory (five JPEG sheets, bounded JSON, review notes, warning record and handoff). No page source, data or baseline changed; no commit or push was made. No physical-device, screen-reader, app-installation, editorial or full performance review is claimed.

Next action: fix F1 in layout CSS while preserving the approved labels and URL, then request an independent review for the new UI hash. The coordinator also owns the recorded gate error. The reviewer has no implementation ownership.
