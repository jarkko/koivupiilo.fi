# Executed review steps

The dispatch limits edits to this review verdict and its evidence directory. These are the executed W0/W3/W5 portions; unrelated referral/coaching journeys and hardware checks are not claimed as newly walked.

1. W0: open `/` at 390 px in dark reduced-motion appearance, then `/en/` at 1440 px in light appearance; inspect real headings/content, navigation and footer, and compare geometry to the prior-output fixture.
2. W0: repeat first-arrival geometry comparisons for `/ratametsuri/`, `/en/ratametsuri/`, `/ratametsuri/beta/`, `/en/ratametsuri/beta/`, `/yritys/` and `/en/company/` at 390/1440; compare after fonts and two animation frames.
3. Open `/tietosuoja/` and `/en/privacy/`; inspect the first legal section, subsequent sections, controller identity, update date and footer in light/dark, 390/1440, with actual Chrome default font 16/32 and both fi-FI/en-GB browser locales.
4. W3: on `/tietosuoja/`, click `English`, verify `/en/privacy/`, then click `Suomeksi`, verify `/tietosuoja/`; repeat in dark appearance. Capture before, first settled and after states, recording actual capture timing in `journeys.json`.
5. W3: repeat the `English` navigation with fresh native-browser before/about-300-ms/after strips at 390/1440, both themes, reduced motion off/on. Tab through the eight first links and inspect focus visibility (`motion-report.json`).
6. Press Tab on the returned privacy page; verify the focused `Siirry sisältöön` link has a visible solid outline. The separate native focus walk includes the translated skip/navigation labels.
7. W5 trust continuation: from `/ratametsuri/`, click footer `Tietosuoja`, inspect controller business ID, email and registered office, then click `Yritys`; from `/en/ratametsuri/`, click `Privacy`, then `Company`. Repeat at 390/1440 and verify the company facts remain visible (`trust-journeys.json`). This is the existing privacy/company continuation, not a claim to retest an external product’s footer.
8. Set Chrome Appearance → Page zoom successively to 100/110/125/150/175/200%. On each setting open both privacy routes in both appearances; check text/controls, horizontal overflow and all main text bounds. Capture actual physical browser surfaces at 200%, at page top and changed paragraph (`native-report.json`).
9. Compare both privacy headers at 390/default-32 with the prior-output fixture. Confirm the inherited logo/language overlap (F1) is identical before/after; inspect the actual default-font screenshots too.
10. Inspect the eight distinct new baseline renders against origin/main and verify all sixteen baseline file hashes. Run full repository gate, all-route visual comparison and all-route Lighthouse performance checks; preserve results and every warning.
