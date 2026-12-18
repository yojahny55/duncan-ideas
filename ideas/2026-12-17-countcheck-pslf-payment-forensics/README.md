# CountCheck 🧾 — PSLF Payment-Count Forensics

**Your PSLF count is wrong. Prove it.** The forensic audit + contest kit for the 2.6M borrowers chasing 120 qualifying payments through a servicer stack that keeps losing months.

![Status](https://img.shields.io/badge/status-idea-blue)
![Date](https://img.shields.io/badge/date-2026--12--17-gray)

## The Spark (Web, THIS WEEK)

The Department of Education released **corrected PSLF and TEPSLF payment counters on Dec 14, 2026** — and published instructions for borrowers to **challenge the adjustments** (ed.gov press release Dec 15; The College Investor Dec 16, College Aid Services Dec 14). This is the third count-chaos event of 2026 alone:

- **Aug 28, 2026** — StudentAid.gov ran a banner admitting PSLF payment counts are **incorrect for borrowers** (The College Investor); weeks earlier ED told IDR applicants to **reapply** after monthly payments were calculated wrong.
- **Sep 21, 2026** — counts **dropped** as ED corrected IDR-adjustment errors; July/August payments missing from counts "for a large number of borrowers" (The College Investor).
- **Sep 22, 2026** — the federal Student Loan Ombudspersons wrote Secretary McMahon: "**Serious errors continue to plague IDR and PSLF progress tracking**" (protectborrowers.org letter) — incl. MOHELA refusing to prorate and overbilling.
- r/PSLF: "I've been waiting since June 2026 for an accurate payment count. I should have reached 120 in August." Borrowers have resorted to scraping the **undocumented NSLS API endpoint** (`studentaid.gov/app/api/nslds/payment-counter/summary`) to see their real count (Oct 22, 2026 thread).
- **1.4M PSLF forms closed as incomplete**; 1.3M borrowers forgiven $97.2B through end of 2025 (The College Investor Dec 5, 2026).

## The Pain

- The official counter **is the thing under dispute** — no product lets you audit it against your own records. Servicers (MOHELA/Aidvantage/Nelnet) mark their own homework; the ombudspersons confirm the homework is wrong.
- Error patterns are known and recurring: missing SAVE/administrative-forbearance months, miscounted IDR months, delinquency misclassification, gaps at servicer transfers, TEPSLF edge cases.
- The fix (reconsideration request) requires **month-by-month evidence + CFR citations** — most parents/nurses/teachers file an emotional one-paragraph complaint and get denied.
- Help exists only as: $4 Etsy spreadsheets, free blogs (PSLF Helper, finwiserai's "count dropped" guides), or consultants charging $1,000–$3,000+. Refinancing "advisors" have a structural conflict — refinancing **kills PSLF eligibility**.

## The Product

1. **Free Count Audit (wedge)** — upload servicer statements / StudentAid.gov screenshots / NSLDS export → Claude Vision rebuilds a qualifying-payment ledger from scratch (plan type, forbearance rules per 34 CFR 685.211, delinquency, transfers) → **Discrepancy Report**: month-by-month diff vs the official counter, each disputed month carrying its citation.
2. **THE 120 WALL** — 120 cells: filled green (verified), hatched red (disputed), hollow (missing), faint (future). The whole fight in one glance; shareable receipt ("117/120 · 4 months recovered · ~$3,840/mo payment eliminated").
3. **Contest Drafter + Escalation Ladder** — reconsideration request citing exact months + regs → FSA Help Request → Ombudsperson complaint → evidence-pack PDF. One rung at a time, with crowd win-rates per rung.
4. **Count Watch** — snapshot diffing of the official counter: "Dec 14: your count went 96 → 93. Here's what changed. Here's the challenge letter." (Retention engine — ED touches counters quarterly.)
5. **Deadline Engine** — annual ECF recertification, IDR recertification (tax-data match), 120-countdown, buyback windows.
6. **The Error Index (crowd moat)** — discrepancy patterns + reconsideration outcomes by servicer × error type × evidence attached. Unbootstrapable without users (PityTrack/Upheld odds-table pattern).

## Positioning

StudentAid.gov/MOHELA can't audit themselves. Consultants sell hours. Blogs rank for the intent with zero product (BillCreep pattern). Refinance companies profit when you leave PSLF. CountCheck is the independent forensic accountant on the borrower side of the table — zero credentials, document-based, anti-conflict by design (never refinance affiliates, ever).

Catalog non-overlap checked twice: NOT PayTrail (freelancer invoices), NOT FlexClock (FSA spend-down), NOT BillDelta (utility fee creep), NOT GapExit (car negative equity), NOT Upheld (consumer-complaint escalation — sibling DNA, different object), NOT FormWatch (tax forms owed TO you).

## Pricing

- **Free forever** — audit (1 loan group), top-3 discrepancy patterns, count snapshots, public Error Index.
- **Case Pass $39 ONE-TIME** — full discrepancy report + recon letter + evidence pack + ombudsman draft + unlimited re-audits (episodic crisis pricing; the case is worth $75K+ average forgiveness).
- **Watch $6/mo or $44/yr** — count-drop alerts, deadline engine, plan optimizer, multi-servicer.
- **Year-2 B2B** — hospital systems / universities / unions: PSLF retention programs, $1–3/employee/mo (nurses quit over PSLF confusion; ECF support at scale).
- **NEVER** refinancing affiliate money or servicer ad spend — the clean-auditor brand is the asset.

## TAM & SOM

- 2,583,200 borrowers qualify for PSLF on employment (Student Loan Planner, Feb 2026); 43M federal borrowers / $1.7T as the back funnel.
- Avg relief ~$75K/borrower (Brookings, Mar 2026: 1.2M borrowers, $90.6B).
- Year-1 SOM: 40K free audits → 6% Case Passes ≈ $94K + 3K Watch ≈ $130K + B2B pilots ≈ $200K+ ARR near-zero CAC.
- Recurring GTM by construction: every ED counter correction (3 in 2026 alone) is a news cycle; "my PSLF count dropped" is a weekly r/PSLF post format; Jan = recertification season.

## Risks

- ED could finally stabilize the counters (mitigation: deadline engine + IDR plan optimizer retain value post-crisis).
- Document-upload friction for non-technical borrowers (mitigation: screenshot-first ingest, guided capture).
- Not legal advice — position as forensic bookkeeping + drafted correspondence, reviewed by user before sending.

## Validation (first test)

Post the free-audit concept into r/PSLF with a sample Discrepancy Report; measure audit requests vs Case Pass waitlist. SEO test: publish one Error Index page ("MOHELA missing payments 2026: the 4 error patterns") and watch impressions.

## Prototype

`prototype/index.html` — interactive demo: run the audit, see the 120 Wall, the Discrepancy Report, the escalation ladder, and the drafted reconsideration letter.
