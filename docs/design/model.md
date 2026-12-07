# Product model (light): koivupiilo.fi

One home per fact: places, rules, walkthroughs and decisions for the site live
here only. Other docs reference `M`/`W`/`S`/`D` ids.

## Visitor's mental model

"Koivupiilo is Jarkko's company. He builds his own apps, mostly around sport,
and you can also hire him: for software, to coach volleyball, or to work with
a team or a leader." Vocabulary follows from that: *products / work*, *offers*
(not "service lines", not "solutions"), *Jarkko* (first person on the site,
not "we": it is one person, D2).

## Objects (content, not user data)

| Object | Attributes | Relationships |
|---|---|---|
| **Work item** (product or project) | name, one-line what, for whom, platform, stack, years, role, **status**, hero image, body (FI + EN) | belongs to 0–n offers as proof |
| **Offer** | name, who it's for, how it starts, format, optional price floor | proven by work items |
| **Person** (Jarkko) | name, photo, short bio, verified CV lines | owns everything |

Lifecycle rules:
- **M1** Every work item shows exactly one status: `in use` (käytössä),
  `in pilot` (pilotissa), `in development` (kehitteillä) or `in progress`
  (kesken), with the date the status was last checked next to it, wherever
  the item is listed. Status is never omitted or inflated (D6, D21).
- **M2** Every work item and page exists in both languages before it is
  published; a page never falls back to the other language mid-page (D3).
- **M3** A claim (number, client, award, title) appears only if it has a
  source recorded in `docs/design/content/` or Jarkko confirmed it (D6).

## Places and navigation

Finnish at `/`, English under `/en/` (D3). Header: name/logo, 4 places,
language link. Footer: email, business ID, imprint, language link.

| Place | FI path | EN path | Primary task | Secondary | Rare | Density |
|---|---|---|---|---|---|---|
| Front | `/` | `/en/` | Grasp what Koivupiilo is and see real products (J1, J4) | Jump to an offer | — | Low: one sentence, products, three offers, contact line |
| Work (index) | `/tuotteet/` | `/en/products/` | Pick a product to look at | Scan everything built | — | Medium: list with status |
| Work item | `/tuotteet/<slug>/` | `/en/products/<slug>/` | Judge competence from one real product (J1–J3) | Contact from the end | Open the product's own site | Reading page, 400–700 words |
| Offers | `/palvelut/` | `/en/services/` | Find the matching offer and how it starts (J2, J3) | See proof per offer | — | Medium: three blocks |
| About | `/tietoa/` | `/en/about/` | Verify the person (J4, J5) | — | Business ID | Low |
| Contact | `/yhteys/` | `/en/contact/` | Write a good first email (J1–J3) | Other channels | Imprint | Low |
| Product page (D24) | `/ratametsuri/` | `/en/ratametsuri/` | See what Ratametsuri does and ask for the beta | Check the Mac it needs | Apply through the survey (D27) | Low: one screen, a few lines, one link |
| Beta tester page (D28) | `/ratametsuri/beta/` | `/en/ratametsuri/beta/` | Install the beta and set a first course | Write for help or with feedback | — | Low: install card, four steps, one email address |
| 404 | `/404.html` | — | Get back on track, in both languages | | | Minimal |

## Trust moments

- Front page first viewport: a real product screen, not decoration (S-1).
- Work item header strip with honest status (M1).
- Contact: a real address, business ID, and a reply time once Jarkko has
  given one (J5, D22).

## Walkthroughs

- **W0 First arrival.** A visitor opens a shared link to `/` on a phone in
  dark mode. *Pass when:* within the first viewport they can read what
  Koivupiilo is in one sentence, see at least one real product, and reach the
  language link; the page follows the system theme with no toggle; nothing
  overflows at 390 px; the same holds for `/en/` in light mode.
- **W1 Referral to email (J1).** Front → a product → contact → mail client.
  *Pass when:* ≤ 3 taps; the product page shows status and Jarkko's role; the
  contact page lists what to include, and the reply time once Jarkko has
  given one (D22); the mailto opens with a subject.
- **W2 Club visitor (J3).** FI phone visitor → offers → coaching →
  Magistician proof → contact. *Pass when:* coaching is findable in one tap
  from the front; it links to at least one sports product; the whole path is
  in Finnish.
- **W3 Language switch (S-2).** On any page, switch language. *Pass when:* you
  land on the same page in the other language (never the front page unless
  you were on it); the link is labelled in the target language; `hreflang`
  pairs exist on every page.
- **W4 Agency lead (J2).** Desktop, EN → offers → software offer. *Pass
  when:* stacks, availability (the capacity line, D22) and how it starts are
  visible without opening more than one page.
- **W5 Product user (J5).** From a product's footer to `/tietoa/`. *Pass
  when:* the business ID, registered office and email are visible.

## Signature moments

- **S-1 "The work is real."** The front page and every work item lead with
  the actual product screen and an honest status line. *Quality bar:* a
  visitor who sees only the first viewport can name one product and what it
  does; no stock imagery, no mock device frames with lorem text; synthetic
  demo data is labelled as such.
- **S-2 "Same page, other language."** Translated slugs, a switch that
  preserves place, full parity. *Quality bar:* beats every Finnish studio in
  `references.md`: no English fallback anywhere under `/`, no Finnish under
  `/en/`.
- **S-3 "What to write."** The contact page tells you the three things to
  include, whether Jarkko has capacity now and, once he has given a reply
  time (D22), how fast you'll get a reply, with one-tap mailto per offer. *Quality bar:* no site in the teardown does
  this; the first ten real emails need no clarifying round-trip.

## Product non-goals

Blog, contact form (the beta is applied for on launchpad's survey, D27), booking, newsletter, CMS, client logos, theme toggle.

## Decisions

- **D1 (2026-10-31, Jarkko).** The front page frames Koivupiilo **studio
  first, offers second**: the products lead, the offers follow, ordered by
  fit. Supersedes the current site's "three core service areas" front page and
  the tagline "Full-Stack Web Development • Sports Coaching • Personal
  Development". Evidence: practitioner consensus (teardown). Counter-argument
  recorded: his network already knows him for all three.
- **D2 (2026-10-31, Jarkko).** All three offers stay on the site: software,
  volleyball coaching, personal development. The agent's evidence pointed to
  one offer; Jarkko kept three. D1 orders them. Revisit if A4 fails.
- **D3 (2026-10-31, Jarkko).** Finnish is the default at `/`; English under
  `/en/`; full parity, translated slugs, `hreflang`. Supersedes "English is
  default, Finnish uses /fi/ prefix" in `config/initializers.rb`.
- **D4 (2026-10-31, Jarkko).** For the next 12 months Koivupiilo mainly builds
  its own products; client work only when it fits. The site's job is
  credibility and an easy first step for warm leads, not lead volume.
- **D5 (2026-10-31, Jarkko).** Real engagements have started through his
  personal network, the volleyball world and public reputation; not RFPs.
- **D6 (2026-10-31, Jarkko).** Rebuild all claims from verified facts; drop
  anything without a source. Supersedes all numeric claims in the current
  `src/*.md` (list in `brief.md`, claims audit).
- **D7 (2026-10-31, Jarkko).** Selma Finance appears as one CV line in About
  ("Lead developer at Selma Finance since 2018"), with no figures or details.
  Supersedes the Selma case in `src/portfolio.md` and the figures in
  `src/about.md` and `src/services/technical-consulting.md`.
- **D8 (2026-10-31, Jarkko).** Public: Magistician, Kvitti, qwertec/JumpReach,
  Jumbo Volley, the Finnish beach volleyball rules translation, Ratametsuri,
  Resultifi, BeachDesk. Not now: KVNN (client work, ask later).
- **D9 (2026-10-31, Jarkko).** Two crafts under one entrance: **Koivupiilo Studio** (products and client
  software) and **Koivupiilo Valmennus** (volleyball coaching, coach education, team-lead coaching).
  Supersedes D1 and D2's single-front-page framing. See `positioning.md`.
- **D10 (2026-10-31, Jarkko).** The concept is the real Koivupiilo grove (named by his children; the house
  stands there). Imagery comes from that spot; the front photo follows the season.
- **D11 (2026-10-31, Jarkko).** The site is both business card and proof of craft; clarity wins any conflict.
  Appetite: front page + Magistician page at full finish first.
- **D12 (2026-10-31, Jarkko).** Visual bar: Werklig, Koto; clarity bar: Panic.
- **D13 (2026-10-31, Jarkko).** The repo stays on GitHub and the site on GitHub Pages. The earlier
  "no GitHub / US services" rule was wrongly generalised from other projects and does not apply here. A move can be revisited later; not now.

- **D14 (2026-10-31, Jarkko).** Each product (Kvitti, Magistician, qwertec) gets its own site and domain.
  koivupiilo.fi introduces them briefly and links out; it does not host product marketing. Supersedes the
  "Magistician page" part of D11. See `discovery.md` §2.

- **D15 (2026-11-01, Jarkko).** Discovery gate passed: the problem is a proper company web presence that passes
  the legitimacy check, with Jarkko's name vouching for Koivupiilo rather than standing in for it (`discovery.md` §3).

- **D16 (2026-11-01, Jarkko; superseded by D23).** Voice: the company speaks in the third person by name ("Koivupiilo tekee …");
  Jarkko says "I" only in the founder note and on Valmennus; never "we". Supersedes D2's first-person rule.
- **D17 (2026-11-01, Jarkko).** The grove story may be told publicly, without the children's names; the house
  and the children are not shown (D10).
- **D18 (2026-11-01, Jarkko).** The street address appears only on `/yritys/` (`/en/company/`); the footer says
  "Kangasala".

- **D19 (2026-11-02, Jarkko).** Strategy signed: the message hierarchy (`strategy.md` §3) and the sitemap (§5).
  The places table above is superseded by `strategy.md` §5 until it is rewritten here.

- **D20 (2026-11-05, kit adoption brief).** Adopt the vendored design kit on
  `kit-adopt`, based on `design/spike`. Accept the existing term, imagery,
  untested model and web findings that `ds retrofit add --decision D20` records in
  `retrofit.tsv`. M1–M3 and W0–W5 have no tagged JUnit tests yet; keep each gap
  on the shrink-only list until its acceptance test passes. Keep model,
  review and critique on. This adoption preserves the current site and the
  design groundwork; it does not approve the spike for publication.
  Supersedes: none.

Superseded concepts (forbidden terms in new copy): "Human-Centered
Technologist", "three core service areas", "Fortune 500", "success stories",
"championship-level" as an adjective, emoji as section icons.

- **D21 (2026-11-12, launch follow-up brief).** A work item's status is one of
  four states. `in use` (käytössä): released, and people use it. `in pilot`
  (pilotissa): in real use by a first, limited group before general release.
  `in development` (kehitteillä): being built, not yet released for regular
  use. `in progress` (kesken): unfinished work that is not software (the rules
  translation); the word says nothing about how fast it moves. The first two
  show a filled mark, the other two an open one. An item whose state Jarkko
  has not confirmed is left out (D6, M3). A fifth state needs a new decision.
  The date next to a status is the day it was last checked against the
  product, its repository or Jarkko; it shows in every list of work items
  (review 2b66b9b3, F2 and F3).
  Supersedes: M1's set `live`, `in use`, `in development`, `prototype`,
  `dormant` and its "date it was last true"; `live` folds into `in use`;
  `prototype` and `dormant` are retired, and no published item used them.
  Changed: M1 above; the status rows of `termbase.tsv`; `src/_data/work.yml`
  (a `checked` date per item); `src/_partials/_work_list.erb`.
  Evidence: anecdote or opinion: the statuses verified in
  `content/fi/tyot.md` on 2026-10-31 and 2026-11-02, rechecked on 2026-11-12.
  Dissent: the brief names three states (käytössä, pilotissa, kehitteillä).
  `kesken` stays as the fourth because the translation's repository has not
  changed since 2026-05-15, so `kehitteillä` would overstate it (D6). Jarkko
  can fold it into `in development` with one line in `work.yml`.

- **D22 (2026-11-12, Jarkko, relayed in the launch follow-up brief).** Jarkko
  approved the Studio capacity line (`capacity` in `src/_data/jarkko.yml`);
  it is the availability answer that W4 and S-3 ask for. The reply time is
  open: Jarkko has not given one, so `/studio/` and `/en/studio/` promise
  none, and the reply line only says who answers. When he gives a time, it
  goes into `reply` in `jarkko.yml` and a new decision replaces this one.
  Supersedes: the reply-time requirement in W1, in S-3 and in the Contact
  trust moment, until Jarkko gives a time.
  Changed: W1, W4, S-3 and the Contact trust moment above.
  Evidence: anecdote or opinion: Jarkko's approval of the capacity line,
  relayed on 2026-11-12; there is no reply time to publish (D6, M3).
  Dissent: review 2b66b9b3 (F5) asks for a reply expectation before launch. A
  time Jarkko has not given would be an invented claim (D6).
- **D23 (2026-11-21, Jarkko).** Voice: the company speaks in the first person
  plural ("Teemme …", "Kun lähetät meille sähköpostia …"). Jarkko is named in
  the third person ("Jarkko Laine valmentaa …"); no "minä" lines are put in his
  mouth. Finnish copy is written natively through the Finnish skills
  (suomen-kieli, stop-slop, toimittajan-tarkistus critic and language check);
  Codex neither writes nor reviews Finnish. English is derived from the Finnish.
  The products page is "Tuotteet" / "Products" at `/tuotteet/` and `/en/products/`;
  the old `/tyot/` and `/en/work/` redirect there. Jarkko's recorded history
  (claims audit in `brief.md`: web since the 1990s, the Rails books, Wildfire,
  Hubtran, conference talks, SM medals as a beach coach) is shown on Studio,
  Yritys and Valmennus. The Studio capacity section and the Valmennus byline are
  removed; `capacity` in `jarkko.yml` is empty until Jarkko gives real availability.
  Supersedes: D16, the capacity line in D22, and the claims-audit hold in D6 for
  the items listed here.
  Evidence: Jarkko on 2026-11-21 called the D16 copy "super cringe" and
  "English text translated word by word to Finnish", and said "You can use
  first person plural however", that the Stack list wrongly implied a closed
  skill set ("I have written Ruby on Rails books"), that the copy skipped his
  recorded history, and asked for "Products" over "Työt"/"Projektit".

- **D24 (2026-11-21, Jarkko, relayed by the coordinator).** A product without
  its own site may have one page on koivupiilo.fi until it gets one. Ratametsuri
  is the first: `/ratametsuri/` and `/en/ratametsuri/`, linked from its entry in
  the products list. The page says only what is built (fact log
  `content/ratametsuri.md`) and the status from `work.yml`.
  A hosted product page carries the product's brand, not the site's: its own
  type, colour, layout and wordmark, and none of the site's header, navigation,
  birch-bark edge or footer wordmark. The only sign of the site is a small maker
  line at the bottom with the company name, business ID and the privacy link
  (strategy's trust detail). Jarkko at gate 2: "why are we using the Koivupiilo
  branding here? It's an independent product".
  Supersedes: D14's "koivupiilo.fi does not host product marketing" for
  products that have no site of their own; the three gate 2 directions that sat
  inside the site's chrome.
  Changed: the places table above; `kit.toml` [web].routes; `src/_data/routes.yml`.
  Evidence: anecdote or opinion: Jarkko's request; no Ratametsuri domain exists.
  Dissent: it sets a precedent the strategy (§4, "no product pages") rejected.

- **D25 (2026-11-21, Jarkko, relayed by the coordinators).** Beta requests come
  through one email field in a plain HTML form that posts to the shared sign-up
  service of the launch kit (working name launchpad, `join.koivupiilo.fi`; a
  Phoenix app on Sojourn with Brevo double opt-in, consent records and
  first-party spam checks). The page loads no third-party script and sets no
  cookies. Until the kit's form contract is fixed, the page holds a marked
  placeholder and offers the email address; it never shows a fake success. The
  kit supplies the privacy-page wording, which names every processor and the
  retention time.
  Supersedes: "contact form" as a non-goal, for this one field; the earlier
  plan for a page-specific endpoint.
  Changed: Product non-goals above; the privacy page (placeholder until the kit's
  wording); `src/_partials/pages/_ratametsuri.erb`.
  Evidence: anecdote or opinion: Jarkko chose a first-party endpoint over a
  mailto link and a third-party form backend, then one shared service for all
  projects (metamorphosis `docs/superpowers/specs/2026-11-21-launch-kit-design.md`, draft).
  Dissent: the agent recommended the mailto link for a small, warm audience.

- **D26 (2026-11-21, Jarkko, relayed by the coordinator).** The Ratametsuri beta
  reaches requesters through TestFlight for Mac, as external testers invited by
  email, under the existing O'Design Apple team that Kvitti uses. Setting it up
  is Jarkko's checklist (`docs/runbooks/ratametsuri-beta.md`); the page promises
  only an email when the beta opens.
  Supersedes: strategy §6's "Seller = Koivupiilo Oy" for Ratametsuri, for now.
  Changed: `strategy.md` §6 (a note); the privacy page (addresses go to Apple
  for the invite).
  Evidence: anecdote or opinion: Jarkko's choice; avoids a second Apple
  membership fee.
  Dissent: the agent recommended Koivupiilo Oy's own membership so that the
  developer name matches the company that runs the page.

- **D27 (2026-11-24, Jarkko).** The Ratametsuri beta is a private beta, applied
  for through launchpad's course setters' survey
  (`join.koivupiilo.fi/ratametsuri/q/course-setters`). The page links to it
  ("Hae betaan"); the survey holds the email address and the consent. The page
  says only "private beta": no number of places, no selection mechanics.
  Supersedes: D25's email field on the page, and the kit form script it loaded.
  Changed: Product page row in Places; Product non-goals; `src/_layouts/ratametsuri.erb`,
  `src/ratametsuri/style.css`, `src/_data/ratametsuri/{fi,en}.yml`;
  `design/shoot-ratametsuri-site.mjs`; `docs/design/kit.toml` comments.
  Evidence: anecdote or opinion: Jarkko: "a user that takes the minute to respond
  to the survey is a beta user we'd much rather have, considering we only take a
  limited number to begin with." and "we do not have to say how many we invite.
  just call it a private beta and be done with it".
  Dissent: the agent first argued for keeping the email form for sign-up volume;
  withdrawn, since volume is not the goal.

- **D28 (2026-11-28, Jarkko, relayed by the metamorphosis coordinator: "do what you recommended. let the site orca do it").**
  The button in a Ratametsuri beta invitation leads to a beta tester page,
  `/ratametsuri/beta/` and `/en/ratametsuri/beta/`. It tells an invited tester how
  to get the app, takes them from a new event to a course exported as IOF XML for any results
  software, and gives jarkko@koivupiilo.fi for help and feedback. It is public (no login, no invite
  check) but `noindex`, out of `sitemap.xml` and out of every navigation: only the
  invitation links to it. How testers get the build is not decided, so the install
  section is one channel-free slot in `src/_data/ratametsuri/beta/install.yml`; while
  it has no link the page says "Tulossa pian" / "Available soon", and a filled link
  adds `data-beta-links-ready` to both pages, which launchpad's send guard waits for.
  Supersedes: nothing. The page names no channel, D26's TestFlight included: launchpad
  (2026-11-28) says how testers get the build is open until Jarkko answers.
  Changed: Places above; `src/_layouts/ratametsuri-beta.erb`,
  `src/_data/ratametsuri/beta/`, `src/_data/routes.yml`, `src/sitemap.erb`,
  `src/ratametsuri/style.css`; `docs/design/kit.toml` routes;
  `design/shoot-ratametsuri-beta.mjs`.
  Evidence: anecdote or opinion: Jarkko's request (issue #8).
  Dissent: none.
