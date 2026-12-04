# BragFile 🗂️⚔️ — The Living Brag Document. Log Wins in 10 Seconds. Ship a Case at Review, Not Excuses.

**Date:** 2026-12-03
**Source:** Web (fetched 2026-12-03/04)
- jvns.ca/blog/brag-documents/ — Julia Evans's original "brag document" post; the canonical origin of the pattern, referenced across every dev career-advice thread since
- scienceofpeople.com/the-brag-document/ (Nov 9, 2026, full text fetched) — "Wait, what did I do in the last 6 months?"; research stack: self-recall study (logged own life 6 yrs, couldn't retrieve ~1 in 5 events), visibility-bias study (being seen at work → rated more dependable, observers unaware they were judging), rater-quirk study (managers' quirks shaped ratings more than the work), concrete-vs-vague credibility study (identical statement judged more true when concrete)
- dev.to/sascha-ms "Prepare for Your Performance Review: A Developer Guide" (Nov 16, 2026) — "set out your view in writing, backed by evidence from your brag document"
- The HRIS content swamp (all Nov 2026): Lattice "Tips for Writing a Strong Self-Evaluation" (Nov 20), PerformYard "Employee Self-Evaluation Examples" (Nov 12), Updoot "Self-Evaluation Examples: 70+" (Nov 30), Deel "Self-Evaluation Examples" (Nov 11), donethat.ai "Brag Document: Copyable Template" (Nov 4), JoVE Coach "Brag Document Template: Filled-In Example" (Nov 13), Sumizeit "How to Write a Self Assessment Without Hating Every Word" (Nov 16)
**Category:** Career advocacy / performance review / self-assessment
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Problem Statement

**Every six months, hundreds of millions of knowledge workers open a self-evaluation form and realize the most recent thing they remember doing was last month. The evidence for their career never made it into the room.**

Julia Evans (jvns.ca, the developer-world's most-read career-adjacent blog) has kept a "brag document" for years — a running log of wins, because every review season she hits the same wall: *"I did the work, but I'd forgotten what cool stuff I actually did."* Her manager was "really thankful" — he wrote the review from the page instead of guessing. The pattern is now a genre: every "how to prepare for your performance review" post in 2026 ends with the same advice — keep a running record. Nobody products it.

The research says the forgetting isn't character, it's cognition:
- A psychologist who logged his own daily life for **six years** couldn't later retrieve even **1 in 5** of those events — even with his own notes as prompts.
- **Visibility bias**: simply being seen at work made people rate others as more dependable and committed — and the raters didn't realize they were judging. Most high-value work happens where the manager can't see it.
- **Rater quirks** shaped ratings more than the actual work did.
- **Concrete beats vague**: the exact same statement was judged significantly more credible when written in concrete words. "I worked really hard on the launch" is as vague as it gets.

So the outcome is structural: if you get good feedback all year and a lukewarm review anyway, the work may not be the problem — **the evidence never made it into the room.**

### Why the incumbents all miss

| Incumbent | What it actually does | What's missing |
|---|---|---|
| Lattice / 15Five / Culture Amp / Workboard | HRIS systems of record, sold to the **company** | The manager's tool, in the company's tenant. Your record is theirs; it doesn't follow you to the next job; the employee experiences it as "the thing I have to fill out" |
| Lattice/Deel/Updoot "self-evaluation examples" content | One-shot writing advice (SEO) | Advice with no ledger, no radar, no portfolio, no artifact — a pamphlet, not a system |
| Julia Evans's blog post / Notion templates / "brag doc" Google Docs | The pattern, as a personal hack | A note app hack: no structure, no prompts, no rubric mapping, no generation, no coverage radar, no portability, dies when the app dies |
| AI "write my self-evaluation" (ChatGPT prompt culture) | One LLM call at deadline | No underlying data — an LLM asked to "write my review" hallucinates confidence, not evidence. The raw material is missing, which is the whole problem |
| Time trackers (Toggl/Clockify/Harvest) | Hours | Hours ≠ case; a timesheet proves you were busy, not that you mattered |

**The gap: the brag document is a proven, beloved, self-identified practice with a research-backed payoff — and it exists only as a blog post, a Notion template, and vendor SEO. Nobody owns the employee-side, always-on, portable system of record for your own career.**

## 2. The Solution — BragFile

**BragFile is the employee-owned living brag document: 10-second win capture all year, a coverage radar that shows you exactly what your file is missing, and on review day, one generation that turns the ledger into a rubric-aligned self-evaluation, a promotion one-pager, and a raise script — in your voice, with your numbers.**

Five moves:

1. **The Win (the 10-second wedge, zero credentials).** One input, anywhere: type a raw line ("killed the checkout bug everyone was afraid of"), paste a wall of messy notes, or forward an email where someone thanked you. Claude organizes it into a **Win Card**: date, one-line headline, situation→action→result, and a metric prompt ("what number did this move?"). Cards land tagged: 💰 revenue · 🚀 ship · 🛟 hero save · 🧭 mentorship · ⚙️ infra · 🗣️ influence. Status: RAW → POLISHED → USED.
2. **The Brag File (the portfolio).** Searchable, dated, tagged ledger — the notebook behind all the bragging. It **compounds across jobs and roles**: change companies, the file doesn't reset. This is the portability the HRIS can never give you, and the reason it's worth $4/mo forever, not per-cycle.
3. **The Coverage Map (the radar — the retention engine).** Paste or screenshot your company's review form/rubric (Claude Vision parses it; no HRIS login, ever). BragFile maps your wins to each competency and shows the gaps as empty slots: *"Your file has 14 wins. 0 of them touch 'mentorship'. 23 days left in the cycle. One 30-min coaching session this week closes it."* The radar turns passive logging into targeted logging — and the D-14/D-7 cycle nudges are the retention loop that runs itself every half-year, forever.
4. **The Generation (the review-day artifact).** One action: **Generate.** Output, in your voice (Voice Tuner dial: humble / assertive / exec): (a) self-evaluation answers mapped 1:1 to the rubric, (b) the **Promotion One-Pager** — one sheet, 3 stories, each before→after→number, the artifact that actually carries a promo case, (c) the raise-script for the 1:1. Every claim is traceable to a win card — no hallucinated confidence.
5. **The Vague Meter (the honesty engine + the brand).** Every win and every generated sentence runs the concrete-vs-vague test (the JAP credibility study). "Worked really hard on the launch" gets a rotated **VAGUE** stamp and an inline rewrite with the numbers pulled from your own file: "Redesigned checkout retry logic; failed-payment rate 4.1% → 1.9% (Nov–Dec); unblocked 3 releases." The only confetti in the app is a win card hitting POLISHED.

### The moat: The Brag Index (crowd + SEO shelf)
Anonymized, opt-in win analytics by role × level: "Senior engineers log 2.3 wins/mo; median self-eval runs 740 words; promo one-pagers cite a number in 3/3 stories" — the dataset no HRIS publishes (they'd never show you the cross-company shape of a career file). Seeded honestly day one from the public corpus (Deel's 70 examples, Lattice/Updoot examples, jvns's own doc), labeled pending-n. Weekly SSG pages own the exact queries the vendor SEO currently monopolizes: "self evaluation examples [role]", "promotion one-pager template", "brag document template", "how to write performance review self assessment" — the consumer side of the counter, with receipts.

### Positioning
HRIS tools are the company's system of record; **BragFile is the only system of record you own.** Your manager writes the review inside their tool; you walk in with the file. Blog posts are the pamphlet; BragFile is the ledger + radar + case. The HRIS vendor sells to the CPO; BragFile sells to the person whose career is on the line — and the file follows them forever.

### House non-overlap (checked twice)
- **ProofBuild** (2026-02-28) = contractor proof-of-work to get **paid** (invoice/dispute evidence) — different user (unpaid contractor), adversary (non-paying client), moment (billing, not review).
- **TimeSift** (2026-11-21) = reconstructing **billable hours** from local activity — money; BragFile is the **narrative case** for evaluation — status. Hours ≠ case.
- **DecisionLog** (2026-02-12) = decision journal (learning from choices) — not an accomplishment ledger.
- **JobPulse** (job-search tracking), **RefTrack** (references), **VoiceMine** (interview insights), **TalkReady** (conversation practice), **DraftCoach** (writing feedback), **ActionPull** (meeting actions) — none own review-cycle self-advocacy.
- NOT a subscription tracker, NOT a timesheet tool, NOT a general AI writer.

## 3. Target Users

1. **Primary: knowledge workers in review-cycled companies** (SaaS, tech, consulting, finance, pharma) — 25–45, 2–15 years in, the cohort that gets a self-eval 1–2×/year and dreads the blank form. Devs first (jvns's audience, r/cscareerquestions, X career-adjacent genre).
2. **Secondary: promotion-track ICs** — the subset with an active promo/raise this cycle; they pay the Cycle Pass for the one-pager + raise script.
3. **Tertiary: career coaches / recruiters / executive coaches** — client white-label: "I keep a BragFile for my client" is a differentiator they can show; 10-seat coach tier.
4. **Ivory tier: the job-switchers** — the file is the resume's raw material: export the last 24 months of win cards as a metrics-backed accomplishment list for the interview.

## 4. Market & Timing

- **TAM:** ~130M US knowledge workers; performance reviews run 1–2×/year in most 500+ employee companies; promo/raise cycles run continuously. Every H1/H2 review season is a guaranteed, self-announcing spike.
- **Why now (Dec 2026):** (1) review season is literally this month (the Dev.to dev-prep guide and the entire vendor "self-evaluation examples" wave all landed in Nov 2026); (2) the "AI writes my review" prompt culture proved the writing half is solved and cheap — the **data** half remains the unsolved, unowned half; (3) Claude-class Vision makes "screenshot your rubric" a free, zero-credential wedge (the Drawbridge/BillDelta trust posture); (4) the vendor SEO shelf ("self evaluation examples") is content-marketing-owned, not product-owned — a product with real data can take it.
- **Year-1 SOM:** 60K free files from the dev career-adjacent audience (jvns-pattern threads, r/cscareerquestions, X "career advice" genre) + the SEO shelf → 8% Pro ≈ $75K + 4K Cycle Passes ≈ $40K + 100 coach seats ≈ $47K ≈ **$160K ARR, near-zero CAC**. Recurring GTM is structural: every review cycle (twice a year, for every user, forever), every "how do I write my self-eval" thread (a weekly format), every promotion season.

## 5. Pricing

- **Free forever:** 1 active cycle, 25 win cards, 1 generation/cycle, public Brag Index — **free captures ARE the dataset**.
- **Pro $4/mo or $29/yr:** unlimited wins, lifetime portfolio across jobs (the compounding file), Coverage Map + radar nudges, Voice Tuner, promo one-pager + raise script, receipts, PDF export.
- **Cycle Pass $9.99 one-time:** one review cycle, all features — episodic pricing (the ShelfSure Launch Pass / Reverta Update Pass pattern; nobody starts a subscription for one review, but they'll pay for the artifact).
- **Coach $49/mo (10 clients):** white-label client files + client-ready exports.
- **Year-2:** anonymized Brag Index dataset licensing (salary/promotion-odds intelligence for HR analytics teams — they buy the cross-company shape no single company has). **NEVER** sell individual win content; the file is the user's, period.

## 6. Solo MVP (4–6 weeks)

- Next.js PWA + Supabase. Win capture = structured rows; Coverage Map = plain SQL over rubric slots; no ML, no HRIS integrations, no credentials.
- Claude: raw-note organization (~$0.01/capture), rubric parsing from screenshot (~$0.03, Vision), generation (~$0.10/run).
- OneSignal: D-14/D-7/D-1 cycle nudges (user declares cycle start → the loop runs itself).
- Weekly SSG Brag Index pages (the SEO shelf).
- v1 is local-first with sync: the file is the user's; exportable to Markdown/PDF any time (the anti-HRIS lock-in statement, built in).

## 7. Design (ui-ux-pro-max)

**Concept: "the career archive — one folder, dated entries, and a case that builds itself."** A calm paper-and-ink archive room; the folder at the top of the screen is the whole product.

- **Palette:** archive-ink `#101418`, panel-steel `#1A2027`, win-green `#3FB950` (polished wins — the only color that means *ready*), raw-amber `#FFB454` (RAW captures + gap slots), exec-blue `#5CC8FF` (exec voice / one-pager accents), paper-cream `#F4EEE2` (one-pager + receipt), vague-red `#E5484D` (stamps only).
- **Type:** Fraunces for verdicts/verdict-stamps, Inter for body, JetBrains Mono for every date/word-count/metric/tag ("numbers are monospace or they lie").
- **Signature components:**
  - **THE WIN CARD** — dated, tagged, metric-stamped, RAW/POLISHED/USED status edge; the 10-second capture morphs raw text → card (the whole product in one animation).
  - **THE COVERAGE MAP** — rubric competencies as slots, filled vs empty, with the day-counter "23 days left in cycle" — the whole product in one glance.
  - **THE VAGUE METER** — a sentence strip that flips VAGUE (red stamp) → CONCRETE (green) with the numbers filling in from the file — the only confetti is a card hitting POLISHED.
  - **THE PROMOTION ONE-PAGER** — single sheet on paper-cream, 3 stories × before/after/number, the shareable artifact.
  - **THE RECEIPT** — thermal zigzag tear: "REVIEW SUBMITTED · 14 WINS · 3 GAPS CLOSED · 12 MIN" — the PityTrack/Upheld shareable + leverage artifact.
- **Voice:** the calm career archivist — "Your file has 14 wins. 0 of them touch mentorship. 23 days left in the cycle." — receipts, numbers, zero flattery, zero sycophancy.
- **Every screen ends in ONE action:** Log, Polish, or Generate.

---

*Positioning line: HRIS tools are the company's record. BragFile is the only one you own — and it follows you forever.*
