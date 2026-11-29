# RateCard 📦🧾 — Your 3PL Knows What It Charged. Your Card Says Otherwise.

**Date:** 2026-11-29
**Source:** Web (Sunday mix) — scienceofapps.com "25 Unique Startup Ideas" (Nov 18, 2026, source 3 "unsexy problems": "Decoding 3PL invoices for online sellers — reading eight-page invoices is dull"), cross-validated by a wall of fresh November 2026 3PL-billing content (fulfill.com "16 Fee Benchmarks" Nov 12, flow.space "3PL Billing: Why It's Broken" Nov 2, amzprep "3PL Invoice Audit" Nov 26, debutify ShipBob rate-card teardown Nov 6, Trendtrack 3PL comparison Nov 6)
**Category:** B2B-lite / e-commerce ops / document intelligence
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Spark

Science of Apps' Nov 18 2026 roundup of unsexy, low-competition ideas lists **"Decoding 3PL invoices for online sellers"** with the honest first test: *audit one invoice*. This week's web layer makes the pain concrete and fresh:

- **flow.space, Nov 2 2026 — "3PL Billing Explained: Why It's Broken and How to Fix It"**: "A 3PL invoice audit involves reviewing charges against actual fulfillment activity, verifying labor and accessorials, and ensuring all fees are clearly defined and properly categorized." That whole paragraph is a part-time job. The editorial exists because sellers ask.
- **fulfill.com, Nov 12 2026 — "3PL Pricing in 2026: Rates, Costs and 16 Fee Benchmarks"**: "Of ten major 3PL pricing pages… (Stag, Fulfillrite) are entirely quote-gated." The benchmarks sellers need to audit invoices with don't exist publicly — the rate card is behind a sales call.
- **debutify, Nov 6 2026 — ShipBob teardown**: US B2C rate card (revised Jun 23, 2026) hides the real cost structure *on top of* per-order fees — $0.35/pick beyond plan, $0.45/fragile unit, $0.25/dangerous-goods order, returns at $1.70/order + $0.90/unit; plus $275/mo minimum, $975+ implementation, a **15–30% shipping-rate markup**, and a **3% credit-card surcharge on all invoices**.
- **Trendtrack, Nov 6 2026**: same ShipBob numbers independently — the markup + surcharge are the two lines almost nobody audits.
- **amzprep, Nov 26 2026 — "3PL Invoice Audit: Read Every Line and Spot Hidden Fees"**: aged-stock re-pricing past 90/180 days — "Slow stock costs more every month… move or clear slow sellers before they get repriced." The reprice is silent: the fee just appears larger, labeled "storage."

The structural gap: the 3PL ships against a rate card it controls the presentation of (quote-gated, PDF-annexed, versioned without notice), bills against it, and the seller — whose entire margin math sits on per-fulfilled-unit costs — reads the invoice the way everyone reads an 8-page statement: not at all. The industry norm per flow.space's own framing is to *assume* the invoice is right and argue about it quarterly, at renewal, with a spreadsheet, when the leverage is gone.

## 2. The Three-Hit Monthly Tax

1. **THE FINE-PRINT TAX** — accessorials (fragile, hazmat, dimensional-weight surcharges, card fees, markups) are computed by the 3PL's system against the 3PL's card. One wrong code on 300 units is $135 the seller never questions.
2. **THE SILENT-REPRICE TAX** — aged inventory crosses 90/180 days, storage re-prices 2–5×, and the invoice line just says "storage." Nobody connects the month-over-month creep to the specific SKUs that moved slow.
3. **THE LEVERAGE TAX** — disputes filed months later, or never, lose: 3PLs credit clean, line-specific, current-month disputes with cited rate; they wave away vague quarterly complaints. The audit window is ~30 days and nobody is tracking it.

## 3. The Product

**RateCard** — forward one invoice, get a line-by-line verdict against your rate card and market benchmarks, and a dispute pack that gets the money back while the window is open. Zero 3PL credentials, zero portal logins — the seller already receives the invoice PDF; that's the entire input.

- **THE AUDIT (free 60-second wedge)** — upload/forward the 3PL invoice (PDF/image/email to cards@ratecard.app) + pick your 3PL (ShipBob, ShipMonk, Flexport, ShipHawk, Stag, Fulfillrite, or "custom") + optionally upload the rate-card page (or pull from the seeded Rate Card Registry) → every line classified with a stamp: ✅ **ON-CARD** / 🟡 **ABOVE-CARD** (charged above the contracted rate) / 🔴 **NOT-ON-CARD** (fee not in your contract at all) / 🟠 **AGED-STOCK** (storage reprice detected, SKU-linked) / ⚪ **DUP** (duplicate of a line in last month's invoice). One big number at the top: `OVERCHARGED $412.37 THIS MONTH · 7 LINES`.
- **THE CARD MATCH** — the signature detail view: any flagged line opens side-by-side — invoice line (rate charged × qty) vs your card (rate contracted) with the delta in monospace: `$0.60 × 136 = $81.60 vs $0.45 × 136 = $61.20 → +$20.40`… the whole product in one row.
- **THE DISPUTE PACK (the money)** — one-page dispute letter citing each flagged line (line no., description, rate charged, card rate, delta, invoice date) + CSV for the bookkeeper + a "file by" countdown (30-day window, red at D-7). User reviews and emails it — RateCard never impersonates the seller (house trust posture). Thermal receipt when the credit lands: `CREDIT RECEIVED — $388.15 OF $412.37 · 6 OF 7 LINES · 11 DAYS` — the shareable artifact ("my 3PL refunded $388 after one line-by-line letter").
- **THE CREEP METER** — month-over-month drift per fee category vs your own card and vs the public Registry median: "storage/ub ran +22% over 4 months — your card allows $0.045/ub; you're at $0.055." The BillDelta pattern, 3PL-specific.
- **THE AGED-STOCK RADAR** — the amzprep pain, productized: SKUs approaching the 90/180-day reprice threshold with days-to-reprice countdowns and the est. monthly cost at the new rate — "SKU-2231 reprices in 12 days, +$1.80/mo. Liquidate or move." Turns a silent reprice into a decision with a deadline.
- **THE RATE TRUTH REGISTRY (moat + SEO shelf)** — per-3PL × per-fee benchmarks with n= and honest pending-n seeding: "ShipBob fragile surcharge $0.45/unit (n=214 invoices · card of 2026-06-23) · median across 10 3PLs: $0.38." Seeded day one from this week's public teardowns (debutify, fulfill.com, Trendtrack); every audited invoice compounds it. Weekly SSG pages own the unowned queries: "ShipBob hidden fees" / "3PL overcharged me" / "is [3PL] worth it" — queries currently answered by vendor-adjacent blogs (Trendtrack is literally a 3PL comparison blog; flow.space sells 3PL software). The quote-gating problem fulfill.com documents IS the moat: the first public, current, crowd-verified benchmark set wins the shelf.

**Positioning:** flow.space sells the 3PL's own billing software (conflict of interest — it's *their* instrument); spreadsheets and renewal-time arguments are the incumbent. RateCard is the seller's instrument: independent, line-specific, current-month, with the registry nobody can gate.

## 4. House Non-Overlap (checked twice)

- **BillDelta** (2026-10-31) = fee-creep auditor for CONSUMER service bills (phone/internet/subscriptions) — different user, document, and remedy (cancel/renegotiate consumer service vs dispute/refund a B2B fulfillment invoice against a contracted rate card).
- **BillProof** (2026-09-26) = MEDICAL bills (EOB matching, itemization fights).
- **NetNet** (2026-11-07) = per-project income-vs-expense ledger — seller's P&L, self-reported, no document audit.
- **Tarifftag** (2026-03-30) = product TARIFF scanning at purchase/import decision time — pre-purchase, government rates; RateCard is post-fulfillment, private contract rates.
- **ProgressPulse** (2026-02-12) = order in-transit tracking (carrier legs); **DropVault** (2026-04-06) = delivery proof. Neither touches money after delivery.
- Shared house PATTERN (document → line audit → dispute pack → thermal receipt), different vertical — same lineage as BillProof/BillDelta/Upheld/ChartHound, which is the house's proven repeat formula, not a duplication.

## 5. Pricing

- **Free forever:** 1 invoice/mo, 1 3PL, full line verdicts, public Registry + Aged-Stock Radar (the free audits ARE the dataset — free-tier-as-moat).
- **Pro $9/mo or $59/yr** — unlimited invoices, Dispute Pack + CSV, Creep Meter, multi-store, 12-mo history. Priced against one fragile-surcharge error (~$80+/mo).
- **Growth $29/mo** — multi-warehouse, bookkeeper sharing link, dispute-window SLA alerts, 3 warehouse accounts.
- **Year-2 B2B:** the Rate Truth Registry as licensed benchmark data ($499–1,999/mo) for logistics brokers, e-commerce consultants, and 3PLs themselves (they'll buy the index to price against it); white-label audit for 3PL-switching advisors. NEVER selling individual seller data — independence is the brand (Drawbridge posture).

## 6. Market & SOM

**TAM:** every US e-commerce seller on a 3PL — ShipBob alone has reported 20K+ merchants; ShipMonk, Flexport, ShipHawk, Stag, Fulfillrite, plus thousands of regional warehouses. The NA 3PL market is a multi-$10B/yr segment and the ecom-fulfillment wave (Shopify Plus merchants outgrowing in-house picking) keeps feeding it. Per-seller annual leakage from miscoding/creep: $300–3,000 — the audit pays for itself when it catches one hazmat code.

**Year-1 SOM:** 5K free audits via the SEO shelf ("ShipBob hidden fees" etc. — queries with zero independent answer), r/3PL, r/Shopify, r/Fulfillment word-of-mouth → 8% Pro (≈$27K) + 300 Growth (≈$105K) + 2 broker index pilots (≈$10K) ≈ **$140–160K ARR** near-zero CAC. Recurring GTM is structural: every 3PL's annual rate-card revision (the markup silently moves — the Creep Meter fires), every quote-gated 3PL's renewal season, and the permanent "is my 3PL overcharging me?" thread format.

## 7. Solo MVP (4–6 weeks)

Next.js PWA + Supabase. Invoice parse = Claude Vision over the PDF (~$0.02–0.05/invoice) with a line-table schema; rate-card Registry as plain seeded data (ShipBob card from debutify's Nov 2026 teardown + fulfill.com's 16-fee benchmark table + Trendtrack numbers, all dated, community-correctable); line matching = deterministic TS (fee-name normalization → card lookup → delta math; no ML); DUP detection = hash of (description, rate, qty) vs prior invoice lines; Dispute Pack = Claude letter + react-PDF + SES (user reviews and sends); Aged-Stock Radar = simple days-since-received math on seller-entered SKU aging (no WMS API in v1 — the 3PL's portal export or the invoice's inventory annex is the input); OneSignal monthly nudge ("November invoice? Forward it — the 30-day window is running"); weekly SSG Registry pages. No 3PL APIs (most don't have invoice APIs anyway), no ML training. The no-credentials constraint is the moat: the invoice email works with every 3PL by construction.

## 8. Design (ui-ux-pro-max)

**"The freight auditor's desk at month-end — one invoice, one rate card, and a clerk who reads the fine print so you don't have to."**

- **Tokens:** dock-ink `#0E131A`, panel-steel `#182028`, line `#27313D`, text `#E8EDF2`, dim `#93A1B1`, on-card green `#3FB950`, card-blue `#5CC8FF` (registry/ledger accents), aged-amber `#FFB454` (countdowns/creep), overcharge red `#E5484D` (**stamps only** — red is earned, never decorative), manila `#F4EEE2` (dispute pack + thermal receipts), paper-ink `#26221B`.
- **Type:** Fraunces (verdicts) + Inter (body) + JetBrains Mono for every rate/line-number/delta/percentage — *"a rate that isn't monospace can lie."*
- **Signature components:**
  1. **THE AUDIT DROP** — forward/upload zone; on submit the invoice "unfolds" as a line table, rows stamping in one by one (green ✅ then the reds landing with a slight rotate — the reveal is the whole product in 4 seconds).
  2. **THE LEDGER** — the signature screen: one huge monospace verdict (`OVERCHARGED $412.37`) above the stamped line table with per-category bars.
  3. **THE CARD MATCH** — side-by-side charged vs contracted with the delta row (the "VS" claim-box pattern from the house).
  4. **THE CREEP METER** — 12-month sparkline per fee category, your line in blue, Registry median as a dashed ghost line, the divergence shaded.
  5. **THE AGED-STOCK RADAR** — SKU rows with tick-bar countdowns to reprice, amber at D-14, red at D-7, each with the est. +$/mo.
  6. **THE RATE TRUTH REGISTRY** — per-3PL bar chart of a fee vs the market median with n= tags — the shareable dataset.
  7. **THE DISPUTE RECEIPT** — thermal zigzag tear: `CREDIT RECEIVED — $388.15 · 6 OF 7 LINES · 11 DAYS` + rotated **REFUNDED** stamp — the only confetti in the app.
- **Voice:** the calm freight auditor — "Line 43: fragile surcharge at $0.60 a unit. Your card says $0.45. That's $20.40. I've written the letter. You send it by the 14th." Receipts, line numbers, dates — zero blame on the seller, all of it on the invoice.
- **Every screen ends in ONE action:** Audit, Dispute, or Watch (the reprice clock).

$0–29/mo + $499+/mo B2B index | Web (Sunday mix)
