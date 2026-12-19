# StillWaiting 🕐 — The Reality Check for Appointments

> "Appointment was at 11am. It's now 1:05pm." — r/firstworldproblems, ~40k upvotes, week of Dec 14 2026

## The Spark (Reddit, THIS WEEK)

Pulled from r/firstworldproblems + r/mildlyinfuriating top posts (week ending Dec 19, 2026, via pullpush archive):

- **"Appointment was at 11am. It's now 1:05pm"** (~40,500 upvotes) — the top appointment-related post of the week. Two hours of waiting at a clinic/office with zero visibility into why.
- **"I'm tired of minimalism in everything"** (~110,200 upvotes) — culture-level fatigue with systems that strip out substance; appointment scheduling is a prime example (the system optimized itself until the human experience vanished).
- **"Neighbor keeps using my driveway"** (~31,800) and **"Dollar Tree uses the same fake security cameras they sell"** (~32,500) — same week's thread: institutions and neighbors that don't respect your time or honesty.
- r/mildlyinfuriating's week was wall-to-wall *time theft*: **"Guy on flight watched entire movie without tapping screen"** (overlay ads), **"Photo delivery took off me 💔"**, **"My wife ate my son's birthday breakfast."** The common denominator: promised time vs. actual time.

The pattern across all of them: **the scheduled time is a lie nobody verifies until it's already broken.**

## The Problem

Appointment-based services — doctor's offices, DMVs, government agencies, salons, auto repair, immigration offices, banks — publish a scheduled time that has almost no relationship to reality:

1. **No visibility.** You get "11:00 AM" and have no idea whether the provider is 5 minutes or 2 hours behind. You can't plan: leave later, bring a book, call ahead, reschedule.
2. **The wait is unbounded.** No expected-wait signal exists once you're in the building. People sit for 2 hours with no information, which is worse than a 2-hour wait with information.
3. **Providers are punished for being late AND for being honest.** Clinics that run late get 1-star reviews; clinics that admit delays get review-bombed. There's no neutral, real-time channel — only retrospective Yelp rage.
4. **Nobody aggregates the pattern.** "Dr. Ortiz always runs 40 min late on Tuesdays" is knowledge that exists only in the heads of regular patients. Every newcomer rediscovers it the hard way.
5. **No-shows and idle staff.** When patients can't predict waits, they over-book around them, arrive panicked, or skip entirely. Providers burn hours on empty chairs.

## The Solution

**StillWaiting** is a crowdsourced, real-time wait-time layer for appointment-based services — *Waze for the waiting room.*

### Core loop (consumer, free)
- **Search any provider** (clinic, DMV, salon, repair shop) → see a live **Wait Index**: current average delay vs. scheduled time, based on recent user check-ins.
- **Check in when you arrive** (one tap, geofenced) → "You're #3 in queue. Median wait right now: 47 min." Your check-in feeds everyone else's index.
- **Before-you-leave nudge:** "This office typically runs 35–60 min late after 11 AM. Leave at 10:15 or call to reschedule?"
- **While you wait:** live queue position + push when you're 2 people up.
- **Pattern memory:** hourly/daily delay heatmaps per location ("Tuesdays 9–11 AM = chaos").

### Provider side (paid)
- **Honest Delay Dashboard:** publish your real delay, own your reputation with data instead of eating 1-stars. "Running 20 min late" pushes to everyone waiting — patients who got a heads-up rate you *higher*, not lower (proven pattern in restaurants/rideshare).
- **Queue management lite:** see today's arrivals vs. capacity, smooth the afternoon lull with "walk-in window open" notifications to nearby users.
- **No-show rescue:** when a patient checks out early, notify the provider so the slot can be offered to a waitlisted nearby user.

### The viral artifact
Every location gets a public **Delay Scorecard** — shareable card: "County DMV on Fowler Ave. Today: 🟠 52 min average. Best window: Thu 1–3 PM." The kind of thing people screenshot into group chats: "never go before noon, look."

## Target Users

1. **Patients & clients (primary):** anyone with recurring appointments — especially people with chronic-care appointments, new parents (pediatrician roulette), and anyone who must visit a government office (DMV, immigration, tax office) where there is no alternative provider.
2. **Independent providers & small offices (secondary):** clinics, salons, repair shops with 1–10 staff who lose money to no-shows and lose reviews to lateness they can't control.
3. **Multi-location operators (tertiary):** franchise salons, urgent-care chains — they already measure wait times internally; StillWaiting gives them a consumer-facing trust layer.

Beachhead: **one city, one vertical** — urgent care + primary care clinics. High frequency, universal pain, existing internal data to seed the index.

## Tech Stack

- **Mobile:** React Native (Expo) — iOS + Android from one codebase; geofencing via expo-location + native geofence API.
- **Backend:** Node.js (Fastify) + PostgreSQL/PostGIS (radius queries, heatmap aggregation) + Redis (live queue state, sub-second check-in fan-out).
- **Realtime:** WebSockets (Pusher or self-hosted uWebSockets) for queue-position updates.
- **Notifications:** Expo Push / FCM + APNs for "you're 2 up" pings and pre-leave nudges.
- **Provider dashboard:** Next.js + Tailwind, simple embeddable widget for office TVs ("Now serving: 42. Average wait: 38 min").
- **ML (later):** delay prediction per location × hour from check-in history (gradient boosting — tabular, tiny data, big wins).
- **Infra:** Fly.io or Railway for start (cheap, low-ops), Cloudflare in front.

## Monetization

1. **Provider subscriptions** ($29–99/mo by location count): Delay Dashboard, queue management, TV widget, no-show rescue. Free tier: passive Wait Index only.
2. **Booking-integration revenue share:** when StillWaiting suggests "reschedule → next open slot," book through the provider's existing scheduler (Calendly/Jane/NewEra integrations) and take a small per-booking fee.
3. **Anonymized demand insights:** aggregated, privacy-scoured "service delay reports" for operators and insurers — which neighborhoods/companies are chronically late. (Opt-in only, no personal data.)
4. **Never:** selling patient check-in data, advertising inside health contexts. Trust is the product; the Wait Index dies if it's gamed or sold.

## Risks

- **Cold start:** seed with provider-published delay data (some EHRs expose it) + scraped review-complaint timing ("waited 2 hours") to bootstrap the index before users arrive.
- **Check-in fatigue:** make the payoff instant — queue position within 2 seconds of tapping, or nobody keeps using it.
- **Gaming:** providers under-reporting delays → require corroboration (index only updates with 3+ independent check-ins per window).

## Verdict

Universal pain, zero direct competition (Yelp is retrospective; every scheduling tool optimizes the booking, not the waiting), two-sided monetization, and a beachhead vertical with measurable internal data. The Reddit week said it in 40,000 upvotes: people are furious about time they were never told about.

---
*Sources: r/firstworldproblems, r/mildlyinfuriating — top posts week of Dec 14–19, 2026, pulled via pullpush.io archive (Reddit API blocked direct access).*