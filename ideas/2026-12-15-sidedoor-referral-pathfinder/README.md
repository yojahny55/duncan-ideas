# SideDoor 🚪 — The Referral Path Finder

> "244 people applied. You're #245. The front door is welded shut — stop knocking. SideDoor finds the SIDE DOOR: the human path from your network into the company."

**One-liner:** Map the shortest human path from your existing network to any target company, draft the ask, and run your job search as a referral pipeline instead of an application lottery.

**Source:** X/Twitter (Tech Twitter, Dec 15 2026) · **Status:** prototyped · **Pricing:** $0–9/mo + $19 sprint pass

---

## The Spark (X/Twitter, THIS WEEK)

The most-discussed career post on Tech Twitter today: **@aakashgupta** (Dec 15 2026, ~1h old at research time, thousands of views) walking through two economists' findings on what AI did to job applications:

- **Applications per job exploded: 116 (2022) → 244 (2025)** — Greenhouse data across thousands of companies (+111%). Median job search now **11.4 weeks**, **108 days to offer**, ~**200 applications per hire** (Gem 2026; corroborated by Forbes Nov 10 2026, novoresume.com Aug 2026, theundercoverrecruiter.com Dec 2 2026).
- **AI flattened the signal:** when a $20 auto-apply tool writes a "perfectly tailored" letter for every job, effort stops signaling. On Freelancer.com the callback value of a customized pitch **dropped 51%** after the site launched its own AI letter writer (Galdin & Silbert). Net effect, modeled: the **strongest 20% of applicants now get hired 19% LESS often**, the **weakest 20% get hired 14% MORE** — the pool homogenized.
- **Employers responded by going human:** MIT economists Ramani & Zhang tracked ~10,000 companies via Glassdoor interview reports — hiring shifted to **referrals, recruiters, and credentials**; the share of hires from straight online applications **fell from 72% → 59% in three years**; interviews got tougher. One-fifth of the entry-level hiring slowdown is attributed to this alone.
- The post's closing advice — *"spend a lot less time on applications and a lot more time meeting people who already work where you want to be"* — is exactly the behavior change nobody has tooling for.

Meanwhile the channel data confirms the arbitrage: **referrals convert 4–8x higher** than cold applications (NetworkNite Aug 11 2026: "the application funnel has basically collapsed"; LastRound AI Sep 5 2026: *"A referral you don't have converts at exactly 0%"* — the sentence that IS the product brief).

## The Pain

1. **The front door is a lottery.** 244 applicants per posting, 200 apps per hire, 75%+ of applications get zero response. Applying more is now provably negative-EV for strong candidates — the pool averages up with AI-written everything.
2. **The winning channel has no tooling.** Referrals are 4-8x better, but "get a referral" reduces to: *scroll your LinkedIn, squint at 2nd-degree connections, hope you know someone at the target, then send a awkward "can you refer me?" to a near-stranger.* There is no map, no pathfinder, no ask-coach.
3. **The ask is where people freeze.** A cold referral request to a 2nd-degree contact has a brutal failure mode (it reads as drive-by extraction). People with perfectly viable paths never send anything because they don't know the difference between an *informational* ask and a *referral* ask, or when each is appropriate.
4. **Your network is bigger than you think — and unindexed.** The average professional has 300-800 LinkedIn connections, alumni networks, ex-colleagues, and Discord/Slack communities. Finding "who do I know → who knows someone at Stripe" manually across 3 target companies is an afternoon of squinting. Across a 3-month search targeting 40 companies, it's a part-time job nobody assigned you.
5. **No measurement.** Job seekers track applications (JobPulse and its kin) but never track *paths*: which of my connections converted to referrals, which channels (alumni vs ex-colleague vs 2nd-degree) actually produce interviews, what my true per-path conversion rate is. You can't optimize a funnel you don't measure.

## The Product

SideDoor = the pathfinder + ask-coach + referral CRM, built on one inversion: **don't apply to jobs — apply to PEOPLE who can move you inside.**

1. **Network Import** (the wedge, 5 minutes) — LinkedIn connections CSV export (the official "get a copy of your data" flow — no credentials, no scraping, the BillDelta/Drawbridge trust posture), plus manual adds (ex-colleagues, alumni, conference contacts). Each person gets a light tag: company, role, relationship strength, last contact.
2. **Path Finder** (THE product) — type a target company ("Stripe", "NASA JPL", "a16z"). SideDoor computes the shortest human paths from your network: `YOU → 2nd-degree (ex-Googler, PM) → employee in Dublin` with hop count, relationship strength, and recency per edge. Output: ranked Path Cards — *"3 paths in. Best: 2 hops via Maria (worked with you 2023, active on LinkedIn)."* Paths you don't have get a Build suggestion (who to warm up first, which community/alumni group bridges the gap).
3. **Ask Desk** — the differentiator nobody builds. For each path, SideDoor drafts the RIGHT ask for the relationship distance: 1-hop ex-colleague → direct referral request with context bullet; 2-hop near-stranger → informational/coffee ask that references the actual shared history ("you both shipped X, you were at Y when Z happened") — never the drive-by "can you refer me?". Claude drafts from the relationship facts you have; you edit in your voice. Includes the follow-up ladder (no reply at day 7/14: one graceful nudge, then close the loop — burning a warm contact with spam is the failure mode).
4. **Referral Pipeline** — Kanban of PATHS, not applications: Found → Warm-up → Ask Sent → Committed → Referred → Applied (with referral) → Interview. The application is just the last column. Per-path conversion stats roll up: "Your alumni paths convert 3x your 2nd-degree paths. Send more alumni asks."
5. **The Ledger** — reciprocity tracking, because networking is a two-way street and everyone forgets: who you've helped (intros made, favors given, content engaged), who owes you attention (not money!). "You haven't given Maria anything in 14 months — and she's your best Stripe path. Send her the article she'll care about." This is the re-engagement engine that turns a dead network into a live one.
6. **Search Wrap** (the viral artifact) — Spotify-Wrapped for your search: "42 paths mapped. 9 asks sent. 3 referrals. 1 offer. Your shortest path was 1 hop. Your best channel: ex-colleagues (41% reply rate)." Shareable Path Card + annual State-of-the-Side-Door report = the weekly-shareable dataset.

## Positioning

Job boards sell JOBS. LinkedIn sells a FEED. Auto-appliers sell VOLUME — and volume is now the losing strategy, proven with economists' numbers. SideDoor sells the PATH: the one artifact (a human introduction) that the 244-per-posting lottery can't give you.

Incumbents structurally can't follow: LinkedIn (the feed is the product; a "find your referral path" feature cannibalizes daily engagement and would implicate scraping its own graph), Indeed/Greenhouse (application-volume businesses — pointing users at referrals cannibalizes the funnel they sell to employers), auto-apply tools (their entire value prop is NOT talking to humans), referral marketplaces like Refndo/Cooby (employer-side EMPLOYEE-referral programs — internal comms for HR, $5-10/seat; SideDoor is candidate-side, zero employer relationship needed).

House pattern: free-tier-as-moat (path-search density feeds the crowd dataset of "which path types convert" — unbootstrapable without users; PityTrack/InReview/Upheld odds-table pattern), shareable receipt (Path Card / Search Wrap), episodic pricing for an episodic event (NameSync/Limbo model — nobody subscribes forever to job hunt), SEO magnets owned by nobody ("how to get a referral at [company]", "linkedin 2nd degree connection how to ask", "244 applications per job" stat pages — currently answered by listicle content mills with zero product behind them, the BillCreep pattern AGAIN).

NOT JobPulse (2026-03-07: application PIPELINE tracker — it organizes what happens AFTER you apply; SideDoor is what happens INSTEAD of applying — same audience, opposite side of the funnel, zero feature overlap), NOT RaiseCase (2026-11-08: stay-and-ask raise brief — you who like your job; SideDoor is for people leaving), NOT VoiceMine/TalkReady (interview practice — later stage), NOT PivotMap (career-direction analysis, no human-path layer), NOT NameSync/Drewbridge-class trust violations (LinkedIn CSV export only, NEVER credentials or scraping — the export IS the moat-friendly integration).

## Pricing

- **Free forever:** full Network Import, 3 target companies/mo path search, 1 Ask draft/mo, pipeline board, Path Card share. Path-mapping density IS the dataset — the free tier is the funnel, not a teaser.
- **Pro $9/mo or $59/yr:** unlimited targets, unlimited Ask drafts, full pipeline analytics + channel conversion stats, Ledger reciprocity engine, follow-up ladder automation, Search Wrap. Priced under one coffee per day of a search that costs 108 days.
- **Sprint Pass $19 ONE-TIME:** 30-day full-features unlock + "Land the Interview Sprint" checklist pack (week-by-week: map 10 companies, send 15 asks, warm-up sequences). Episodic pricing for the episodic search — the Limbo/Upheld lesson: don't make someone subscribe during the worst 3 months of their professional life.
- **Year-2:** university career-services licensing ($2-4/student/yr — every career center is drowning in "how do I network" workshops with no tool), cohort plans for bootcamps. NEVER employer-side referral-fee brokering, NEVER selling candidate-network data — the clean-map brand is the asset.

## TAM & SOM

~4.8M unemployed US workers at any time (BLS U-3 base ~7M+), tens of millions more actively searching each year; every laid-off tech worker (20.5M layoffs/discharges in 12 months to Oct 2026 per BLS JOLTS) runs this exact play. Year-1 SOM: 80K free path searches → 5K Pro subs ($148K ARR-equivalent at $59/yr ≈ $295K gross, ~$148K net of mix) + 12K Sprint Passes ($228K) ≈ **$300-400K ARR** near-zero CAC. Recurring GTM events: every layoff wave is a news cycle; "how do I actually get referrals" is a WEEKLY format on r/jobs, r/cscareerquestions, and career-Twitter; January = annual mass-resignation/new-year-search season; the 244-applications stat is a ready-made reply-guy hook on every "should I keep applying" thread.

## Solo MVP (4-6 weeks)

Next.js PWA + Supabase; network import = LinkedIn CSV parser (the connections.csv is a flat file — trivial); path search = BFS over the imported graph in plain SQL (no ML, no graph DB needed at this scale — 800 nodes); Ask drafts = Claude with relationship-context prompt templates per hop-distance; pipeline = IndexedDB local-first + sync; SES inbound for "forward the thank-you"; OneSignal follow-up ladder nudges; weekly SSG pages ("[company] referral paths: how people actually get in" from crowd path outcomes).

## Design (ui-ux-pro-max)

Concept: **"the subway map of your career"** — transit-map aesthetic where your network is stations and a referral is a transfer.

- Palette: ink navy `#0E1420` (the map background), path amber `#FFB454` (the line you're tracing), connected green `#3FB950` (referred/confirmed), platform gray `#3A4152` (dormant contacts), alert coral `#E5484D` (dead path / burned ask), paper cream `#F5EFE1` (cards).
- Type: Fraunces (display, warm-human) + Inter (UI) + JetBrains Mono (hop counts, dates, conversion rates — "every number on a map is a distance").
- Signature components: the **Path Map** (horizontal transit-line render: YOU ●━━○━━● with station avatars, hop badges, per-edge strength as line weight), **Path Cards** (ranked, stamped with hop count + best-send-day), the **Ask Desk** split view (relationship facts left, drafted ask right, hop-appropriate tone toggle: Coffee vs Direct), the **Pipeline board** (paths as trains moving between stations), **Search Wrap** (shareable transit-pass-style receipt).
- Voice: the connected friend who knows everyone — "you don't need 244 applications, you need Maria". Every screen ends in ONE action: Map, Ask, or Follow Up.
- States: empty network → "Import your connections (5 min)" single CTA; no paths found → Build Plan (who to warm up) instead of a dead end; burned-ask guard → amber interstitial before sending a Direct ask to a <3-strength contact.

Accessibility: WCAG AA contrast on map lines (amber on navy passes 7:1), full keyboard nav on pipeline board, path map has a text-list alternative view.

## Sources

- X/Twitter: @aakashgupta Dec 15 2026 (AI flattening application signal; Galdin & Silbert 19%/14% modeling; Ramani & Zhang MIT ~10K companies Glassdoor study; 72%→59% online-app hires; 116→244 apps/job Greenhouse) via techtwitter.com
- Forbes Nov 10 2026 (colleenbatchelder — 116→244); novoresume.com Aug 20 2026 (244 vs 115, resume stats); theundercoverrecruiter.com Dec 2 2026 (recruiting stats 2027); practiceinterviewai.com Oct 21 2026 (244 apps/job, ~200/hire Gem); lumyhired.com Sep 17 2026 (11.4 weeks, 108 days to offer); NetworkNite Aug 11 2026 (referrals convert 4-8x, "application funnel has basically collapsed"); LastRound AI Sep 5 2026 ("a referral you don't have converts at exactly 0%")
- BLS JOLTS ~20.5M layoffs/discharges 12-mo-to-Oct-2026 (via Limbo research, Dec 14 2026)

**Demo:** [prototype/index.html](prototype/index.html) · [Live on GitHub Pages](https://yojahny55.github.io/duncan-ideas/ideas/2026-12-15-sidedoor-referral-pathfinder/prototype/index.html)