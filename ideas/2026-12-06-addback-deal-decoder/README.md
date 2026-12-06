# Addback — The deal decoder for buying a small business

**Date:** 2026-12-06
**Source:** r/smallbusiness — TWO top threads this week, both about BUYING businesses
**Status:** Idea
**One-liner:** "The listing says $250k profit. The owner takes home $80k. Addback audits the gap before you sign." — Quality-of-earnings analysis for the rest of us.

---

## Problem Statement

This week's r/smallbusiness front page was TWO business-acquisition threads:

1. **"Business for sale says the profits are 250k but the owner makes 80k. Why can't the owner keep making it?"** (Dec 5, 2026, id 1ydqeib, 22 pts / 34 comments) — the OP is staring at a listing whose claimed profit doesn't survive contact with the seller's actual bank deposits. The top comment nails the diagnosis: at that price and size you're buying *"businesses that are held together by scotch tape, the founder's personal charisma & relationships, and perhaps a bit of light accounting fraud."*

2. **"49 and ready to leave the corporate path. How do I find and buy a well-run business from a retiring owner?"** (Dec 6, 2026, id 1yeb1tk, 30 pts / 58 comments) — the corporate-exit buyer. The 66-point top answer: *"I think you're looking for a unicorn"* — healthy absentee-owner businesses trade at 5-6x SDE, NOT the 2.5-3x the OP assumed. Other commenters: one lost a deal where the broker estimated SDE at $375k and the buyer's own estimate was $325k on a $1.4M asking price; *"the retiring owner is the only reason half the customers stay"*; the winning tactic was skipping brokers entirely and writing direct letters to local B2B owners.

The structural problem in BOTH threads: **the seller's numbers are the only numbers, and nobody checks them.** The gap between claimed profit and real, transferable owner earnings is bridged by "add-backs" — personal expenses run through the business, one-time costs, below-market owner salary replacements, "management fees" to the seller's other LLC. Some add-backs are legitimate; some are how a $80k business gets listed as a $250k business. The professional term is **quality of earnings (QofE)** — and for a $500k-$3M main-street deal, QofE reports cost $5,000-$15,000 from accounting firms, are usually commissioned by the LENDER or broker (not the buyer), take 3-6 weeks, and cover maybe 1% of transactions. The individual buyer's toolkit is: a broker with a fiduciary duty to the SELLER, a ChatGPT tab, and hope.

The scale of what's coming: **McKinsey Institute for Economic Mobility (Feb 26, 2026): ~6 million US small and midsize businesses will face ownership transitions through 2035 — up to $5 TRILLION in enterprise value** (Forbes/Fortune coverage the same week; Guidant: baby boomers are ~32% of small business owners). SBA 7(a) change-of-ownership lending alone: 78,078 loans / $37.3B in FY2025, with average loan size climbing from $1.17M to $1.24M and 41% of deals now exceeding $1M (Coleman Report, Dec 6 2026). Every one of those buyers signs a personal guarantee, puts down 10-20%, and is betting their next decade on numbers a broker summarized in a PDF.

## Target Users

- **Primary: the corporate-exit buyer** — 40-60 year-old professional with $100k-$500k savings + SBA eligibility, buying their first (often only) business. Zero M&A training. This is the loudest, most motivated, most underserved segment (thread #2's OP is the persona verbatim).
- **Secondary: the search-fund-adjacent buyer / small PE** — running 3-10 deals at a time, needs fast triage before paying for a real QofE.
- **Tertiary: business brokers** (counter-intuitive but real) — an honest "here's what your listing looks like to a skeptical buyer" pre-listing audit is a selling point; and SBA lenders need first-pass deal screening.

## Proposed Solution

**Addback** — paste the listing (or forward the broker's PDF), get a forensic read on the money in 10 minutes.

1. **Deal Decode (free wedge)** — paste the listing text / CIM excerpt / broker email → Claude extracts asking price, claimed SDE/EBITDA, industry, age, owner role, real-estate inclusion → normalized Deal Card with the ONE number that matters: **claimed multiple vs. what the numbers actually support**.
2. **The Addback Audit (the product)** — every add-back in the seller's numbers gets classified: 🟢 LEGIT (documented one-time cost, verifiable), 🟡 GRAY (plausible but needs proof — "ask for the 1099"), 🔴 SUSPECT (owner's personal truck lease to their own LLC, "management fee" with no service, add-back that IS the business — the owner's $180k salary "added back" when a replacement GM costs $90k — fine as an add-back ONLY if the business runs without them, which the dependency score then tests). Output: **Normalized SDE** — the earnings a stranger could actually bank on day one — rendered as a waterfall from claimed → normalized. *"Listing says $400k. A stranger can bank $249k. Here's every dollar of the $151k gap."*
3. **Owner-Dependency Score** — the "scotch tape & charisma" risk, quantified: customer concentration, owner's sales role, transferable systems vs. personal relationships, staff tenure, whether the business survives the owner's exit. The 17-point comment ("the retiring owner is the only reason half the customers stay") IS the feature spec.
4. **Multiple Sanity Check** — asking multiple vs. the realistic band for that industry/size/absentee-level, seeded from the crowd corpus + public deal data. *"You're looking for a unicorn at 2.5x. Healthy absentee-owner deals close at 5-6x. Either the numbers are wrong or the price is a trap."*
5. **Red-Flag Radar** — the recurring patterns, crowd-tallied: add-back inflation, customer concentration >20%, declining 3-year revenue dressed as "transition year," inventory that doesn't match the P&L, seller financing refusal (why won't they carry paper?), key-person risk, "training period" length as the real dependency signal.
6. **Due-Diligence Question Pack** — the questions THIS deal needs answered, drafted from the actual red flags: "Provide 3 years of business tax returns (not summaries).", "Who is the #1 customer and what % of revenue?", "What does the owner do daily that no one else does?" — the things brokers hope buyers don't ask.
7. **Offer Memo** — shareable, stamped artifact: Deal Card + Normalized SDE + Dependency Score + question pack as a PDF. What you send your CPA/lender, and what you show yourself when the emotion of "finally my business" kicks in.

**What Addback is NOT:** a listing marketplace (BizBuySell is the shelf, not the truth), a broker (fiduciary conflict by structure), a full QofE (it's the 90% pre-check that tells you whether the $8k report is worth it), or legal/financial advice.

## Incumbents & Why They Lose

- **BizBuySell / DealGuide / Crezi** — LISTINGS. Their revenue is sellers listing more; a "your numbers look inflated" audit is antithetical to the business model. Structurally can't be the auditor.
- **Business brokers** — fiduciary to the seller, paid on close. The comment section literally advises buyers to skip them.
- **QofE accounting firms** — $5-15k, 3-6 weeks, lender/broker-commissioned, and priced for $5M+ deals. The $400k-SDE main-street buyer is below their floor.
- **SBA lenders** — they check COLLATERAL and repayment capacity, not whether the earnings are real for the buyer.
- **ChatGPT/Claude raw** — no add-back taxonomy, no deal corpus, no crowd multiples, no artifacts. The threads show people ALREADY improvising this analysis in comment sections — that's the demand proof.
- **Acquiring Minds podcast / Will Smith's course / M&A Twitter** — education, not tooling; generic, not deal-specific.

## House Pattern Fit

- **Free-tier-as-moat:** the Deal Decode IS the lead magnet AND the corpus builder — every audited deal improves the multiple bands and red-flag tallies (PityTrack/InReview odds-table pattern).
- **Crowd corpus = unbootstrapable dataset:** normalized-SDE ratios (claimed vs. real) by industry, multiple bands by absentee level, red-flag frequency — nobody has this; brokers won't publish it; SBA loan FOIA data has loan amounts but not earnings quality.
- **Episodic pricing for an episodic event** (NameSync/Reinstated model): you buy ONE business in your life. One-time Deal Pass, not a subscription.
- **Receipt artifact:** the Offer Memo is the shareable/spouse-proof output (Lattice's Spouse-Proof pattern — "show the skeptical partner the numbers you actually verified").
- **SEO magnets owned by forums:** "is the profit on this business for sale real", "how to verify SDE business acquisition", "SBA 7(a) quality of earnings cost", "business broker add-backs" — currently answered by weak blogs and Reddit threads.
- **Anti-conflict pledge as brand:** Addback is never paid by sellers, brokers, or lenders to soften a verdict. The whole product is "we tell you the numbers are wrong" — that's only credible if it's the only revenue model.

## Pricing

- **Free forever:** Deal Decode (3 deals), public multiple bands, red-flag encyclopedia, 1 question pack. Decode density IS the dataset.
- **Deal Pass $79 ONE-TIME per deal:** full Addback Audit (unlimited add-back classification), Normalized SDE waterfall, Owner-Dependency Score, Multiple Sanity, full question pack, Offer Memo PDF. Priced against the $5-15k QofE it pre-screens for, and against the $200k down payment + personal guarantee it protects.
- **Searcher Pro $39/mo:** active deal pipelines (10 deals), saved comparisons, lender-ready memo templates, alert on new listings matching criteria. For the 3-10-deals crowd.
- **Year-2 B2B:** anonymized deal-quality intel for SBA lenders/community banks ($99-499/mo screening tier); pre-listing "buyer-eye audit" sold TO sellers who want a clean file (the honest-broker wedge).
- **NEVER:** listing commissions, seller-side payments, referral fees from lenders who then approve bad deals, or sold buyer data.

## Market

- ~6M US SMB ownership transitions through 2035, up to $5T enterprise value (McKinsey, Feb 2026).
- ~78k SBA 7(a) loans/yr ($37.3B FY2025), ~7.2k change-of-ownership loans FY2026 alone; avg deal size RISING ($1.17M → $1.24M, 41% > $1M).
- BizBuySell-class marketplaces list tens of thousands of businesses at any time; every listing is a potential Decode.
- Year-1 SOM: 30k free decodes → 4k Deal Passes ($316k) + 400 Searcher Pro ($187k) ≈ **$500k ARR** near-zero CAC — the two threads this week are the recurring post format (r/smallbusiness, r/sweatystartup, r/Entrepreneur acquisition threads, search-fund Twitter).

## Solo MVP (4-6 weeks)

- Next.js PWA + Supabase; Claude extraction (listing PDF/text → normalized deal schema) + add-back classification against a curated taxonomy; plain-SQL corpus queries for bands/tallies; SES inbound (forward the broker email to decode@addback.app — BillDelta ingest pattern); OneSignal for Searcher alerts; weekly SSG pages ("average claimed-vs-normalized SDE gap for [industry] businesses for sale" — the SEO magnet that builds itself from the corpus).
- No QofE-grade accounting claims — the product honestly frames itself as a pre-screen with document requests, not an audit opinion. Compliance posture: "not accounting, legal, or investment advice" on every artifact.

## Design (ui-ux-pro-max)

**"The forensic ledger meets the term sheet."** The vibe: a calm investigator laying verified numbers on a desk across from a broker's glossy PDF.
- Palette: ink navy `#0C1220` (page), ledger panel `#131B2C`, deal cream `#F2ECDD` (memos/receipts — paper where it matters), verdict green `#3FB950` (legit add-backs, ONLY when earned), addback amber `#FFB454` (gray zone + the waterfall gap), flag red `#E5484D` (suspect stamps), data cyan `#58A6FF` (interactive accents).
- Type: Fraunces (verdicts, hero — the gravitas of a term sheet), Inter (body), JetBrains Mono for EVERY number — "earnings are monospace or they lie" (NetNet house rule).
- Signature components:
  - **The Waterfall** — claimed SDE → each add-back as a labeled amber/red step → Normalized SDE; the gap bar is the hero visual, animated on decode.
  - **Verdict stamps** — rotate-in 🟢/🟡/🔴 on every add-back row, SUSPECT stamps thunk like Lattice's.
  - **The Dependency Meter** — horizontal gauge from "turnkey" to "you ARE the business," with the comment-section language as microcopy.
  - **Multiple Bands chart** — where this deal's asking multiple sits vs. the crowd band (unicorn warning when it's below the floor for the claimed absentee level).
  - **The Offer Memo** — cream paper, zigzag tear edge, stamped VERDICT, question pack as numbered exhibits; the spouse-proof artifact.
- Voice: the calm forensic accountant who has seen this movie — *"The listing says $400k. Here's every dollar between that and what a stranger can bank."* No fear-mongering, no deal-sprinting. Every screen ends in ONE action: **Decode, Audit, or Ask.**

## Prototype

`prototype/index.html` — static demo with a seeded example deal (HVAC company, $1.2M ask, $400k claimed SDE) showing the full flow: decode → addback audit → waterfall → dependency meter → multiple bands → question pack → memo.

## Sources

- Reddit r/smallbusiness (via Arctic Shift API, Dec 6 2026): thread 1ydqeib "Business for sale says the profits are 250k but the owner makes 80k..." (Dec 5, 22pts/34c, incl. "scotch tape... light accounting fraud" top comment); thread 1yeb1tk "49 and ready to leave the corporate path..." (Dec 6, 30pts/58c, incl. 66-pt "unicorn" comment, 5-6x SDE reality checks, broker-vs-buyer SDE estimates $375k/$325k, direct-letter tactic, "retiring owner is the only reason half the customers stay")
- McKinsey Institute for Economic Mobility, "The great ownership transfer" (Feb 26, 2026) — ~6M SMB transitions by 2035, up to $5T; Forbes + Fortune same-week coverage (~1M businesses, $5T cumulative)
- Guidant Financial — baby boomers = ~32% of small business owners (via ctacquisitions.com succession statistics, Oct 2026)
- SBA 7(a) FY2025: 78,078 loans / $37.3B (ctacquisitions.com SBA financing statistics, Aug 2026; Acquisition Ace State of SMB Acquisition Report 2026); FY2026 change-of-ownership: 7,184 loans / $8.89B (startbusinessbystate.com, Nov 24 2026)
- Coleman Report, SBA Loan Broker Weekly (Dec 6, 2026) — avg loan $1.17M → $1.24M, 41% > $1M, 197 loans at $5M max
