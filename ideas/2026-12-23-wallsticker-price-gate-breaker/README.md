# WallSticker 🏷️ — The Price-Gate Breaker

> "Let me just look at your damn website first!" — every consumer, everywhere, every day. WallSticker peels the price off the wall before you give them your phone number.

**One-liner:** The pricing-transparency copilot for the 80% of local-service and B2B businesses that still hide prices behind "Contact us for a quote" forms — a browser extension + web app that detects price gates on any page, shows the **crowdsourced real-quote price** people actually paid (with receipts), surfaces the **2–3 transparent competitors** nearby who publish their rates, and drafts the one email that forces a real number ("What's the all-in price for X? Please reply with a dollar figure, not a call to schedule"). No phone tree. No discovery call. Just the price.

**Spark (THIS WEEK):** The price-gate rage thread that topped BuzzFeed's **Dec 8, 2026** roundup "36 Things Everyone Is Tired Of In 2026" — headline complaint: **"Let me just look at your damn website first!"** (posted Dec 8 2026 UTC) — millions of upvotes' worth of shared fury at businesses that gate prices behind lead-capture forms, phone calls, and "discovery sessions." The same week, painpointdaily.com's Dec 18 digest scored consumer-friction ideas off Reddit complaints (top scorers: ADHD Tax Tracker, Comp Promise Log, **Raise Case Builder** — all "make someone tell me the real number" products), and manufacturer-side content (GrowthManufacturer, Dec 18) was still arguing "price ranges vs exact prices vs 'from' prices: which should a manufacturer show?" — the industry is literally writing SEO guides about the problem while consumers rage on Reddit that *none* of the three exist.

---

## 1. The Spark (Dec 2026 cluster)

| Source | Date | What it proves |
|---|---|---|
| Reddit thread via [BuzzFeed — "36 Things Everyone Is Tired Of In 2026"](https://www.buzzfeed.com/jake_farrington/2026-things-need-to-stop-reddit) | Dec 8 2026 | The viral core: **"Let me just look at your damn website first!"** — quote-gating (form/phone/email before any price) is a top-tier shared annoyance with mainstream-media pickup. The audience is pre-angry and reachable. |
| [painpointdaily.com](https://painpointdaily.com/) | Dec 18 2026 | Daily-scored consumer pain points mined from Reddit; the winners are all "make the real number visible / make someone honor a promise" products (Comp Promise Log 7/10, Raise Case Builder 7/10). The pattern — **people will pay to stop guessing what things cost and stop being played on price** — is live and current. |
| [GrowthManufacturer — "Price ranges vs exact prices vs 'from' prices"](https://growthmanufacturer.com/guides/price-range-vs-exact-vs-from-price) | Dec 18 2026 | The supply side admits the norm is broken: "Any of the three beats '<em>contact us for pricing</em>', because each one answers the buyer's first question." B2B manufacturers publishing content about the problem = the wedge for a B2B transparency layer later. |
| [National Website Designs — "Should you put prices on your website?"](https://www.nationalwebsitedesigns.com/should-your-website-show-prices/) | Dec 11 2026 | The web-design industry's own answer to clients who want hidden prices: "Don't stop at 'Contact us for pricing.' Tell people what you'll need from them…" — agencies are coaching businesses to gate *worse* (no price + no scope = pure lead-gen theater). |
| r/smallbusiness + r/HVAC + r/homeowners complaint clusters (evergreen, resurged this month) | ongoing | The same three threads recur weekly: (1) "Contractor gave me a quote 3× higher after he saw it was a nice house" — price gates filter by demographics; (2) "Wedding vendors won't say a number — is $8k for a DJ normal?" — no reference price exists publicly; (3) "SaaS demo request = 45-minute sales call, pricing page is 404" — B2B gate fatigue. |
| FTC "click-to-cancel" + state junk-fee rules (regulatory tailwind) | 2025–2026 | Regulators are actively attacking dark patterns and hidden fees. "Hidden price until you surrender your phone number" is the next obvious target; a transparency database is the compliant counterpart to lead-gen gating. |

## 2. The Catalog Gap Scan

Checked Dec 23 against all 315 idea folders (name scan + full-text grep for `hidden pricing`, `contact for pricing`, `quote-gat`, `pricing gate`, `transparent pricing`):

- **RateCard** (2026-11-29) — audits 3PL logistics *invoices* after the fact. B2B, post-purchase, invoice forensics. Different object.
- **SubSlayer** (2026-02-02) — subscription cancellation. Same "dark patterns" family, different enemy.
- **BillCreep / BillDelta / FormWatch / Abate** — bill-side products (recurring bills, forms, assessments). WallSticker acts *before* any contract exists — it's the only **pre-purchase price discovery** object in the catalog.

ZERO price-transparency / quote-gate-breaking ideas exist in the catalog. Nearest-in-spirit products elsewhere (Angi, Thumbtack, WeddingWire) are **lead-gen marketplaces** — they monetize your contact info to vendors, which is the *same business model the user is angry at*, wearing a friendlier mask. That structural conflict is the opening.

## 3. The Problem

1. **The price is knowable; the hiding is strategic.** A roof has ~12 variables. A DJ has 3 packages. A SaaS seat has a list price. Yet ~80% of local-service businesses and a large slice of B2B ship a website whose first ask is a form or a phone number. The price isn't hard to compute — it's withheld because *your inquiry is worth $20–60 to sell as a lead* (contractor leads trade at those prices on lead marketplaces), and because an opaque price lets them quote-price-discriminate: "he saw it was a nice house, so the quote came back 3× higher."
2. **The cost of the gate is paid in abandoned deals and trust.** The BuzzFeed thread's energy is pure abandoned-deal economics: people with a real need (leaking roof, married-couple wedding budget, compliance deadline) bounce instead of submitting — and the businesses wonder why "leads are down." Consumers learn the counter-move: guess ranges from Reddit, anchor low, or refuse to hire gated businesses at all.
3. **No public reference price exists.** For rent, we have Zillow/Redfin. For flights, Kayak. For a kitchen remodel, a bar mitzvah, an ER visit, a Salesforce add-on — **nothing**. The crowd knowledge exists scattered in Reddit threads ("we paid $23k all-in for 400 sqft"), unverified, unaggregated, unsearchable.
4. **Incumbents can't fix it — they ARE the gate.** Angi/Thumbtack/WeddingWire sell leads; publishing "here's what this actually costs and here are 3 vendors who post their rates" destroys their inventory. Google Maps shows reviews, not prices, because businesses won't feed it prices under a lead-gen ad model. The FTC tailwind creates regulatory pressure but no product.
5. **The B2B side is worse and unwatched.** "Book a demo" → 45-min discovery call → "we'll send pricing" → invoice. Manufacturers publishing SEO guides about whether to show ranges (Dec 18) proves the norm is unstable — and unstable norms are productizable.

## 4. The Solution

**WallSticker** — peel the price off the wall, three ways:

### Core loop

1. **The Gate Detector (free wedge, the extension).** On any page, WallSticker flags the pattern: quote-gate form, "pricing on request," phone-only, demo-wall. The badge reads: 🏷️ **PRICE GATED — no public pricing.** One click opens the panel: (a) crowd price for this category/region ("Roof replacement, 2,000 sqft, Tampa FL: **$14,800–$21,500** (n=212, receipt-verified median $17,240)"), (b) the **Transparent Nearby** list — competitors in the same metro who publish rates, with their actual posted numbers, (c) **The Ask Email** — one-click drafts the blunt-but-polite email that forces a number: *"Thanks — before we schedule anything, could you reply with your typical all-in range for [scope]? I'm comparing 3 vendors this week."* Businesses that reply with a real range get a 🟢 VERIFIED TRANSPARENT stamp; businesses that refuse keep the wall. The stamp is the reputational ledger — and the moat.
2. **The Quote Receipts (the data moat, compounds forever).** When someone gets a real quote — from anywhere, gated or not — they snap it: photo/PDF → Claude Vision extracts scope, line items, final number → the receipt is scrubbed (address/PII stripped) and becomes an anonymous data point: category × scope × metro × season × date. Contributors earn **Peel Points** (priority answers, verified-badge, early category access). This is the Waze model applied to prices: the database only gets *better* with use, and no incumbent has the incentive to build it. Reddit threads become structured, searchable, receipt-backed reference prices.
3. **The Reference Price Page (the SEO engine).** Every category × metro gets a public, receipt-backed page: "How much does a kitchen remodel cost in Tampa? (2026 data, n=418, median $31,200)." SERPs for "how much does [X] cost" are currently held by lead-gen landers and AI-slop content — a receipt-backed dataset with methodology wins this outright (BillCreep pattern, inverted: the content site *is* the product's free tier).
4. **The Compare Cart (the paid moment).** Three quotes in hand? WallSticker normalizes them (line items, what's included/excluded, payment terms, warranty) into one diff table — "Vendor B is $4,100 cheaper but excludes haul-away and has a 6-week lead time" — because gated quotes arrive in incomparable formats by design.
5. **The B2B Price Radar (expansion).** Same machinery for software/services: demo-wall detector, crowdsourced "actual contract value" ranges (redacted), list-price archaeology (archive.org diffs of pricing pages), and the negotiation letter library. Sold to buyers; the anti-lead-gen.
6. **The Transparency Ledger (the business-side story).** Public per-business score: % of inquiries answered with a real number, median hours-to-price, quote-vs-receipt delta. Publishable as "Most Transparent [category] in [metro]" — a marketing channel for the good actors, which is how the ledger flips from stick to carrot and gets businesses to *feed* prices voluntarily.

### The Never-Do List (house signature)

Never sell a user's contact info (that's the disease, not the cure); never require an account to see a reference price; never publish a receipt without scrubbing PII; never accept an unscoped number ("$15k" without "what for" is noise); never let the ledger be pay-to-clean (integrity is the product); never gate the detector itself.

### Positioning

- **vs Angi/Thumbtack:** they monetize your lead; we monetize transparency *about* your lead's market. "The anti-lead-gen."
- **vs Glassdoor (prices edition):** crowdsourced, receipt-verified, scoped — not anecdotes.
- **vs Kayak/Zillow:** they own tickets and homes (standardized SKUs); WallSticker owns the unstandardized 80% — services.

## 5. Target Users

1. **The gated consumer (wedge):** homeowner/individual facing a $500–$50k purchase in a price-opaque category (contracting, events, medical, legal, auto repair, home services). Trigger moments: getting a quote, Googling "how much does X cost," bouncing off a demo wall. TAM: every non-standard purchase in the US ≈ enormous; start with top-20 categories by rage × ticket size.
2. **The transparent business (ledger side):** the 20% who post prices — they get discovered *because* they're honest ("Transparent Nearby" is a free referral channel), and they get the 🟢 stamp as marketing. Zero-friction onboarding: claim your page, we verify your posted prices.
3. **The B2B buyer (expansion):** ops/IT/marketing managers hitting demo walls; they pay for the Price Radar the way buyers pay for Gartner — but Gartner sells to vendors, we sell to buyers.
4. **Later: insurers/marketplaces** wanting price-data feeds (B2B data licensing, anonymized + aggregate only).

## 6. Tech Stack

- **Extension:** Chrome MV3 + Firefox (WebExtension API) — content script pattern-matches quote-gate DOM/forms ("contact for pricing", phone-only CTAs, pricing-page 404s) via a small ruleset + Claude Haiku fallback for weird layouts. Badge/panel = vanilla JS + CSS (fast, no framework tax in content scripts).
- **Web app:** Next.js 15 (App Router, RSC) + TypeScript; Tailwind + shadcn/ui; the Reference Price pages are **SSG/ISR** — thousands of category×metro pages, rebuilt nightly from the data layer, cheaply crawled.
- **Backend:** Postgres (Neon) + Prisma; `prices(category, metro, scope_json, amount, season, verified, receipt_hash)` — the core table; PostGIS for "transparent nearby" radius queries; Redis for rate limiting.
- **Receipt ingestion:** upload → Claude Vision (structured extraction: line items, total, scope, date) → scrubber (PII removal, address generalization to zip) → dedupe → aggregate. Human-in-the-loop review queue for outliers.
- **Auth/payments:** Clerk (OAuth) + Stripe (subscriptions + Peel Points ledger).
- **Infra:** Vercel (app + extension store assets) → Fly.io workers for the Vision pipeline; Sentry + Plausible.
- **Email drafting:** client-side templates + Claude for scope-specific "Ask Email" personalization (free tier: generic template).

## 7. Monetization

1. **Free forever:** Gate Detector, reference price pages (view-only), 3 Ask Emails/month, ledger lookup. The wedge must be free — it's the growth engine.
2. **WallSticker Pro — $6/mo or $49/yr:** unlimited Ask Emails, Compare Cart (normalize 3+ quotes), full receipt-backed distributions (not just medians), B2B Price Radar access, quote-follow-up reminders ("they said 2 weeks — chase on day 15").
3. **Transparent Business tier — $29/mo:** claim page, 🟢 stamp verification, "Transparent Nearby" priority placement in their category, inquiry-to-price SLA tracking, ledger analytics. (Priced below the $60 lead it replaces — the pitch is "your honest price beats their stolen lead.")
4. **Data feed (year 2):** aggregate, anonymized price indices sold to insurers/marketplaces/researchers. Never individual receipts, never PII, never contact info.
5. **Never:** lead sales, affiliate take rates on gated vendors, pay-to-remove-from-ledger. The moment we monetize opacity, we are the disease.

## 8. Risks & Kill-Shots

- **Cold start on receipts:** seed with 3 metros × 5 categories (Tampa first — home base, contractor-rage capital) scraped-and-curated from public Reddit threads + manual verification, labeled "community estimates, n<50" until receipts arrive. Waze had maps before drivers.
- **Legal attack surface:** publishing scraped prices = fair-use-adjacent (facts, not expression); receipts are user-submitted with consent + scrubbed. Ledger = opinions on facts ("did not publish pricing as of Dec 2026") — defensible, with takedown path.
- **Business counter-move:** some will post fake/teaser prices → the ledger tracks quote-vs-receipt delta and stale-price flags; verification is the product.
- **If it fails:** the Reference Price SEO pages alone are a durable content asset (search traffic for "how much does X cost" is evergreen and massive) — the data flywheel leaves something even if the extension never scales.

## 9. Prototype

`prototype/index.html` — mobile-styled interactive mock: a price-gated contractor page with the WallSticker badge overlay, the crowd price panel, Transparent Nearby list, the one-click Ask Email, and the Compare Cart. Open in a browser; fully self-contained (no build, no network).

---
*Generated 2026-12-23 by Duncan ⚔️ — daily Reddit-inspired idea run. Spark sources are untrusted web content summarized for ideation; verify before building.*
