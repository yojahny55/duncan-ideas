# TrueTotal 🧾 — The Total-Price Decoder

> **"The price you saw was $189. The price you pay is $247. TrueTotal decodes every mandatory fee BEFORE you hit confirm — and stamps the ones the law already banned."**

**Date:** 2026-12-31
**Source:** Web (Guardian pricing-tactics investigation Dec 29 2026; FTC Junk Fees Rule enforcement 2025–26; state all-in pricing laws)
**Category:** Consumer Finance / Travel & Ticketing / Price Transparency
**Status:** Idea Draft + Prototype

---

## The Spark — The Week the Price Wars Went National

On **December 29, 2026**, The Guardian published a year-long investigation — *"Attacked from all sides: inside the pricing tactics that betray American consumers"* — documenting how US consumers are "regularly buffeted by tricks, traps and overcharges": junk fees, fake discounts, surveillance pricing, and checkout designs that steer people into add-ons (syndicated same week via Matrix News, News Minimalist, finwire, tldrdailynews). It landed on the last business day of the year, the exact moment millions open booking tabs for New Year's and spring-break travel.

The enforcement record behind the story is now concrete:

- **FTC Junk Fees Rule (Unfair or Deceptive Fees Rule)** — in force since May 12, 2025 for live events and live performances; **hotels, motels, and short-term rentals covered too**. It requires the advertised price to BE the total price — all mandatory fees included, front and center (ftc.gov FAQ, May 2025).
- **Hopper — $35M FTC settlement (July 2, 2026):** "Hopper deceived consumers by showing them a total price that did not include hidden, pre-selected fees" (FTC press release; ppc.land; dglaw.com). The FTC's own holiday-travel alert (Nov 12, 2026) again named pre-selected "Tip" and "VIP Support" add-ons at checkout.
- **StubHub — $10M restitution (April 9, 2026):** settled allegations it violated the FTC Act AND the Fees Rule with deceptively-priced tickets (FTC; Regulatory Oversight; Lexology).
- **State all-in pricing laws stacking up:** Virginia (Jul 1, 2025), Oregon + Colorado (Jan 1, 2026), Connecticut (Jul 1, 2026) — hotels and ticket resellers must show the all-in total (travelconnectsagency.com Dec 2026 law-firm review).
- **The consumer data:** Fullstory (Jun 2026): **61% of travelers cite hidden/unexpected fees as their #1 booking frustration** — above price itself. Average nightly resort fee now **~$42, up 6% YoY** (deeparrival.com Mar 2026); resort/amenity-style fees now touch **~35% of US hotels** (best.so Apr 2026); OTA fee impact runs **~12% of the booked amount** (futurestays.ai Sep 2026). And per best.so's one-year-later review: the rule made *disclosure* better — "the fees themselves haven't changed much."

**The structural gap:** the law now says the advertised price must be the real price — but nobody gives the consumer the *instrument* to check. OTAs won't audit themselves; the FTC can't watch 100M checkouts; state AGs settle with $10–35M checks and move on. The consumer's only tool is squinting at fine print at the final confirmation screen — after the decision is made. Truth-in-pricing enforcement created a compliance surface with **zero consumer-side verification layer**.

---

## The Problem

Drip pricing works because the truth arrives late and scattered:

1. **The advertised price is a partial price.** $189/night becomes $247 after a $28 "destination fee," $18/night "facility fee," parking, and a 12.9% "tax recovery" — each legal-sounding, each disclosed (if at all) three screens later.
2. **Pre-selected add-ons exploit the confirm button.** Hopper's $35M settlement was literally about this: totals that didn't include hidden pre-selected fees, next to a big "Swipe to Book."
3. **Mandatory ≠ optional is the whole game.** A $12 "convenience fee" you can't remove is a price; a $12 insurance package you can is a choice. Consumers can't tell them apart at speed — and platforms design the UI so they can't.
4. **The law is on your side but you can't cite it.** "That resort fee must be in the advertised total under the FTC Fees Rule and Virginia's all-in pricing law" is a winning complaint — no average traveler knows that sentence exists, let alone where to send it.
5. **Receipts exist, verdicts don't.** People screenshot checkout pages and vent on Reddit. Nothing turns the screenshot into a stamped, citable, sendable artifact.

## The Solution

**TrueTotal** — paste a booking URL (or drop a checkout screenshot) → every mandatory fee gets decoded, classified, and stamped against the law that governs it → you see THE TOTAL before you pay, and you get the claim pack if you already paid.

### Core Features

1. **THE DECODE** (free 60-second wedge) — paste a hotel/flight/ticket/rental-car URL or drop a checkout screenshot → Claude Vision + rule engine extracts every line → each fee gets a stamp:
   - 🟢 **IN-TOTAL** — included in the advertised price (the rare good case)
   - 🔴 **MANDATORY-SHADOW** — required to pay, absent from the advertised total → **FTC Fees Rule / state all-in law violation candidate**
   - 🟠 **PRE-SELECTED** — add-on checked by default (the Hopper pattern) → one-tap uncheck instruction
   - ⚪ **OPTIONAL** — genuinely removable → gray, never accusatory (no-blame UI)
   - One big number underneath: **ADVERTISED $189 → TRUE TOTAL $247 · DRIP +30.7% · 4 SHADOW FEES**

2. **THE LAW CHECK** — every 🔴 stamp cites its authority: the FTC Junk Fees Rule (which vertical, which date), plus the traveler's state law (VA/OR/CO/CT/CA all-in pricing) — and a **one-page claim letter** (hotel GM / OTA support / state AG complaint / small-claims template) that cites the exact fees, the exact rule, and the receipt. User reviews and sends from their own mailbox — house trust posture (Drawbridge/BillDelta pattern).

3. **THE FEE ATLAS** (moat + SEO shelf) — per-property and per-platform mandatory-fee registry, crowd-corrected with n-counts: "Hotel X, Las Vegas: $42/night destination fee, n=312 reports, 87% confirmed in last 90 days" + per-platform drip scores ("Platform Y: median +23% advertised→total on hotel bookings, n=4,102"). Weekly SSG pages own "does [hotel] charge a resort fee," "[platform] hidden fees," "is [property] fee legitimate" — queries currently answered only by editorial blogs and Reddit threads.

4. **THE PROMO CLIFF WATCH** (retention engine) — watch a listing; get pushed when the advertised rate jumps, a fee appears, or a promo expires ("the $189 rate you saved ended — the total is now $231"). Fee changes are the silent price hike; the watch makes them loud.

5. **THE RECEIPT** — thermal zigzag-tear artifact: "TRUE TOTAL DECODED · ADVERTISED $189 · PAID $247 · DRIP +$58 · 3 RULE VIOLATIONS CITED · CLAIM SENT" — the shareable PityTrack/Upheld-style artifact that turns a checkout screenshot into evidence.

### Positioning

- **NOT a fare search engine** (Skyscanner/Kayak/Google Travel optimize the advertised price — they're the drip's delivery mechanism; TrueTotal audits what comes after).
- **NOT TruePrice** (2026-09-30: personal GROCERY price memory from receipts — different vertical, different moment, different mechanism; TruePrice grades *sale claims* against your history, TrueTotal decodes *checkout totals* against the law).
- **NOT FlightDrop** (2026-06-11: compensation claims AFTER a disruption — TrueTotal works BEFORE payment, on price structure, not service failure).
- **NOT TripTally** (expense splitting), **NOT GatePass** (ticket vault), **NOT WaitFor/PriceRadar** (purchase timing/competitor pricing — no fee-decode, no law layer).
- **NOT BillDelta** (2026-10-31: recurring BILLS you didn't choose — line-item fee creep on utilities/internet; TrueTotal is a ONE-TIME PURCHASE checkout you're about to choose — pre-payment, not post-hoc audit).
- The OTA's own "total price view" toggle is the merchant's instrument; TrueTotal is the consumer's independent one — and it's the only tool that answers "can I complain about this, and under what law?"

## Pricing

- **Free forever:** 3 decodes/mo, one property, public Fee Atlas + drip-score pages — the free decodes ARE the registry dataset.
- **Pro $4/mo or $35/yr:** unlimited decodes, Promo Cliff Watch, claim-letter pack, household/family trips, screenshot batch decode. Priced against ONE decoded drip ($40–60 typical hotel drip = 8 months of Pro in one booking).
- **Claim Pack $9 one-time:** episodic — the full evidence export (screenshots + hashes + fee table + AG complaint) for one booking you already overpaid. Nobody subscribes to sue once.
- **Year-2 B2B:** anonymized Drip Index (per-platform × per-vertical drip rates) licensed to consumer desks, state AG offices, and travel-journalism — the Guardian article was written from scattered complaints; the index is the citation they'd all want. NEVER booking affiliate links from OTAs — the auditor can't take a cut from the audited (neutrality is the brand, BidPilot rule).

## Market

- ~1.4B US travel bookings/yr across hotel + flight + event + rental verticals; 61% of travelers rank hidden fees as their top frustration (Fullstory 2026) — the pain is universal and *pre-booking*, i.e., every booking session, not just disrupted ones.
- Enforcement is the recurring GTM: every FTC settlement (Hopper Jul 2026, StubHub Apr 2026, the Nov 2026 holiday alert), every new state all-in law (CT Jul 2026 was the latest; more states drafting), every holiday booking surge — each generates a news cycle that sends people googling "does this site hide fees."
- Year-1 SOM: 40K free decodes across the Jan–Mar 2027 travel-planning window (SEO shelf + reply-guy on every "hidden fees" thread) → 7% Pro + 3K Claim Packs + 5 index seats ≈ **$90–110K ARR** near-zero CAC.

## Solo MVP (4–6 weeks)

Next.js PWA + Supabase. Wedge = URL paste (server-side fetch + rule extraction) and screenshot drop (Claude Vision ~$0.02/decode); fee classification = deterministic TS rule table (mandatory-vs-optional heuristics + per-vertical fee taxonomy seeded from the FTC FAQ, state statutes, and published resort-fee schedules); state-law table as pure data (5 statutes + FTC rule, version-tagged); Fee Atlas = crowd reports + honest pending-n seed from public teardowns; Promo Watch = cron re-fetch + diff; claim letter = Claude fill-in-blanks over a fixed template + react-PDF; SES + OneSignal; weekly SSG Atlas pages. No OTA APIs, no credentials, no ML beyond extraction — the rule table is the moat.

## Design (ui-ux-pro-max)

**"the price-tag autopsy table — one checkout, one ledger, and a clerk who reads the fine print so you don't have to."**

- **Palette:** ledger-ink `#101318` bg, panel-steel `#191E26`, stamp-green `#3FB950` (IN-TOTAL), shadow-red `#E5484D` (MANDATORY-SHADOW stamps only — red is earned), preselect-amber `#FFB454` (PRE-SELECTED), optional-gray `#8B949E`, law-blue `#58A6FF` (citations), receipt-cream `#F4EEE2` (claims + receipts — paper is where evidence lives).
- **Type:** Fraunces for verdicts, Inter for body, **JetBrains Mono for every price/fee/percentage** ("a price that isn't monospace can lie").
- **Signature components:**
  - **THE DECODE LIST** — fee lines stamp in one by one (🟢/🔴/🟠/⚪), the reveal is the product in 4 seconds;
  - **THE DRIP BAR** — advertised price as a short bar, true total towering over it, the gap shaded red with "+$58 · +30.7%" in mono;
  - **THE LAW CHECK CARD** — each 🔴 fee expands to its citation (rule, statute, effective date) + the claim button;
  - **THE FEE ATLAS** — per-property fee bars with n-counts and confirmation %, the shareable dataset;
  - **THE RECEIPT** — thermal zigzag tear + rotated "CLAIM SENT" stamp — the only confetti.
- **Voice:** the calm receipt clerk who's read ten thousand checkout pages — *"Line 3: 'destination fee,' $28 a night, mandatory, not in your $189. That's the FTC Fees Rule, and Virginia's law. I've written the letter. You send it."* No blame on the traveler; every screen ends in ONE action: **Decode, Watch, or Claim.**

## Sources

- The Guardian, Dec 29 2026 — "Attacked from all sides: inside the pricing tactics that betray American consumers" (ng-interactive); syndications: Matrix News Dec 29, News Minimalist Dec 29, finwire Dec 29, tldrdailynews Dec 29, kiosknews Dec 29
- FTC — Junk Fees Rule FAQ (May 2025, hotels/tickets total-price requirement); Hopper $35M settlement press release (Jul 2, 2026); holiday-travel hidden-fees consumer alert (Nov 12, 2026); StubHub $10M restitution (Apr 9, 2026)
- Troutman Pepper Locke — "State AGs and continued enforcement against junk fees in 2026" (Oct 2026)
- Fullstory via ppc.land (Jun 4, 2026) — 61% of travelers: hidden fees = top booking frustration
- deeparrival.com (Mar 24, 2026) — avg resort fee ~$42/night, +6% YoY; best.so (Apr 17 + May 4, 2026) — 35% of US hotels affected; "one year after the rule" review
- futurestays.ai (Sep 8, 2026) — OTA fee impact ~12%; travelconnectsagency.com (Nov 20, 2026) — VA/OR/CO/CT all-in pricing law dates
- rateranger.io (Sep 15, 2026); advicey.com (Dec 22, 2026); moneytalksnews.com (Nov 18, 2026) — consumer-side fee lurk locations

---

✅ [Demo](https://yojahny55.github.io/duncan-ideas/ideas/2026-12-31-truetotal-drip-pricing-decoder/prototype/index.html)