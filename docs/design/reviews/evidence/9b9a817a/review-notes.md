# Defect re-review d6fb9ac9 (PR #12, head bda65d4)

Scope: the copy change in src/_data/ratametsuri/beta/{fi,en}.yml, plus bda65d4's line-breaking fixes (soft hyphens
at three Finnish compound joins and a key cap kept with its following punctuation via `.nb:has(kbd)`), plus the 16
beta baselines from a615524. Finnish wording and facts were excluded by the dispatch.

- Matrix (design/shoot-ratametsuri-beta.mjs soon): fi/en x 390/768/1440 x light/dark + 32 px default text at 390.
  All checks pass (overflow, console, third-party requests, targets, noindex, sitemap, install marker). Shots: soon-*.jpg.
- Line-break probe (line-breaks.json) at 320/390/768/1440 light/dark (16 px), 390 at 24/32 px light/dark, and
  page zoom 110-200%. The probe's "unhyphenated-mid-word-break" hits on Tapahtuma­k|irjastossa, näppäin­y|hdistelmillä
  and tulospalvelu­o|hjelmistoon are an artefact: the character after U+00AD reports its rect on the earlier line.
  The renders (steps-*.jpg) show each word breaking at the join with a visible hyphen. Hits of kind "break-at-kbd-edge"
  are breaks at the collapsed space before a key cap, which is allowed. "other" hits are the footer separator dot and
  the step-number gutter. The email break at 32 px predates this PR.
- Earlier F2 (unhyphenated breaks) is fixed: steps-fi-390-light-font32.jpg, steps-fi-390-dark-font32.jpg,
  steps-fi-320-light-font16.jpg. At 390/16 px, Tapahtuma-|kirjastossa and näppäin-|yhdistelmillä now hyphenate at the
  join, which is correct Finnish typography (steps-fi-390-light-font16.jpg).
- Earlier F3 (punctuation orphaned from its key cap) is fixed: steps-en-390-light-font16.jpg shows ⇧⌘L and its full
  stop together on the new line, and steps-en-390-light-font24.jpg shows ⇧⌘O together with its full stop.
  Key-cap baseline alignment stays unchanged with inline-block.
- Baselines: see "Re-filed at 9b9a817a" below.
- ds gate --base origin/main: gate.txt.

## Re-filed at 9b9a817a (head 5b1d68d)

The UI sources are unchanged since bda65d4, where this walk ran. 89b2e8a reverts docs/design/model.md to main, so the diff
no longer touches the model. 5b1d68d replaces the beta baselines with CI's renders of the fixed page (run
47705755137): 4 /ratametsuri/beta/ phone files changed and 12 matched pixel for pixel. I opened the baselines and
checked them against the walk. They show the new copy, Tapahtuma-|kirjastossa and näppäin-|yhdistelmillä hyphenated
at the join, and key caps kept with their punctuation, in light and dark. The ⇧ glyph rendering inside the key caps
comes from the CI container's fonts and matches the previous approved baselines. All 16 are approved.
