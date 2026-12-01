# RewardRunway 🛫⏳ — Your Points Have an Expiry. Your Status Has a Deadline. Here's Your Runway.

**Date:** 2026-12-01
**Source:** X/Twitter (points-Twitter discourse + TPG monthly-valuation cycle + weekly X digests) + Web validation (AwardWallet Oct 1 2026 free-tier change, Nov 2026 single-wedge entrant swarm, TPG/NerdWallet/Upgraded Points Sept–Nov 2026 valuations, Antavo 2026 expiry data, issuer 10-Ks)
**Category:** Travel rewards / deadline engine / portfolio valuation
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Spark

On **October 1, 2026**, AwardWallet — the category's defining tool, the "App Store of miles" — **removed expiry dates and expiry alerts from its free tier** (PointsPulse blog, Jul 3 2026: "AwardWallet free accounts lose expiration dates and alerts on October 1, 2026"). The feature the entire category was built around — *tell me what's about to die* — is now a paid feature of an app that, per its own App Store reviews, "crashes any time I try to view my trips" after recent UI updates, while StackEasy's Sept 11 2026 review notes "some airlines have made it harder to connect, so most people pair it with a separate card app." r/pointstravel (Dec 28 2025) states the demand verbatim: "I desperately need an app… to track my points, provide all that information I can't keep track of. But getting that app to connect to accounts is super glitchy," and the top reply: "The issue with Award Wallet is the lack of ability to track American. And unfortunately that's where most of my miles are."

Then the swarm: within six months, **five** single-wedge entrants shipped — MaxRewards (credit-card-only offer activation, $60–240/yr), Travel Freely (free; card applications, sign-up bonuses, 5/24 — *no balances*), PointsPulse (free app+web; balances + expiries), Miles Mosaic (Nov 13 2026; status planning from entered/imported data), and CardStack (Nov 6 2026; statement credits, annual fees, merchant offers). Every one of them owns **one shelf** of the problem. None of them answers the question that keeps points-Twitter up at night: **"What is everything I hold actually worth, what's about to be lost, and what do I do about it before the clock hits zero?"**

And the clock is structurally running. The data (all 2026 sources):

- **Antavo 2026 (cited by inpact.com Jul 13 2026 + multiple legal blogs):** of all points US consumers earn, **26.2% are never spent** and **11.9% expire outright** — lost consumer value of roughly **$10 billion a year**.
- **Issuer 10-Ks (Dec 31 2025, via High Earner Playbook Sept 16 2026):** unredeemed rewards liabilities of **$16.0B (Chase), $16.5B (Amex), $11.1B (Capital One)**; the four largest issuers reported **$71.7B in rewards-related costs** for fiscal 2025; ~**$47.5B in rewards earned in 2025** with 92% of US card spending on rewards cards. The industry *banks* on you not knowing what you hold.
- **TPG monthly valuations (Nov 20 2026):** Avianca Lifemiles 1.65¢/mile, Alaska Atmos 1.6¢/pt; **Sept 2026 cohort:** Bilt 2.2¢, Chase UR 2.05¢, Amex MR 2.0¢, Citi ThankYou 1.9¢, Capital One 1.85¢; **NerdWallet Nov 16 2026:** AAdvantage up to 1.9¢ from 1.7¢; **LoyaltyTip Nov 27 2026:** hotel points 0.4¢ (Hilton) to 1.6–1.8¢ (Hyatt). The value dataset is **public, monthly, and comparable** — and it lives in editorial, not in any tool.
- **The expiry asymmetry (awardtravelhub.com Sept 21 2026):** bank points never expire while the card is open, but **airline and hotel programs expire miles after 12–24 months of inactivity** — the exact class of balance most casual holders can't be bothered to check, in the programs the new entrants (MaxRewards/Travel Freely/CardStack) *don't track at all*.
- **The status asymmetry:** elite status is a *rolling deadline* (50K qualifying miles / 75 qualifying nights / $35K spend — by *when*, and what do you do if you miss it — "soft land" a downgrade or sprint for it?). The jargon ("soft landing") proves the anxiety is real and recurring; TPG and r/awardtravel run status-runway math by hand, every quarter, for everyone.

**The X-native angle:** points Twitter *is* this product's audience. TPG's monthly valuations are a recurring X trend cycle; every "I just got an email that 60,000 of my miles expire in March" thread is a recurring post format (the Drawbridge "I linked my bank to Claude" pattern, but monthly); and the Oct 1 2026 AwardWallet paywall + the five-entrant swarm means the "best AwardWallet alternative" search shelf is live right now — currently owned by *competitors' blog posts* (PointsPulse's own SEO, StackEasy, CardStack, Miles Mosaic), with no product behind the portfolio-level position.

## 2. The Three-Hit Leakage Tax

1. **THE INVENTORY TAX** — the average multi-program holder has balances across 4–12 programs (3–5 cards + 4–8 airline/hotel accounts) scattered across 6–10 apps, 2–3 email inboxes, and a spreadsheet that died in March. Nobody has ever opened 9 of the 10 apps since the statement arrived. 26.2% of all points go unspent because *nobody can see the portfolio in one place* — the $43.6B of issuer liabilities (Chase+Amex+C1 alone) is literally the unspent inventory of this tax.
2. **THE EXPIRY TAX** — airline/hotel programs expire balances on 12–24-month inactivity clocks that only the program's own app shows, in the program's own jargon ("activity" counts as a *credit*, not a redemption — one of the most commonly misread rules in all of rewards). AwardWallet's Oct 1 2026 change moved the one feature that caught these into Plus, and its airline connections are the ones breaking first (AAdvantage is the #1 unsynced program per r/pointstravel). 11.9% of points — ~$2.6B/yr of the $10B graveyard — die of this.
3. **THE STATUS TAX** — the quarter when the program's "status year" closes, holders discover they're 15% short of the tier, or holding a tier they don't want, with no plan: the soft-landing math (which nights to burn to land on the cheaper tier) and the sprint math (what 3 trips in 8 weeks are worth vs a Platinum downgrade) is done by hand, in forums, with spreadsheets — the HireGround "least-tooled, highest-stakes decision" pattern, applied to status.

The structural gap: **every entrant is a single shelf; the portfolio cockpit is unowned.** MaxRewards can't see your AAdvantage. PointsPulse sees balances but not value, status, or actions. Miles Mosaic plans status but from data you type in. CardStack handles card perks but no miles. AwardWallet *could* own all of it but just paywalled its own expiry radar and is crashing. The portfolio view — one number (what it's worth), one board (every balance with its clock), one plan (what to burn before what dies) — has no incumbent.

## 3. The Product

**RewardRunway** — the cockpit for your entire travel-rewards portfolio. No bank credentials, no issuer logins, no fragile OAuth — statement emails forward to runway@rewardrunway.app (or 8-second manual entry), and the portfolio is *yours*, local-first, synced. (The house trust posture — BillDelta/Drawbridge: the instrument is not a connection. MaxRewards' documented "cards unsync 2–4 times per month" failure mode is the competitive argument in one sentence.)

- **THE STRIP (free, the hero)** — one screen, one big number: **TOTAL PORTFOLIO VALUE** at current cents-per-point (`83,450 Citi TY + 41,000 AAdvantage + 24,500 Hyatt + 12,000 UR + 88,000 Marriott = $5,182.40`), with the signature **Runway Bar** underneath: how much of that value **expires in the next 120 days** if you do nothing (`$310.20 · 6.0% · 14,208 miles · next expiry D-87`) — the Drawbridge Exposure Score, reward-shaped. Starts uncomfortable, improves as you act.
- **THE RUNWAY BOARD (free core)** — every program as a row: balance, current ¢/pt (cited month), value, and a **runway bar** in one of two clock modes — **EXPIRY** (`12-mo inactivity clock, last activity Jul 2026, safe until D-87`) or **STATUS** (`tier closes Mar 31 · 41.2K of 75K QN · D-121`) — stamped 🟢 SAFE / 🟡 WATCH / 🔴 EXPIRING or 🔻 STATUS SHORT. Per-row delta arrows when valuations shift month-over-month ("AAdvantage +0.2¢ this month — hold, don't burn").
- **THE STATUS LADDER (Pro)** — the signature status component: vertical tier rail (Silver/Gold/Platinum/Diamond) with **YOU ARE HERE** marker, the exact tier threshold, and the **RUNWAY MATH** computed both ways — **SPRINT** (`41,283 QN short · 1 trip SFO-Denver round-trip + 1 Hyatt stay covers it · deadline Mar 31`) and **SOFT LAND** (`stop earning at 52K → land Gold, save $189 of upgrade spend vs Diamond`). The r/awardtravel spreadsheet, productized; deadline escalations D-90/D-30/D-7 (FlexClock pattern).
- **THE BURN PLAN (Pro, the differentiator)** — the action layer nobody in the swarm has: for every 🔴/🟡 balance, ranked options with the **value delta made visible** — `88,000 Marriott expiring D-114 → ① Transfer to Air France 22,000 = 2 premium cabins (3.9¢/pt, +$1,138 vs cash-out) ② Book 4-week Hyatt-tier stay (1.9¢) ③ Statement credit (1.0¢) ④ Let it die (–$1,672)` — no award-seat inventory in v1 (the infeasible part); the ranking uses the public valuation dataset + transfer-partner tables, and every plan ends with one action: **Burn, Transfer, or Hold** with a generated booking brief (routes, date windows, the exact program search terms).
- **THE BURN RECEIPT (viral artifact)** — when you execute: a thermal-paper receipt, zigzag tear edge, rotated `BURNED` stamp — `41,000 AAdvantage · SFO→NRT business · 11 days before expiry · value $779.00 @1.9¢ · beat cash-out by $195.60`. The only confetti this app fires. Annual **Runway Wrap** (Spotify-Wrapped for your portfolio: "You burned 128K points into $4,310 of travel. 2.1¢ average. 91 days saved from 4 near-expiries. Your status: Gold, soft-landed.") = the recurring X-native share cycle every January — the LoreScribe Reveal Timeline pattern, reward-shaped.
- **THE CENT-LEDGER (the moat + SEO shelf)** — the public valuation dataset, productized: seeded **day one** from TPG/NerdWallet/Upgraded Points/LoyaltyTip Sept–Nov 2026 monthly tables (public, cited to the month, n= of redemption samples where published) and compounded by user burn outcomes (`what did 20,000 Hyatt actually buy in Q3? n=412, median 2.1¢`) — weekly SSG pages ("What are Marriott points worth in December 2026?", "AAdvantage miles expiring — what to do") currently owned by editorial; every TPG monthly-valuation X cycle is a recurring, dated GTM event.
- **HOUSEHOLD COCKPIT (Pro)** — the family portfolio: spouse's Amex, your Citi, the kid's first card, the parent's AAdvantage (the "Mom's miles are dying and she has no idea" case); read-only family board, one shared radar.

**Positioning:** AwardWallet tracks your balances if you pay. MaxRewards activates your card offers. Miles Mosaic plans your status from data you type. RewardRunway is the **portfolio cockpit**: one number, one board, one plan — and it works with nothing but the statement email you already receive. The Oct 1 2026 paywall + the five single-wedge entrants + the $10B graveyard stat mean the search shelf ("awardwallet alternative", "what are X points worth", "my miles are expiring what do I do") is live and currently owned by blog posts, not products.

## 4. House Non-Overlap (checked twice)

- **CardStash** (2026-03-08) = **gift-card wallet** — *prepaid gift value* (one-time denomination, store-locked, spend-or-lose at face value). RewardRunway = **earned loyalty assets** with a *market value that moves monthly* (¢/pt), *program clocks* (inactivity expiries, status years), and *action choice* (burn/transfer/hold with value deltas). Different asset class, different math, different verbs.
- **BurnRate** (2026-02-03) = meeting-cost burn. **WaitFor** (2026-02-19) = purchase-timing. **PriceRadar** (2026-03-01) = competitor pricing. No overlap.
- **Drawbridge** (2026-11-06) = *access* audit (what can read your bank) — RewardRunway is *asset* management (what you hold and when it dies); a Drawbridge user and a RewardRunway user overlap heavily, the problems are orthogonal.
- **NetNet** (2026-11-07) = self-reported per-project P&L (business bookkeeping). RewardRunway = loyalty-asset valuation against a *public* monthly ¢/pt dataset; no bookkeeping, no bank feed.
- **BillDelta / RateCard / BillProof** = document audits of charges *against you*. RewardRunway acts on value *you hold*.
- No travel/points/rewards/loyalty idea exists anywhere in the 180+ catalog (verified by grep across README: card/gift, fare, mile, point, status, loyalty all return only the unrelated hits above).

## 5. Pricing

- **Free forever:** full Runway Board (unlimited programs, manual + statement-email ingest), portfolio valuation at public ¢/pt, Expiry Radar + alerts, monthly valuation pages. (Free-tier-as-moat: every entered balance + every burn outcome feeds the Cent-Ledger dataset.)
- **Pro $6/mo or $49/yr** — "less than one batch of dead miles": unlimited Status Ladders, full Burn Plans, transfer optimizer, Burn Receipts, Runway Wrap, Household Cockpit (4 profiles), valuation-change alerts. Priced under MaxRewards' $60/yr floor, at a third of Platinum's $240 — the switch pitch writes itself.
- **Year-2 B2B:** anonymized **expiry-intelligence** for loyalty programs and card issuers (their $10B graveyard is a *churn* problem — Antavo-style vendors sell this data; $499–1,999/mo) + loyalty-program partner tier (white-label radar for the programs themselves — the "we'd rather you not expire" alignment, priced 90% under Antavo engagements).
- **NEVER:** selling point balances or travel plans, airline affiliate bounties on bookings, or "recovery services" upsells — the independent cockpit is the brand (the BidPilot neutrality rule).

## 6. Market & Year-1

- **TAM:** 360M+ US rewards-card holders (92% of card spend is on rewards cards); ~20–30M multi-program holders with 4+ active balances — the real ICP; ~500K+ "serious" points-Twitter/r/awardtravel users as the beachhead (they are the loudest, the most X-visible, and the ones who share the Wrap).
- **Year-1 SOM:** 40K free signups (the "awardwallet alternative" shelf + r/awardtravel + points-Twitter reply-guy + valuation SEO) × 8% Pro × $49 ≈ **$157K ARR**, near-zero CAC. Recurring GTM is *structural*: TPG's monthly valuation drops (12×/yr), the annual status-year close (Q1 sprint + Q4 soft-landing waves), and the perpetual "my miles are expiring" thread format.
- **Solo MVP 4–6 weeks:** Next.js PWA + Supabase + Dexie local-first; Cent-Ledger seed = curated public tables (TPG/NerdWallet/UMP/LoyaltyTip, cited to month — plain data, no scraping moat needed); statement ingest = SES email-forward + Claude vision → normalized schema (program, balance, last activity, tier progress), manual entry always available; clock math = plain SQL (inactivity rules per program in a versioned rule table — the rules change often, the table is the dataset); OneSignal alerts; weekly SSG valuation pages; no issuer APIs, no credentials, no award-seat search in v1.

## 7. Design (ui-ux-pro-max)

"Night approach, final segment — you can see the runway, you know the distance, and the lights tell you exactly where to land." Dark flight-deck aesthetic; the runway is the metaphor for both expiry clocks and status runways.

- **Tokens:** night navy `#0B1220` (bg) · panel steel `#131C2E` · runway amber `#FFB454` (primary action + runway lights) · cleared green `#3FB950` (SAFE stamps, earned value) · expiry red `#E5484D` (stamps and D-countdowns only — red is earned) · paper cream `#F4EEE2` (receipts + Wrap card) · muted steel `#8A94A7` (secondary) · hairlines `#1F2A3E`.
- **Type:** **Fraunces** display/verdicts (the confident approach), **Inter** UI, **JetBrains Mono** for every number — "a balance that isn't monospace can lie."
- **Signature components:** (1) **THE STRIP** — huge mono portfolio value over a lit **Runway Bar** (amber segments = safe value, red hatched segment = value expiring <120d, with a small plane marker at the 120d line); (2) **THE RUNWAY BOARD** — per-program rows whose runway bars are literal perspective runways (lights recede to the horizon; the plane sits at *today*); (3) **THE STATUS LADDER** — vertical tier rail with rotated `YOU ARE HERE` stamp + SPRINT/SOFT-LAND split tabs; (4) **THE BURN RECEIPT** — thermal zigzag tear + rotated `BURNED` stamp (the only confetti this app ever fires).
- **Voice:** the first officer who's done this a hundred times — calm, numeric, zero hype: "41,000 AAdvantage, 87 days out. Business class to Tokyo buys it all. Want me to write up the plan?" Every screen ends in ONE action: **Check, Plan, or Burn.**
- **A11y:** dark theme with AA contrast on amber/green/red against navy (all pairs ≥4.5:1 for body text); runway bars carry text fallbacks (`D-87` always rendered, never bar-only); keyboard nav across the board rows; reduced-motion variant for the plane markers.

## 8. Risks

- **Valuation dataset maintenance** — mitigated: it's public and monthly; the curation is a 2-hour monthly task with sources cited; user burn outcomes compound it.
- **Incumbent response** — AwardWallet *could* unbundling… but its revenue model just proved it will paywall the radar, and the five-entrant swarm proves the space tolerates many players because the portfolio view requires doing all five shelves at once.
- **Program-rule churn** (airlines constantly change inactivity rules) — the versioned rule table is the feature, not the bug: "AAdvantage changed its inactivity rule Jul 2026 — here's your new date" is an alert format, not a liability.

## 9. Sources

- X/Twitter — points-Twitter discourse (TPG monthly-valuation X cycles; recurring "my miles are expiring" thread format); weekly X digests (bestoftwitter.substack Nov 16–22 2026; techtwitter.com wire Nov 30–Dec 1 2026) as the X research surface for this run.
- pointspulse.com — "Best AwardWallet Alternatives in 2026" (Jul 3 2026): **Oct 1 2026 free-tier loss of expiry dates/alerts**; MaxRewards unsync frequency + pricing; Travel Freely scope.
- stackeasy.ai — AwardWallet review (Sept 11 2026): "airlines have made it harder to connect"; portfolio-manager gap.
- App Store reviews (AwardWallet, 2026): trips-view crashes post-UI-update.
- r/pointstravel (Dec 28 2025): "desperately need an app… super glitchy" + "AW can't track American… that's where most of my miles are."
- inpact.com (Jul 13 2026, citing Antavo 2026) + mcdonaldesq.com (Aug 24 2026) + strausslaw.com (Oct 26 2026): **26.2% unspent, 11.9% expired, ~$10B/yr** lost consumer value.
- highearnerplaybook.com (Sept 16 2026): issuer 10-K unredeemed liabilities (Chase $16.0B / Amex $16.5B / C1 $11.1B), $71.7B FY2025 rewards costs, $47.5B earned 2025, 92% of spend on rewards cards.
- thepointsguy.com monthly valuations (Nov 20 2026) + NerdWallet (Nov 16 2026) + awardtravelhub.com (Sept 21 + 25 2026) + loyaltytip.com (Nov 27 2026) + upgradedpoints.com (Nov 24 2026): the public ¢/pt dataset; 12–24-month inactivity expiries; bank-points-never-expire asymmetry.
- milesmosaic.com (Nov 13 2026) + cardstack.money (Nov 6 2026) + joinkudos.com + nextcard.com (May 14 2026): the five-entrant single-wedge map.
- dontpayfull.com (Apr 15 2026) + review42.com (Nov 9 2026): loyalty-market sizing ($15.19B 2025 → $17.38B 2026 global loyalty management).
