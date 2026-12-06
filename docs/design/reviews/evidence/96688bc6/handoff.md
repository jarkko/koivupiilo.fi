# PR 13 F2 re-review handoff

**PASS; F2 resolved, inherited F1 remains non-blocking.** Reviewed head `4b0e921c6e1892df4d7fd4f1e911c20b76acc908`, UI hash `96688bc69cec7b318838c110a1d62ddce419e0ad8a9e5ea71bf91e016258b9c1`, branch `jarkko/umami-tracking`. Independent GPT reviewer; Claude implementation. Reviewer complete; coordinator owns push and remaining PR workflow.

Fresh production publish/deploy builds, full gate, all-route visual and 51-run/17-route Lighthouse checks pass. Gate: **0 errors, 47 warnings**, all listed in `gate-warnings.md`: {'model.decision-no-supersedes': 19, 'model.no-results': 1, 'retrofit.baselined': 1, 'invariants.tap-target': 17, 'a11y.color-contrast': 9}. Fresh 32 native-default layout cells, 24 native zoom cells and four Orca language/privacy/company journeys pass. All sixteen unchanged privacy baselines are approved individually by SHA-256.

F2 regression proof: 68 non-production host/route cases create/request zero counters; the former failing desktop/dark/fi-FI cell loads separately three times in about 523/530/525 ms with no external request. Six intercepted production routes retain IDs/domains/attributes and match local geometry; no real analytics event was sent. No timeout, origin or check was weakened. This is a structural fix, not a lucky retry of the old failing code.

F1 remains the inherited 390/default-32 header logo/language overlap (about 7.1 px FI, 41.2 px EN), to fix before the next milestone. Native browser page zoom still passes. Finnish wording is unjudged and unedited; Safari/speech/devices/server-side privacy are unclaimed.

Coordinator authorized the required quality critique. Its sole optional future candidate O-privacy1/S-privacy1 is a direct jump to the existing controller/contact section; the opportunity tree records the three critique answers as the kit requires. Owner/model discussion precedes any navigation implementation. No product source or baseline was edited; only review/critique evidence and the required tree entry are committed. The owned browser tab and static server are closed.

Next action: coordinator pushes this review commit when appropriate, resumes current-head PR gates, and tracks F1’s next-milestone follow-up. The critique candidate is optional future work. Committed `review-verify.json` records final schema/evidence/baseline/independence verification.
