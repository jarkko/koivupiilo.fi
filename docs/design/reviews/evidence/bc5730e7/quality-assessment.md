# Independent quality assessment, PR 9

Scope: layout and UX only, reviewed by GPT/Codex independently of Claude's implementation at `f6181792ef57a9821e05a5e2cfd7adb5e2a2e8bb`. No judgement of Finnish or English wording. D28 and the beta place row are the governing brief.

Scene: an invited setter opens the email on a 390 px phone, then uses the instructions beside the Mac app. They need to find the install action, recognise the first meaningful result, and recover through the named email address. The desktop scene is the guide beside the app at 1440 px. Findings are reviewer observations, not a measured usability study.

The existing product page was opened live in Orca at `https://koivupiilo.fi/ratametsuri/`; `live-product-orca.jpg` records its settled 1440 px dark viewport. The local production product-page captures cover both languages, 390/1440, light/dark. The beta page keeps the same paper/ink/purple palette, Barlow typography, start/control/finish vocabulary, and course line. This is a coherent continuation of Direction D, rather than a second identity. Its install action is in the first viewport at ordinary text sizes; the empty slot is a status rather than a dead button. The desktop help card is immediately available, while phone order is install, numbered instructions, help.

## Removal answer

Nothing should be removed wholesale. The introduction identifies the invited destination; the install slot and requirement resolve the next action and suitability; all four stops serve D28; the named help address supports recovery; the language switch and legal footer have distinct purposes; and the course rail is the approved signature. Removing any one of those would lose a job or the existing brand. F1's sizing correction is a defect repair, not a reason to remove the action or rewrite its label.

## Single 2x candidate

Add one compact, responsive, annotated **real app still** at the placement step, showing the selected start/control/finish tool and a visible placed result. Preserve the four-step structure and all approved wording. Its job is recognition while the reader alternates between browser and app: the guide currently gives a sequence but no visual checkpoint to compare with the app. Unlike the product page, it contains no app image at all.

Proposed test target, not a claimed improvement: halve a first-time tester's median time to identify the correct placement tool and recognise that the first control was placed correctly, without reducing install/help findability. Use existing authorised app/map material, self-host the responsive asset and provide an equivalent accessible description through the normal editorial process.

Strongest counter-argument: testers already have the app in front of them; one more screenshot can be redundant, stale across builds, unreadable on a phone, and add substantial scroll. The current Finnish large-default-text phone page is 6396 px tall before an install URL is filled. Reject the still if meaningful tool/result detail cannot remain readable within a compact area or if the usability comparison shows no benefit. This is a candidate, not authorisation to change the model or publish new imagery.

## Reference comparison

The relevant jobs from `docs/design/references.md` are J1 product confidence, Contact/recovery, and Bilingual. The beta is not the services journey or a new beta-request form, so the Kisko/Set Studio service mechanics and Dave Cleaner's enrolment field are not proposed here.

- **thoughtbot / CloseKnit, case-study J1:** the project's reference calls for the visible outcome before process. The guide ends in export, but offers no visible successful course/export checkpoint. The proposed real-app still would address that recognition gap without importing case-study marketing.
- **Clearleft / named contact:** the visible personal address, working mailto subject and keyboard access meet this reference mechanic. Phone readers reach it after all four instructions; there is no additional contact form to complete. No unsupported reply-time promise is suggested.
- **Panic and Futurice / bilingual:** the same-place language switch, alternate links and complete localised structure hold through the beta route round trip. There is no observed navigation gap here; wording quality was outside scope.
- **Ratametsuri J1, Apple Final Cut Pro, Flighty and Mela:** `docs/design/ratametsuri/references.md#j1-proof-on-a-real-screen` values an actual product screen as proof. The live product page supplies that reference point; the beta guide drops visual proof precisely when the reader needs to recognise a tool and its result. This is a quality gap, not a missing D28 requirement.
- **Shared award library, [Flighty](../../../../../../../../../code/metamorphosis/kit/references/awards/ios-app-landing.md#flighty):** the recorded mechanic makes the app's own visible output carry meaning. Borrow that concrete output, not floating cards, tracking, motion that ignores reduced-motion preferences, or the recorded 10.4 s LCP. The citation is to the captured local reference entry (2026-10-31), not a claim about today's live Flighty page. The beta currently requires the tester to infer every intermediate visual state from text.
- **Ratametsuri J2, CoolDock/Supaste/Wispr Flow:** the system requirement is attached to the install slot and wraps at phone widths; the primary action and requirement are not split by a feature list. F1 is a remaining containment issue in the filled slot at the large default font, not a reason to weaken that arrangement.

The quality candidate belongs in O-beta1/S-beta1 in the opportunity tree; evidence remains here and in the critique JSON. No conversion, task-time or 2x result is claimed.
