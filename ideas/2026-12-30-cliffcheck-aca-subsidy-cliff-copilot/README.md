# Cliffcheck 🧗 — The ACA Subsidy Cliff Copilot. "One dollar over the line and your subsidy goes to ZERO. Cliffcheck shows you the line before you cross it."

> **"The average American just paid $113/month for Marketplace coverage. For 2027, the same person faces ~$290. Not because their doctor changed — because the enhanced subsidies expired, the 400% FPL cliff came back, and benchmark premiums rose 13%. Above the line the credit isn't reduced. It's *gone*. And nobody told 24 million enrollees where the line is."**

**Date:** 2026-12-30
**Source:** Reddit-adjacent web trend sweep (fetched 2026-12-30): healthinsurance.org, KFF via govtschemes, NPR (Dec 23), michalekhealthsolutions (Dec 24), apollo-insurance, healthcareinsider
**Category:** Consumer Finance / Health Insurance / Government-Benefit Navigation
**Status:** Idea documented + interactive prototype

---

## 1. The Spark — What the News Cycle Was Screaming This Week

Three stories collided in the second half of December 2026, all hitting the same vulnerable population from different angles:

1. **THE SUBSIDY CLIFF IS BACK.** The enhanced premium tax credits (ARP/IRA, which removed the 400% FPL income cap) **expired after 2025**. As of late Dec 2026, Congress has not extended them. A record **24.3 million enrollees** aged out of enhanced help, and for 2027 coverage the hard cliff returns: at **$1 above 400% FPL, the credit is zero — not reduced, gone.** (govtschemes, Dec 2; Union Star, Dec 23.) Worked example circulating Dec 24: a couple at **$86,000** income — just *under* the reported **$86,560** line for a household of two — faces roughly **$732/month** for the 2027 benchmark silver plan. One bonus raise pushes them over, and the credit vanishes entirely.
2. **PREMIUM SHOCK IS HERE.** KFF-reported benchmark silver premiums are up an average **13% for 2027**, on top of a 26% jump from 2025→2026. The average *net* premium people actually pay rose **58%** ($113 → ~$178 nationally, per beinginsurances' Dec 13 breakdown); individual case studies show $135 → $290/month. NPR's Dec 23 piece profiled a family facing **$30,000** for 2027 coverage.
3. **DEADLINE CHAOS.** CMS **extended** the 2027 enrollment deadlines in mid-December (Dec 22 for Jan-1-effective coverage; open enrollment now runs to **Jan 31, 2027** in 35 states + DC) — but HealthCare.gov itself still showed January 15 in parts of the site as late as Dec 16 (grantedhealth). People can't tell which deadline is real. Meanwhile NPR reported widespread **document-verification confusion** — applications pended because income paperwork wasn't uploaded correctly.

**The one-liner:** a binary, cliff-shaped financial trap — reintroduced silently, mid-premium-shock, during a deadline extension nobody can parse — with no consumer-facing instrument that answers the only question that matters: *"Will I be over the line, and what does that cost me per month?"*

---

## 2. Problem Statement

Five distinct pains, all peaking right now (Dec 30, 2026 → Jan 31, 2027):

1. **THE INVISIBLE LINE.** The 400% FPL cliff is a federal figure most enrollees have never seen. There's no personal dashboard that says "your projected 2026 MAGI is $84,200; the line for your household is $86,560; you have $2,360 of headroom." People discover the cliff in February when the renewal notice arrives — after coverage decisions are already locked.
2. **THE MARGINAL-RATE BLACK HOLE.** Above 400% FPL, the subsidy doesn't phase out — it *disappears*. Earning $1 more can swing your premium by **$500–900/month**. No calculator on the market shows this "cliff marginal tax rate." Employers doing comp planning and families doing year-end tax estimation are flying blind.
3. **THE DEADLINE PARADOX.** Deadlines moved (Dec 15 → Dec 22 → Jan 31), states diverge (35 states + DC on HealthCare.gov vs 12 state-based exchanges with their own dates), and official sites contradicted each other. Miss-the-deadline anxiety is producing panic-enrollments into wrong plans or no enrollment at all.
4. **THE DOCUMENT PURGATORY.** Marketplace income verification (the NPR pain) pends applications for weeks when documents are mismatched — during a shortened, extended-once enrollment window. Nobody tells you *before* submitting that your 1099 + bonus estimate will blow up your verification.
5. **THE COMPARISON GAP.** With credits shrinking, plan-tier math changed overnight: Bronze vs Silver vs a subsidy-free Gold, plus cost-sharing reductions (which only attach to Silver, and only below 250% FPL), plus deductibles. People can't compute *true annual cost* (premium + expected care − credit) across tiers, so they default to brand loyalty or whatever the marketplace pre-sorts.

**Why nobody self-serves today:** the numbers exist scattered across healthcare.gov plan pages, IRS FPL tables, KFF reports, and state bulletins — but no tool chains them into a *personal* answer ("your number, your state, your household, your deadline"). Insurance brokers won't show you the cliff because it makes them look necessary; navigators are overwhelmed; the marketplace itself is structurally neutral about "should you earn less this year."

---

## 3. Solution

**Cliffcheck** — a free-first web app (PWA) that turns the subsidy cliff from a hidden trap into a visible, plannable line.

### Core loop
1. **Enter household facts** (size, state, projected 2026 MAGI + income-type mix: W-2, bonus, capital gains, self-employed deductions).
2. **See YOUR line.** The app computes your household's 400% FPL figure (IRS poverty guidelines × 4, state-adjusted where Alaska/HI differ) and places you on a **cliff gauge**: Safe zone / Near-cliff (within 10%) / Over the line — with your headroom in dollars.
3. **See the cliff cost.** Slider past the line → live monthly premium delta ("crossing costs you +$732/mo = +$8,784/yr"). Shows the **cliff marginal rate** (effective % tax on the next dollar earned).
4. **Plan math.** For your zone: true annual cost of Bronze / Silver / Gold / catastrophic *with* the correct credit rules (credit capped at benchmark silver; CSRs only for Silver below 250% FPL; zero credit above 400%).
5. **Deadline radar.** Your state's real deadline(s) (HealthCare.gov vs state exchange), days-remaining countdown, and a "coverage-start" warning (enroll by Dec 22 for Jan 1; by Jan 15 for Feb 1; etc.).
6. **Document checklist.** Pre-submission verifier: what income documents the Marketplace will demand for your income mix, mismatch warnings *before* you submit, and a "verification runway" reminder if you're in a pended state.

### Differentiating features
- **"What-if" income planner:** "If I defer $3,000 of bonus to Jan 2027, my 2026 MAGI lands under the line" — pairs with tax-deferral strategy (only useful Dec–Jan, which is exactly when it's needed; keep for future years with rollover contributions/IRA deductions).
- **State exchange router:** knows which deadlines and subsidies (some states have their own reinsurance/subsidy programs that soften the federal cliff, e.g., CA, NY, MA, WA pathways) apply to you.
- **Employer mode (B2B):** anonymized cliff-density heatmaps for HR benefits teams — "12% of your workforce sits within $5k of the line this year."
- **Renewal watchdog:** March–July, when 2027 MAGI changes trigger mid-year Special Enrollment Periods, Cliffcheck alerts you *before* your income crosses the line so you can trigger an SEP instead of eating a surprise bill.

### What it is NOT
Not a broker, not an insurance seller, not medical advice. Free for the calculator; monetizes on depth (see §6).

---

## 4. Target Users

| Segment | Pain | Willingness to pay |
|---|---|---|
| **Near-cliff households** (300–450% FPL, ~24M affected by expiry) | Premium shock + invisible line; must decide by Jan 31 | Free tier; $19 "full plan math" one-time |
| **Year-end planners / accountants** | Clients' MAGI landing near the line; need deferral advice with dollar figures | $29/yr pro dashboard (batch scenarios) |
| **Employer HR / benefits teams** | Workforce premium shock → retention + benefits-cost anxiety | $2–4/employee/yr heatmap + comms kit |
| **Navigators & community health workers** | Overwhelmed caseloads; need a shareable client-facing calculator | Free + white-label $499/mo |
| **Freelancers / 1099 earners** | Income estimates are their own; verification chaos hits them hardest | Free tier + tip jar; SEP alerts $9 one-time |

**Beachhead:** near-cliff households in the 35 HealthCare.gov states during the Jan 1–31, 2027 window — a hard deadline creates urgency no other fintech product has.

---

## 5. Tech Stack

- **Frontend:** SvelteKit + Tailwind (PWA, offline-capable calculator), deployed on Cloudflare Pages/Workers. All cliff math runs **client-side** — income data never needs to leave the device (privacy = marketing).
- **Data layer:**
  - IRS Federal Poverty Guidelines (annual, versioned JSON, state variants for AK/HI)
  - 400% FPL figures + contribution-percentage tables (from CMS/HealthCare.gov rate files — public data)
  - State exchange registry: deadlines, state subsidy programs, SEP rules (curated JSON, updated per enrollment year)
  - Benchmark premium estimates: KFF state-benchmark data (public) seeded per state; user can override with their own quoted plan
- **Backend (thin):** Cloudflare Workers + D1 for saved scenarios, deadline alerts (email/SMS via Resend + Twilio), and the employer heatmap API.
- **Notifications:** cron-driven deadline radar (Workers Cron Triggers); renewal-window watchdog (Mar–Jul).
- **Compliance:** no PHI stored; calculator outputs labeled "estimate — not a coverage decision"; HIPAA-avoidant by design (we never store health data, only income brackets).
- **Prototype:** single-file vanilla HTML/CSS/JS (see `prototype/index.html`) — cliff gauge, premium math, deadline countdown, all runnable offline.

---

## 6. Monetization

1. **Free forever (the wedge):** cliff gauge + deadline radar + basic premium estimate. Viral by necessity — people share "I'm $2,360 from losing my subsidy" screenshots.
2. **$19 "Full Math" one-time:** true annual cost across all plan tiers for your state, what-if income scenarios, document checklist pack. Priced impulse-level because the deadline compresses decisions.
3. **$29/yr Pro:** tax-prep and financial-advisor dashboard — batch scenario engine ("run all 40 clients through the cliff"), CSV import, shareable PDF reports with disclaimers.
4. **$2–4/employee/yr Employer heatmaps:** anonymized cliff-density + open-enrollment comms kit for HR. Sold Q4, renewing annually with each enrollment season.
5. **Navigator white-label ($499/mo):** branded calculator for community organizations; they keep trust, we keep the pipe.
6. **Never:** lead-gen to insurance brokers. It would poison the "we show you the cliff" trust position instantly.

**Seasonality plan:** Jan is the spike; Mar–Jul renewal/SEP watchdog retains; Q4 (Oct–Dec) is when the *next* cliff scare sells employer deals.

---

## 7. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Congress extends enhanced subsidies before Jan 31 (it has happened before — 2021, 2022) | Product is deadline-agnostic: the gauge updates overnight; "what-if" mode covers both worlds. A last-minute extension is a *usage spike*, not a kill. |
| Numbers wrong → user enrolls into a loss | Every output labeled estimate; cite source + year; user-overridable plan quotes; never auto-file. |
| Healthcare.gov ships a real cliff calculator | They're structurally neutral and won't do personal projection, deferral what-ifs, or employer heatmaps. We're the layer above. |
| Trust: "another site harvesting my income" | Client-side-only math, no account required for the core loop, publish the exact formulas. |

---

## 8. Prototype

Open `prototype/index.html` in any browser. Fully offline, zero dependencies.

**Try it:**
- Household of 2, projected MAGI **$84,200** → gauge shows *Near cliff*, headroom $2,360.
- Drag MAGI to **$87,000** → watch the credit snap to **$0** and the cliff-cost counter hit ~$732/mo — the exact worked example from the Dec 24 coverage.
- Watch the deadline countdown to **Jan 31, 2027** and the Jan-1-coverage vs Feb-1-coverage warning.
- Switch state → deadline + state-subsidy notes change (CA/MA/NY show state-program softeners).

---

## 9. Why This Wins the Week

Every previous idea in this folder chases a *process* pain (waitlists, appeals, cancellations). This one chases a **deadline + a cliff** — two of the strongest behavioral accelerators that exist — aimed at 24 million people who are about to be surprised by a number nobody showed them. The window is literally 32 days old and closing Jan 31. Ship the gauge, ride the panic, keep the watchdog for renewals.
