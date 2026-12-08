# Venire — The jury-duty survival kit

**Date:** 2026-12-07
**Source:** Web / FTC / catalog gap scan (300 ideas, zero jury coverage)
**Status:** Idea
**One-liner:** "A letter arrived. It says 'juror.' Now what? Venire decodes your summons, tells you if the call threatening arrest is a scam, checks your way out — and shows you exactly what service costs you." — the moment-to-moment companion for 15M+ Americans summoned each year.

---

## Problem Statement

A jury summons is one of the few government letters that lands in your mail with **zero context and a real penalty attached** — and almost nobody has ever been through it, so nobody knows what to do.

**The scale is enormous and permanent:**
- ~15M Americans are summoned to jury duty each year (ATRA); NPR/Pew peg it at ~32M opened-mail moments, with ~15% of US adults receiving a summons annually (Pew 2017/2024) — and only ~10M actually report (Paychex).
- Ignore the summons and a judge can hold you in **contempt of court** — fines, and in extreme cases up to ~30 days (r/antiwork legal threads; state-by-state variance). Most people who ignore it don't know the rule; most who *respond* don't know their options.

**The pain has four distinct peaks, and no product covers more than one:**

1. **"What is this letter?"** — Summons arrive as confusing bureaucratic mail: juror ID numbers, "venire," report dates that may be months out, response deadlines that may be 7-10 days. People forward them to Reddit ("what happens when you ignore notice from jury office?" — r/juryduty, recurring format) because there is no decoder.
2. **"Is this even real?"** — THE 2026 HOOK: the FTC published a consumer alert (June 2026, consumer.ftc.gov): *"Ignore calls, texts, and emails threatening arrest you for missing jury duty"* — scammers now pose as jury offices, threaten warrants, demand payment by gift card, and even run **fake jury-duty websites** (FTC Aug 2025 alert). The Hill, thinkitsascam, and scampreventionguide all covered it. Real courts NEVER demand payment over the phone — but a terrified person can't tell a real follow-up call from a scammer, and there is no verification tool. "Courts never demand payment over the phone. In fact, no government agency will." (FTC).
3. **"Can I get out of it?"** — Exemptions (age, felony, citizenship) and excuses/deferments (students, caregivers, medical, prior service, financial hardship) are **state-specific** and buried in court websites. Advocates charge $100-200/hr. Static tools exist (recordinglaw.com exemption checker, excusefromjury.com letter generator) but none combine eligibility + citations + drafting + deadline tracking.
4. **"What does this cost me?"** — Federal jurors get **$50/day** (days 1-10), $60 from day 11 (28 U.S.C. §1871). State pay ranges from **~$2/day in some SC counties to $100/day in North Dakota** (jurydutyguide.com, Nov 2026). Only **8 states** require employers to keep paying wages (NY: full pay; others like NV require none — Workforce.com 2026). For hourly and low-wage workers, missed pay can mean missed rent (legalcamp.org). Nobody shows a person their *actual* number before they decide how to respond.

**The competitive field is a drawer of static tools:**
- excusefromjury.com — letter generator + pay tables (editorial, no personalization, no deadlines, no scam check)
- jurydutyhelp.com / jurydutyguide.com / jurydutypayguide.com — pay calculators and state guides (blogs)
- recordinglaw.com — exemption checker (one widget on an SEO site)
- Court eJuror portals — the *incumbent*, but per-district, form-shaped, zero guidance, zero context ("submit a request," not "here's your odds and your letter")
- r/juryduty (the forum IS the product today)

Nobody owns the **moment**: letter-in-hand → decode → decide → respond → serve → done. This is the BillCreep pattern again (demand-side proof, editorial supply, zero tooling) plus the FTC scam wave as a recurring news cycle.

## Target Users

- **Primary: the first-timer** — any of the ~15M summoned annually who has never navigated this. Motivated by confusion + fear of penalties, not by civic pride.
- **Secondary: the scam target** — elderly or anxious person receiving "you missed jury duty, pay a fine or face a warrant" calls/texts (the FTC's exact victim profile). The free verification wedge is shareable family content ("Mom, send me the number, I'll check it").
- **Tertiary: HR/payroll teams** — employers field summons questions constantly and eat lost productivity with no tooling (Year-2 B2B).
- **Quaternary: the chronically-overlooked** — digital nomads, snowbirds, people who moved mid-summons (r/digitalnomad threads): out-of-state responders with no local knowledge.

## Proposed Solution

**Venire** — decode the summons, verify the threats, check the exits, draft the letter, count the cost. One timeline, one countdown, one artifact at the end.

1. **Summons Decoder (free wedge, 90 seconds)** — photograph the summons or forward the email to decode@venire.app → Claude Vision extracts court, juror ID, report date/time/location, **response deadline**, and whether response is required → a **Case Card**: the facts in plain English, a live countdown to the deadline (D-14/D-7/D-3/D-1 pushes — FlexClock/Upheld deadline engine), and the ONE action due now. No account required for the first decode (Drawbridge/BillDelta trust posture — zero credentials, ever).
2. **Scam Shield (free, viral)** — paste the phone number, text, email, or URL → verdict against the FTC pattern file: known scam scripts ("pay by gift card," "warrant threats," fake domains mimicking court sites), the golden rule engine ("no real court demands payment by phone/text — ever"), and the real court's actual contact path so the user can verify out-of-band. Every verified-scam report feeds a public **Scam Pattern Registry** (crowd moat, unbootstrapable without users). "ARREST WARNING — jury duty" texts are the #1 entry; the registry is weekly-refreshed SSG content owning the "is this jury duty call real" queries.
3. **Exit Checker (free)** — 8 questions (age, prior service, student status, caregiving, health, citizenship, financial hardship, distance) → state-specific **EXEMPT / ELIGIBLE FOR EXCUSE / DEFERRABLE / PROBABLY SERVE** verdicts with the exact statute or court rule cited per option ("FL Stat. §40.01 — age 70+ exemption"; "hardship deferrals: [district] local rule 7.2"). Verdict stamps, not walls of text. Crowd layer later: deferral grant rates by court type ("hardship deferrals granted ~60% in rural districts, ~25% in urban — n=…", PityTrack odds-table pattern, honest-seeded from public advocacy-org data day one).
4. **Letter Drafter ($19 one-time)** — the excuse/deferment request pre-filled with the user's Case Card facts, citing THEIR state's rule, with the evidence checklist the court actually wants (doctor note wording, enrollment verification, caregiver affidavit) — user reviews, signs, submits through the court's own portal/mail. Never auto-files (Upheld/Drawbridge posture). Plus the **employer letter** variant with the state's leave-protection citation.
5. **Pay Truth (free)** — enter your wage → the real number: court per-day rate (federal $50/$60, state table) + employer obligation in YOUR state (one of the 8 states that must keep paying you) + mileage/reimbursement + "what 3 days of service actually costs you: $X." The number that decides whether you fight for an excuse or reframe it as paid civics. Shareable receipt: "Jury duty cost me $612. The court paid $15."
6. **Service Day Prep + Receipt** — what to bring (ID, the letter itself), typical timeline (arrive → questionnaire → wait → selection → release times vary by district, crowd-sourced per courthouse), parking/dress/phone reality, and the artifact at the end: the **SERVED stamp** — "3 days. 2 cases. $150." Annual civic wrap ("You served. 0.000003% of Americans did.") — LifeWrap-style share card.
7. **Deadline Engine (the retention hook)** — every case runs on one countdown: response due, deferral decision expected, report date, plus follow-up nudges ("no word from the court by D-2? here's the phone script and the clerk's email"). Missed deadlines are where contempt lives; this is the harm-reduction core.

**What Venire is NOT:** legal advice (information + citations + drafts the user reviews — same posture as HOA Shield/Upheld), a law firm referral marketplace (advocates charge $100-200/hr for what the Exit Checker answers free — the brand is the honest free answer), a court portal replacement (it prepares you FOR the portal), or a scam-blocking app (Scam Shield is verification-by-knowledge, never call blocking).

## Positioning vs. existing tools

- excusefromjury.com: letters only, generic, no case state, no deadlines, no scam check. Venire starts at YOUR letter.
- jurydutyguide/payguide blogs: reference tables, no personalization, no artifact.
- recordinglaw checker: one question widget on an SEO site; no drafting, no tracking.
- eJuror / court portals: the form IS the experience; zero context about rights, odds, cost, or scams. Venire is the layer AROUND the portal.
- r/juryduty + FTC consumer alerts: the demand proof — recurring question formats with editorial answers and zero product behind them.

## House pattern fit

- **Decoder wedge** (Waylock appointment ingest, BillDelta receipt snap, Upheld case decoder): photo/forward → structured card. Zero credentials.
- **Deadline engine** (FlexClock, Reinstated, Upheld): the countdown IS the product's spine.
- **Odds tables + Scam registry** (PityTrack, InReview): crowd corpus unbootstrapable without users; honest public-data seeding day one.
- **Receipt artifact** (PityTrack receipts, LifeWrap, Addback memo): SERVED stamp + Pay Truth card = shareable, viral, SEO.
- **Episodic pricing** (NameSync, Addback Deal Pass, Reinstated Case Pass): jury duty happens every few years at most — subscriptions are structurally wrong; one-time pass matches the event.
- **SSG truth pages**: "jury duty pay [state]", "how to get out of jury duty [state]", "is this jury duty call a scam", "[district] courthouse what to expect" — hundreds of high-intent queries currently owned by thin blogs.

## Pricing

- **Free forever:** Summons Decoder (3 cases), Scam Shield (unlimited lookups — the dataset IS the product and the viral loop), Exit Checker (full verdicts + citations), Pay Truth, Service Day basics, public truth pages. Decoder density and scam reports feed the moat; free-tier-as-moat.
- **Juror Kit $19 ONE-TIME:** full Letter Drafter (excuse/deferral + employer variants), evidence checklists, deadline tracking with pushes, follow-up phone scripts, PDF packet ready for the court portal, SERVED receipt + civic wrap. Priced against the $100-200/hr advocate and against one missed paycheque. Episodic event, episodic price.
- **Family Shield $29/yr (Year-2):** scam-alert forwarding for elderly parents (they forward the weird call, you get the verdict), shared Case Cards for caregivers handling a parent's summons. The FTC victim profile IS the buyer profile — adult children.
- **Year-2 B2B — HR/Jury Leave Desk $2-4/employee/yr:** summons intake decoder for HR inboxes, auto-generated employee letters with state leave-law citations, cost forecasting ("jury season" budgeting). Employers currently field this as unpaid HR support tickets.
- **NEVER:** court referral fees, advocate kickbacks, or data sales — the "we tell you how to get OUT and we don't profit from you going" posture is the entire brand.

## Market

- **TAM:** ~15M summons/yr (ATRA) up to ~32M mailed (NPR); ~10M actually serve. Plus the scam layer: FTC alerts June 2025/2025/2026 = a rising, covered, recurring wave.
- **Year-1 SOM:** seed via the scam news cycle + r/juryduty reply-guy + SSG truth pages → 60K free decodes → 5% Juror Kits ($57K) + scam-registry virality → 20K email captures → 3K Family Shields ($87K, Year-2) ≈ **$60-150K ARR** near-zero CAC in Year 1. Every FTC alert, every "what happens if I ignore it" thread, every state pay-law change is a recurring GTM event; December-March is peak summons-response season in many districts.

## Solo MVP (4-6 weeks)

Next.js PWA + Supabase; Claude Vision for summons extraction + Claude for letter drafting (~$0.03/case); SES inbound (decode@) + email-forward ingest; state statute/rule dataset (top 10 states day one from published codes — honest cited seed, Upheld posture); pay-rate table (public, 50 states + federal, from jurydutyguide/payguide tables); scam pattern file (FTC alerts + known scripts, plain-text rules, no ML); plain-SQL odds tables later; OneSignal deadline pushes; weekly SSG truth pages; react-pdf for the letter packet. No court integrations in v1 (portals are per-district and form-posting is out of scope — user reviews and submits). Local-first Case Card (IndexedDB) with optional sync.

## Design (ui-ux-pro-max)

**"The clerk's desk on summonses-day — manila, ink, and one stamp at a time."** Courtroom formality softened by the fact that the user is scared and tired.

- **Palette:** ink navy `#101526` (the suit), clerk steel `#1A2236` (panels), manila cream `#F1E9D4` (paper — Case Cards and letters render AS manila documents), gavel amber `#E8A33D` (deadlines/actions), served green `#3FB950` (the only confetti — EXEMPT + SERVED), scam red `#E5484D` (stamps and alerts only), citation cyan `#6FB3E0` (statute references).
- **Type:** Fraunces (display/verdicts — the gravity of a courthouse) + Inter (body) + JetBrains Mono (ALL numbers: juror IDs, dates, deadlines, dollar figures — "deadlines are monospace or they're missed").
- **Signature components:**
  - **The Case Card** — manila document with a punched hole, stamped verdict top-right (DECODING → DEADLINE SET), countdown strip sticky at top on mobile
  - **Verdict stamps** — rotate-in EXEMPT (green) / EXCUSE-READY (amber) / SERVE-BOUND (steel) — the Exit Checker's whole output is one stamp + citations
  - **Scam Shield verdict panel** — huge SCAM / REAL / CAN'T TELL stamp; CAN'T TELL always ends in "call the court directly: [real number from their site]" — never false confidence
  - **Pay Truth receipt** — thermal-paper card, zigzag tear: "COST $612 · PAID $15 · YOUR STATE: employer must pay: NO"
  - **The SERVED stamp** — end-of-journey artifact, the only celebration the app fires
- **Voice:** the calm court clerk who has processed ten thousand of these — plain words, zero jargon ("venire" → "the list you're on"), never cute about someone's fear, never bureaucratic. Every screen ends in ONE action: **Decode, Check, or Respond.**
- **Accessibility:** WCAG AA — the audience skews 45+ for the scam wedge; 16px+ body, high contrast on stamps, no color-only verdicts (icon + text + color).

## Sources

- FTC Consumer Alerts: "Ignore calls, texts, and emails threatening arrest you for missing jury duty" (June 2026, consumer.ftc.gov); "Scammers are using fake websites in a twist on jury duty scams" (Aug 2025); "That call or email saying you missed jury duty and need to pay? It's a scam" (Mar 2025)
- The Hill: "'Jury duty' scam: How it works and what to watch out for" (June 2026); thinkitsascam.com (June 2026); scampreventionguide.com (Nov 2026)
- ATRA: ~15M Americans summoned annually; NPR (2015) + Pew Research (2017/2024): ~32M summoned / ~15% of adults / <5% serve; Paychex: ~10M report
- Jury pay: 28 U.S.C. §1871 ($50/day, $60 day 11+, workplacefairness.org Aug 2026); jurydutyguide.com (Nov 2026: $2 SC counties → $100 ND; only 8 states require employer wage continuation); Workforce.com (2026 state laws: NV no pay required); employsome.com (June 2026)
- Contempt/penalty threads: r/juryduty (2024-2025 recurring), r/antiwork, r/legaladviceofftopic, r/NoStupidQuestions (2025), r/digitalnomad
- Competition scan: excusefromjury.com, jurydutyhelp.com, jurydutyguide.com, jurydutypayguide.com, recordinglaw.com exemption checker, uscourts.gov eJuror, district-court portals (Collin County TX example)
- Catalog gap scan: 300 ideas in duncan-ideas index — zero jury/summons coverage (checked twice: name scan + full-text grep)

---

**Demo:** [prototype/index.html](prototype/index.html)
