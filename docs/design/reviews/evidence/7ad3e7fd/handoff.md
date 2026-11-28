# PR 9 F1 re-review handoff

**PASS.** F1 is resolved at head `a9aaf5561b12861eda218185aa5a491cfecb826e`, UI hash `7ad3e7fddb2ea5b35e6360ab18d557c51a1bfbd0ccb6ea0221074a9f8e6eb5d1`. The live install button fits x=116.1875–341 in its equally wide content row at 390×844/default font 32, preserving 25 px card insets in both routes, appearances and regions. Both labels and focus outlines remain readable and inset. No new finding.

Fresh production live-state walk: **48 matrix cases and 16 keyboard/language/mail/install journeys, zero errors**. The rest is carried forward with an explicit unchanged-source rationale in `review-notes.md`; all sixteen original baseline hashes are unchanged and approved. The quality critique carries forward O-beta1/S-beta1 without duplicating an opportunity or changing wording.

Files left uncommitted for the lead:

- `.ds/reviews/7ad3e7fddb2ea5b35e6360ab18d557c51a1bfbd0ccb6ea0221074a9f8e6eb5d1.defect.json`
- `.ds/reviews/7ad3e7fddb2ea5b35e6360ab18d557c51a1bfbd0ccb6ea0221074a9f8e6eb5d1.critique.json`
- `docs/design/reviews/evidence/7ad3e7fd/`, including fresh screenshots, `ready-report.json`, `F1-measurements.json`, build/contracts and verification records.
- Appended reviewer execution steps in `.ds/reviews/steps/W0.md` and `W3.md`, plus one reassessment line in `docs/design/opportunity-tree.md` required by the critique guide.

`review verify --base origin/main` passes with zero errors and **14 expected warnings**: two uncommitted review inputs and twelve cited uncommitted evidence files. The fresh restored-source `ds gate --base origin/main` also passes, **zero errors and 47 warnings**, identical in category/count to the prior run: 19 decisions lacking Supersedes, one missing model-results setting, one D20 retrofit notice, 17 allowed skip-link targets, six inherited 404 contrast uncertainties and three beta contrast uncertainties. Every warning is preserved in `gate-warnings.md`. The three beta uncertainties concern unchanged keyboard glyphs/footer; the prior computed contrast evidence still applies (glyphs 15.19/15.59 and footer 6.68/7.83 in light/dark). No new warning or failure is concealed.

The authorised test URL was restored with `git checkout -- src/_data/ratametsuri/beta/install.yml` and a fresh production build. `contracts.json` records live readiness/noindex/sitemap behaviour and the final empty slot without the marker or test URL. Source and baselines have no reviewer edits; no copy change, commit, push, real mail or download occurred. The local review server is closed before handoff.

Next action: lead commits the new verdicts/evidence and related reviewer records, then completes current-head PR gates. The review grants the sixteen listed baseline approvals and has no open UX blocker; the earlier quality candidate remains optional.
