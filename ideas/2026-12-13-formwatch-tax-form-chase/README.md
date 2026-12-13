# FormWatch 📨 — The Tax-Form Chase Tracker

> **"Your W-2 isn't a document. It's a deadline someone else controls — and nobody tells you when it's late, who owes it, or what to do when it never shows."**

**Date:** 2026-12-13
**Source:** Web + seasonal research (IRS form-delivery deadlines; recurring "missing W-2 / where's my 1099" January search wave; gig-platform 1099 chase threads)
**Status:** 💡 Idea + ✅ Prototype

---

## The One-Liner

FormWatch tracks every tax form **other people legally owe you** — your old employer's W-2, the gig platform's 1099-NEC, your broker's consolidated 1099 — with the statutory deadline, a chase ladder for when it's late, and the exact fallback (IRS wage transcript, Form 4852, extension) when the form never arrives.

---

## The Problem

Every January, tens of millions of Americans sit and wait on paperwork **they cannot produce themselves**:

- **The job-changer's orphan W-2.** You left Employer A in June. It's January. Employer A's W-2 never showed up — or worse, showed up *wrong* (missing wages, wrong box 1). You have no login to their payroll system anymore. The form is legally required by **January 31** (IRS), but *you* are the one who has to notice it's missing and chase it.
- **The gig worker's 1099 limbo.** DoorDash, Uber, Instacart, Amazon Flex — each owes a 1099-NEC (or 1099-K) if you cleared the threshold, each has its own portal, its own "we mail in February" excuse, and its own support loop that never answers. You have four platforms, four deadlines, zero visibility.
- **The investor's late consolidated 1099.** Brokerages file an extension and push the consolidated 1099 to **mid-February or later**. You want to file early, but you're blocked on one piece of paper.
- **The wrong-form confusion.** Is it a 1099-NEC or a 1099-K? Do you even *get* one? Did your employer file a W-2c (corrected)? Nobody explains which form you're owed and when.

### Why it hurts

1. **The deadline is asymmetric.** The *issuer* has a legal deadline (Jan 31 for W-2/1099-NEC/1099-K). *You* have a deadline too (Apr 15 filing, or an extension) — but you're the one who has to detect the miss, because nobody pings you.
2. **The chase is a secret ladder.** Employer → payroll provider (ADP/Workday/Paylocity portal) → written demand → **IRS wage & income transcript** (free, instant, from irs.gov — the form the issuer *reported to the IRS*) → **Form 4852** (substitute W-2) → file extension. Most people don't know rung 4 exists. They just… wait, or file late.
3. **You lose track of *who owes what*.** Change two jobs in a year + do gig work + hold a brokerage account = 5+ forms from 5+ issuers with 5+ deadlines. There is no single board.
4. **The stress is seasonal and guaranteed.** This is a *once-a-year-per-person* event that repeats for ~160M filers forever. It's the most reliable recurring pain in personal finance — and it's almost entirely unowned on the *consumer chase* side.

---

## Why Now (Dec 13 timing)

- Forms begin landing in **early January**; the statutory **Jan 31** issuer deadline is ~7 weeks out. The "where's my W-2" search wave is about to crest.
- The 2026 filing season is already live for some (early filers, extension planners). Building now means launching *into* the spike, not after it.
- This is a **structural recurring GTM moment**: every January, guaranteed, for as long as there are employers and platforms.

---

## The Solution

FormWatch is a **consumer-side ledger for the tax forms you're owed** — zero payroll logins, zero broker credentials. You tell it who you worked for / earned from / invested with in the tax year; it builds your **Form Board**, watches the clock, and hands you the next rung the moment a form is late.

### The flow

1. **THE BOARD (free wedge, 90 seconds, zero credentials)**
   Add your 2026 income sources — employers (incl. ones you left), gig platforms, brokerages, a student-loan servicer (1099-E), a crypto exchange (1099-DA). Each becomes a **Form Card**: `Employer A → W-2 → due Jan 31`. FormWatch knows the *statutory delivery deadline* per form type and the *typical real-world lag* per issuer class, so each card carries a live status: `ON TRACK · DUE SOON · LATE · MISSED`.

2. **THE WRONG-FORM EXPLAINER**
   "You did DoorDash in 2026 — you're owed a **1099-NEC** if you were paid as an employee-contractor over the threshold, or a **1099-K** if you were paid as a merchant. Here's which, and why." Plain-English, per source. Kills the confusion before it becomes a missed form.

3. **THE CHASE LADDER (the killer feature)**
   The moment a card goes `LATE`, FormWatch reveals the next rung — one at a time, each an artifact you review and act on:
   - **Rung 1 — Nudge:** a pre-written email/SMS to the employer's payroll or the platform's support, citing the Jan 31 deadline.
   - **Rung 2 — Provider portal:** "Employer A uses ADP. Here's the exact self-service login to pull your W-2 yourself, no employer needed."
   - **Rung 3 — Written demand:** a dated demand letter template (creates the paper trail).
   - **Rung 4 — IRS wage transcript (the one nobody knows):** step-by-step to pull your free **Wage & Income Transcript** from irs.gov — the wages *the employer already reported to the IRS*. This is the unlock: you don't need the employer's paper to know your numbers.
   - **Rung 5 — Form 4852 / extension:** if the transcript is wrong or missing, File Form 4852 (Substitute W-2), or file Form 4868 for an extension so you're never late.
   Each rung carries the **deadline math** ("you have X days before the Apr 15 wall") and a plain-English "what this costs you if you skip it."

4. **THE READINESS METER**
   One number: **"Can you file?"** — `3 of 5 forms in hand · 2 LATE · est. filing blocked ~9 days`. Turns a pile of anxiety into a single progress bar with a date.

5. **THE RECEIPT**
   When the last form lands: a thermal zigzag-tear artifact — `ALL FORMS IN · 5 of 5 · chase took 11 days · filed Apr 2 · $0 late` — the shareable "I survived W-2 season" proof (house PityTrack/Upheld pattern).

6. **THE ISSUER LAG INDEX (crowd moat + SEO shelf)**
   Anonymized, crowd-corrected data on **how late each issuer class actually is**: "Brokerages: median consolidated 1099 lands Feb 14 (n=41,208). Gig platforms: 1099-NEC median Feb 8, 22% still missing by Feb 20." Weekly SSG pages own the queries nobody answers well — *"when do I get my 1099 from [platform]"*, *"[broker] 1099 late"*, *"missing W-2 former employer"* — seeded honestly day one from public deadline rules + this season's threads, labeled pending-n. This is the dataset no incumbent has, because incumbents are employer-side (payroll) or filing-side (TurboTax), never the *chase*.

---

## Positioning

TurboTax/H&R Block own the **filing** moment — but they assume you already *have* the forms. Payroll providers (ADP, Workday) own the **issuer** side — they serve the employer, not the ex-employee who lost access. **Nobody owns the chase** — the consumer-side wait between "I left" and "I can file." FormWatch is the accountability layer for paperwork other people owe you.

Think: **Upheld for tax forms.** Upheld tells you your odds and route when a company stonewalls a *complaint*; FormWatch tells you your route and deadline when an issuer stonewalls a *form*. Same DNA (crowd odds + escalation ladder + receipt), different object.

---

## House Non-Overlap (checked twice)

- **SideQuest (2026-04-17)** = gig *earnings* dashboard (how much did I make). FormWatch = the *tax form* that platform owes me. Different object (money vs. paperwork), different moment.
- **NetNet (2026-11-07)** = per-project *profit* ledger (has a tax *estimate* pack). It tells you what you owe; it does not track forms owed *to* you.
- **ShiftSnap (2026-02-25)** = per-shift *earnings* after the shift. Money side.
- **FlexClock (2026-10-29)** = FSA/HSA *spend-down* deadline clock (use-it-or-lose-it benefits). Different clock, different object — it's about spending money you have, not chasing a form you're owed.
- **RenewRadar (2026-02-14)** = *your own* document expiries (passport, license, registration). FormWatch tracks forms *third parties* owe you — different direction entirely.
- **TariffTag / PlanMath / BillDelta** = product tariffs / insurance / fee creep. Unrelated.
- **Upheld (2026-11-05)** = complaint-escalation odds board. FormWatch shares the *ladder + receipt* DNA but the object is a tax form with a statutory delivery deadline, not a stonewalled claim. Complementary, not overlapping.
- NOT a filing tool, NOT a payroll portal, NOT an earnings tracker, NOT a document-expiry tracker.

---

## Pricing

- **Free forever** — the Form Board (unlimited sources), statutory deadlines, Wrong-Form explainer, Readiness Meter, public Issuer Lag Index. The chase-ladder reveal + crowd data compound with every free user; **free-tier-as-moat**.
- **Chase Pro $9/mo or $39/season** — full Chase Ladder (all 5 rungs + drafted letters), IRS-transcript walkthroughs, Form 4852/4868 guidance, deadline-precise alerts, family mode (track a spouse's + teen's first job). Priced against *one* missed deadline / one late-filing penalty, not a subscription.
- **Season Pass $14.99 one-time** — episodic pricing for the single January–April window. Nobody subscribes for one tax season; this catches them.
- **Year-2 B2B $2–5/employee/yr** — "offboarding form assurance" for HR/payroll: guarantee every departing employee gets their W-2/alerts, cut the "my W-2 never came" support ticket. Sold to the *employer* who currently eats that ticket.
- **NEVER** take payroll logins, broker credentials, SSNs, or filed-return data — the zero-credential, transcript-based posture *is* the brand (Drawbridge/BillDelta trust posture).

---

## Market

- **TAM:** ~160M US individual filers; effectively everyone with a prior-year employer, a gig side-income, or a brokerage gets ≥1 third-party-owed form. Job-churn alone (average US tenure <4.5 yrs) orphan millions of W-2s every year.
- **Recurring GTM:** *guaranteed annual* — the Jan 31 issuer deadline + the "where's my W-2 / when's my 1099" search crest + every gig-platform 1099 controversy + every "brokerage filed an extension" thread. No other idea in this catalog has a harder-wired recurring moment.
- **Year-1 SOM:** 60K free Boards across the Jan–Apr window (reply-guy on the seasonal threads + the SEO shelf) → 8% Chase Pro/Season ≈ $55–70K + 40 HR/offboarding pilots ≈ $40–80K ≈ **$100–150K ARR near-zero CAC**, recomputing every single year.

---

## Solo MVP (4–6 weeks)

- Next.js PWA + Supabase.
- **Form-deadline table** as pure data (seeded from IRS delivery rules: W-2/1099-NEC/1099-K = Jan 31; consolidated 1099 extension to ~Feb 17; 1099-E; 1099-DA) + issuer-class lag priors (community-corrected).
- **Status engine** = plain date math over per-card deadlines (no ML).
- **Chase Ladder** = curated rung content + Claude-drafted letter templates (~$0.02 each); IRS-transcript / 4852 / 4868 walkthroughs as static guided pages.
- **Issuer Lag Index** = crowd submissions + honest seed, weekly SSG pages.
- OneSignal deadline alerts; SES for drafted-letter delivery (user reviews & sends).
- **Zero payroll/broker integrations, zero credentials, zero ML** — the deadline is date math, the moat is plain SQL + the ladder nobody else publishes.

---

## Design (ui-ux-pro-max)

**Concept:** *"the mailroom at 4pm on Jan 30 — one board of envelopes, a clerk who knows which ones are late, and the drawer key to the IRS transcript."*

- **Palette:** mailroom-ink `#12100C`, panel-walnut `#1D1A14`, delivered-green `#3FB950`, due-amber `#FFB454`, missed-red `#E5484D` (stamps only), transcript-cyan `#5CC8FF` (the IRS unlock), envelope-cream `#F4EEE2` (the forms/receipts).
- **Type:** Fraunces verdicts + Inter body + **JetBrains Mono for every form name / deadline / dollar / day-count** ("deadlines are monospace or they don't count").
- **Signature components:**
  - **THE FORM BOARD** — a rack of envelope cards, each a form + issuer + deadline + a live status lamp (`ON TRACK / DUE SOON / LATE / MISSED`). The whole product in one glance.
  - **THE READINESS METER** — one big bar, `3 of 5 IN HAND`, with the est. filing-blocked date.
  - **THE CHASE LADDER** — 5 rungs, `YOU ARE HERE` marker, each rung a paper artifact that unfolds; rung 4 (IRS transcript) glows cyan — *the unlock*.
  - **THE WRONG-FORM CARD** — source → the exact form you're owed, with the "why" in one line.
  - **THE RECEIPT** — thermal zigzag tear + rotated `ALL FORMS IN` stamp (the only confetti).
  - **THE ISSUER LAG INDEX** — one big per-issuer-class bar chart, the shareable dataset.
- **Voice:** the mailroom clerk who's seen every envelope come through — *"Employer A's W-2 is 9 days late. Here's the ADP portal — you can pull it yourself in 4 minutes. Or here's the transcript rung."* Receipts, deadlines, zero blame on the user.
- **Every screen ends in ONE action:** Add, Chase, or File.

---

## Prototype

See [`prototype/index.html`](prototype/index.html) — the Form Board, Readiness Meter, Chase Ladder (with the IRS-transcript unlock), Wrong-Form explainer, and the receipt, as an interactive single-file demo.

---

## Sources

- IRS statutory delivery deadlines (W-2 / 1099-NEC / 1099-K by Jan 31; consolidated 1099 extension practice) — irs.gov general instructions.
- IRS Wage & Income Transcript + Form 4852 (Substitute W-2) + Form 4868 (extension) — the consumer fallback ladder.
- Recurring seasonal "missing W-2 / where's my 1099 / brokerage 1099 late" search + support-thread wave (Jan–Apr), validated via this run's web research on the December gift/receipt + holiday-deadline seasonal cluster and gig-platform 1099 coverage.
- House pattern lineage: Upheld (escalation odds + receipt), BillDelta/Drawbridge (zero-credential trust posture), PityTrack (thermal receipt shareability).
