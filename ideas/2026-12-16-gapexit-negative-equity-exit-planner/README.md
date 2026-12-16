# GapExit 🚗 — The Upside-Down Car Loan Exit Planner

> "You owe $28,500. CarMax offers $25,000. The payment is $871/mo. Every option feels like a trap — GapExit does the math on ALL of them and shows the exit."

**One-liner:** A decision planner for drivers underwater on their car loan: enter your payoff, rate, and real offers, and it compares every exit path (keep, gap-cash, private sale, refi, roll-over trade) by total cost, monthly cash freed, and a step-by-step checklist for the winner.

**Source:** Reddit (r/personalfinance, Dec 2026 — 2 threads, 213 comments, 329 upvotes, via PainPoint Daily) · **Status:** prototyped · **Pricing:** free comparison + $19 full exit plan + refi affiliate

---

## The Spark (Reddit, THIS WEEK)

December is the annual "help, I'm underwater" season, and this week's r/personalfinance threads (Dec 3, 2026 — 2 threads, 213 comments, 329 upvotes) laid out the trap in one user's numbers:

- A driver owes **$28,500** on a Lexus; **CarMax offers $25,000**; payment is **$871/mo**. The $3,500 gap sits between "keep paying for 4 more years at 9.9%" and "roll the gap into a new loan and be underwater for 6."
- High-rate 2021-2022 loans (6-9% when 1.9% was the norm) are coming due for refi decisions at exactly the wrong time — values have softens on used ICE cars while EVs dumped value.
- Dealers structurally hide the math: the trade-in conversation is about **monthly payment**, not total cost. "What payment do you want to hit?" is how negative equity gets rolled into loan #3.
- Reddit's standard advice is a fistfight: "just keep it, never finance again" vs "refi and breathe" vs "sell privately, eat the gap" — with nobody ever lining up the totals.

The aggregate: **~29% of US auto loans are underwater** (coincide with ~$360B negative equity outstanding — Cox Automotive/Atlanta Fed trend), and the average negative-equity owner has **no tool** that answers "which way out is actually cheapest?"

## The Pain

1. **The options are invisible.** Keep / pay-the-gap-cash / sell-private / refi / roll-over trade. Each has a different total cost and a different cash-flow story, but the numbers live in 5 different calculators (or in nobody's spreadsheet). People default to whatever the dealer suggests because it's the only math in the room.
2. **Payment-focused framing is the trap itself.** Every actor in the transaction (dealer, some lenders, even friends) steers to "what monthly payment works?" Rolling a $3.5K gap into a new $30K loan "feels" like a $400/mo solution and is actually a $35K debt on a $22K car. The victimless-looking move is the most expensive one.
3. **Refi eligibility is a black box.** Credit union refi rates beat the current lender for most people, but underwater status makes many lenders say no or demand the gap in cash. People don't know the question to ask ("will you finance payoff minus $X?") until it's too late.
4. **Private sale is scary without a checklist.** The gap-to-CarMax number is often 10-20% better than private sale… until you realize private sale beats even that. People stall out on "how do I even do this safely" (title transfer, bill of sale, escrow via bank) and keep paying $871/mo.
5. **Emotional lock-in.** "I've put $12K into it already" — sunk cost drives people to keep an underwater loan for years past the rational exit. Nobody shows you the sunk-cost-blind comparison until you type the numbers in.

## The Product

GapExit = a decision planner built on one inversion: **don't ask "what payment can I afford?" — ask "which exit is cheapest in total?"**

1. **Loan Snapshot** (the wedge, 2 minutes) — payoff amount, rate, months left, current payment, current value (KBB/CarMax/Edmunds offer — paste or enter). GapExit computes the equity position and shows the "you are here" number in one sentence: *"You owe $28,500 on a car worth $25,000. Negative equity: $3,500."*
2. **The Five Paths** (THE product) — side-by-side cards, each with **total cost over the next 24-48 months** and **monthly cash flow**:
   - **Keep & pay off** — the baseline: interest paid, months to zero.
   - **Pay the gap in cash, buy cheaper** — gap cash + cheaper car payment, total vs baseline.
   - **Sell privately, eat the gap** — proceeds minus gap from savings, best total-cost outcome for most.
   - **Refi (if a lender says yes)** — new rate/payment, months to zero; flags the "will you finance payoff−$X?" question to ask credit unions.
   - **Trade & roll over** — the dealer's favorite: shown LAST, with the red flag math — "this 'solution' costs you $4,900 more than selling privately."
3. **The Winner Card** — ranked by total cost with a plain-English verdict: *"Sell private + eat the $3.5K gap is your cheapest exit: saves $4,900 over 3 years vs rolling over, and frees $312/mo."* Sunk-cost callout where relevant.
4. **Exit Checklist** — per-path, step-by-step: payoff letter request (with the 10-day rule), title/lienholder release, bill-of-sale template, where to park the gap cash, refi shopping script for credit unions, dealer negotiation script that leads with payoff-not-payment.
5. **Payment Trap Calculator** (the shareable artifact) — paste any dealer offer ("$32K for your trade + $0 down + $540/mo for 72") and see the TRUE total vs the loan you have. The viral reply-guy tool for every r/personalfinance "is this deal good?" thread.

## Positioning

Dealer F&I offices and bank loyalty sell MONTHLY PAYMENT; Reddit sells MORALIZING ("never finance again"); GapExit sells the **total-cost comparison across all five exits in one screen**. Incumbents structurally can't follow: dealer sites optimize for deal closure (showing "rolling your negative equity is bad" kills their funnel), banks optimize for keeping the loan (refi is their churn), and generic auto-loan calculators do ONE path, never compare.

House pattern: free-comparison-as-moat (the aggregate "which exit wins, by gap size / rate / term" data is the dataset), shareable receipt (Payment Trap Calculator = the "is this deal good?" reply-guy artifact), episodic pricing for an episodic event (you're underwater once or twice in a life — $19 one-time plan, not a subscription), SEO magnets owned by nobody ("upside down on car loan what do I do", "roll negative equity into new loan", "owe more than car worth options" — answered today by listicle content mills and forum threads with zero product behind them).

NOT TruePrice (purchase-side tariff/price scanner — you're BUYING; GapExit is you're STUCK), NOT MoveMate (moving-cost calculator — relocation, not vehicle equity), NOT ChargeFuel (EV cost tracker — running costs, not exit math), NOT BillDelta (fee-creep auditing on utility bills — recurring bills, not one-time debt decision).

## Pricing

- **Free forever:** full five-path comparison, winner card, Payment Trap Calculator. The comparison IS the funnel.
- **Full Exit Plan $19 one-time:** step-by-step checklist pack per path (payoff letter template, lien release tracker, private-sale escrow walkthrough, credit-university refi script, dealer negotiation script), 12-month payoff simulation, "what to do if the private sale falls through" fallback plan.
- **Affiliate:** referral fees per funded refi where state-allowed (lender marketplaces), CarMax/Carvana/Edmunds quote links, private-sale escrow partners. Never lead-gen the user TO the dealer — the dealer is the antagonist in the product's story; that's the brand.
- **Year-2:** credit-union white-label ("member exit advisor" — CUs want underwater members to refi elsewhere before they roll to a competitor), insurance-offer placement at the moment someone buys a cheaper car.

## TAM & SOM

~16M US vehicle sales/yr (Oct 2026 SAAR, BEA via FRED); ~29% of ~$1.5T outstanding auto-loan value is underwater at any time (~$360B negative equity, Cox/Atlanta Fed); roughly 14-16M US drivers are underwater in a given year. PainPoint Daily models ~1.6M reachable buyers/yr (10% of sales who actively want out) × $19 × 2% paid ≈ **$600K-930K ARR** potential at low build cost. Year-1 SOM: 150K free comparisons (r/personalfinance + r/askcarsales + SEO) → 8K paid plans ≈ **$150-250K** + affiliate on funded refis. Recurring GTM events: December = new-car-deal season + "fix this before 2027" resolution energy; every rate-hike cycle re-floods "should I refi" threads; EV value-collapse threads are a fresh underwater cohort every quarter.

## Risks

- Refi affiliate is regulated in some states (must disclose, some states restrict lead fees) — keep it as clearly-labeled disclosure, never embedded.
- KBB/CarMax values drift; wrong equity math kills trust — show the offer SOURCES (CarMax quote vs KBB vs private-sale comps) and let the user pick, rather than one magic number.
- "Just keep the car" is genuinely right for some (paid-off-soon, low rate, no savings for the gap) — the product must be honest when the baseline wins or it becomes just another anti-dealing sermon.

## Validation (first test)

Publish one SEO page — "Owe more on your car than it's worth? Compare your 5 exits free" — with the embedded comparison, drop it (as helpful math, not a pitch) into the 3-4 weekly "underwater car loan" threads on r/personalfinance, and track: comparison completions, checklist-page hits, Payment Trap Calculator shares. Signal to watch: comments asking "can this handle my actual numbers?" = checklist pricing works.

---

*Prototype: `prototype.html` — five-path comparison with live math. No backend, no data collection.*
