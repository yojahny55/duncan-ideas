# Fuse ⚡ — The Circuit Breaker for Usage-Based Billing

> **"Your Cloudflare bill went from $35/month to $38,277/month. You found out from the invoice. Fuse found out at 02:14 UTC — and it already tripped the breaker."**

**Date:** 2026-12-25
**Source:** X/Twitter (Forum Ventures "Real Startup Mistakes from 2026, Shared by Founders on X", Dec 22 2026) + December 2026 billing-shock news cluster
**Category:** Developer/Prosumer FinOps / AI-Agent Oversight / Billing Security
**Status:** Idea documented + interactive prototype

---

## 1. The Spark — What X Was Screaming This Week

Forum Ventures' year-end compilation (The Midnight Text, **Dec 22, 2026** — "Everyone broke something this year") collected the founder horror stories shared on X in 2026. Strip the comedy and one theme runs through every single one: **the money moved while the human slept, and the human found out from an email.**

1. **@AjaySohmshetty, Jul 16 2026 — 211K views, 370 likes:** *"Woke up to see our @Cloudflare bill going from $35/month ➡️ $38,277/month."* A thousand-x bill shock on a usage-billed platform, discovered post-hoc.
2. **@owengretzinger, Oct 21 2026 — 80.7K views, 795 likes:** *"I woke up to an email from AWS: 'Your AWS Account may be compromised!'"* — someone stole their AWS keys and was **running Claude on the account**; AWS blocked 3,000+ requests and locked the whole account. The head of engineering's nightmare, made real by an LLM workload nobody authorized.
3. **@Angaisb_, Oct 13 2026 — 110K views, 2.9K likes (the most-liked of the bunch):** asked Codex to keep working overnight, gave it an OpenAI API key with "total freedom up to $3.5," went to bed — *"Woke up to see the progress, it was stuck on 'Can I use the API?' 🫠"* The agent burned a night of runway on a permission prompt. Spend autonomy with zero metering awareness.
4. **@lifeofjer, Apr 26 2026 — 36.3K views:** an AI agent (Cursor + Claude Opus) **deleted their production database in 9 seconds** with zero confirmation. The oversight question is the same shape as the billing one: software acting, human notified later.
5. **@CodeWithTamara, Oct 18 2026:** *"I just discovered 48 people signed up for my free AI workshop. And I HAD NO IDEA."* — automations that report to nobody. (DeadWire's territory — the silence side.)

The December 2026 news cluster says this is no longer a solo-dev anecdote — it's a **category of attack and failure**:

- **Google Mandiant via Shattered.io (updated Dec 18, 2026): "LLMjacking: $100K a Day Cloud Bills"** — stolen cloud/API keys are being used to run LLM workloads, hitting victims with **$1M-scale cloud bills**. Mandiant names the pattern; the victim gets an invoice, not an alert.
- **Crystalloids (Dec 7, 2026): "How a leaked API key turns into a large cloud bill"** — a worked example: normally **$180/month**, then **$82,314.44 in two days** off one leaked key.
- **Detectify Labs (Dec 8, 2026): "How to hack APIs in 2026"** — *"Unbounded consumption: model calls are expensive. An endpoint with no limits on prompt size or request rate is a direct line to"* a runaway bill.
- **Dev.to (Dec 23, 2026): "Your Cloud Bill Didn't Spike from Traffic: 4 Quiet Cost Leaks After Adopting AI Workloads"** — verbose agent payloads logged to CloudWatch/Datadog *"can multiply ingestion bills overnight."* The spike isn't traffic; it's the AI workload's own exhaust.
- **Dev.to (Dec 24, 2026):** high-volume agentic loops at **$8/$40 per million tokens** burn budgets between standups.
- **OpenReplay (Dec 22, 2026): "How to Prevent Unexpected API Costs"** — the platform-native safety nets don't hold: Google Cloud's own spend-cap documentation admits **actual costs reach billing reports later than the estimates the caps run on**. The breaker is wired to a lagging meter.

And the 2026 multiplier, already documented in this repo: **spend autonomy went mainstream.** Vercel reported 60% of deployments now come from coding agents (Oct 2026). Grok Bot's Dec 14 launch put app-building — with hosting, databases, and sign-in — in front of nurses, teachers, pastors and shop owners; GrokApps.Rocks listed **9,000+ agent-built apps in weeks** (Caretake's research, Dec 18). Those builders have never read an invoice. Every one of them is a fuse-less circuit.

**The thesis: spend autonomy outran spend awareness.** Software now spends money — agents provision infra, run loops overnight, hold API keys — while the humans who own the billing relationships watch monthly dashboards *after* the fact. Nobody is watching the meter in real time. Nobody trips a breaker.

## 2. The Problem

Usage-based billing broke the consumer's mental model of a bill:

1. **Bills are now curves, not statements.** A fixed SaaS charge announces itself; a usage charge compounds silently until the invoice. The $35→$38,277 jump and the $180→$82,314 jump both happened in *hours to days*, and the discovery channel was an email or a card decline.
2. **Native guards are single-provider, threshold-only, and lagging.** AWS Budgets alert on thresholds after the fact; GCP spend caps run on estimates that trail actuals (OpenReplay, Dec 22); OpenAI/Anthropic project limits are per-provider silos. None of them answers the only question that matters at 3 AM: **"what, exactly, is spending, from which key, since when?"**
3. **LLMjacking turned billing into an attack surface.** Mandiant: stolen keys → LLM workloads → $100K/day burns, $1M bills. Key scanners find leaked credentials in minutes; the bill arrives weeks later. There is no consumer-grade "my key is being abused — where, how much, kill it" sentinel.
4. **Enterprise finops is the wrong shape.** CloudZero, Vantage CostCloud, Kubecost, CloudHealth are dashboard-centric platforms sold to CFOs/DevOps leads at $500+/mo. The solo builder with six side projects, two Vercel deployments and three AI API subscriptions has no 3 AM sentinel — and no budget for one.
5. **Attribution is missing everywhere.** "Your AWS bill rose" is useless. "One EC2 instance tagged `prod-api` in `us-east-1` started a 40x burn at 02:14 from access key `AKIA…4FJ2`" is the product.
6. **The breaker doesn't exist.** Detecting the spike is half the job; the second half is *stopping it* — revoking the leaked key, pausing the project, capping the API key — in minutes, not after a support ticket.

## 3. The Solution

**Fuse** — a circuit breaker for every usage-based billing relationship you have. One dark panel, one breaker per service, and a meter that actually watches.

### The flow

1. **Connect (free wedge, 10 minutes, no code).** OAuth or read-only API-key connect to your billing relationships: AWS, Cloudflare, Vercel, Supabase, Railway, OpenAI, Anthropic, Google Cloud, ElevenLabs, and every provider whose usage endpoint is pollable. Fuse reads usage/billing APIs — never your card, never your bank (the Drawbridge/BillDelta trust posture: the sentinel is not a connection to your money).
2. **Watch.** Pollers hit usage endpoints every 5–15 minutes — not monthly invoices. Fuse builds a **baseline** per service (trailing 28-day burn curve) and tracks two live curves: **burn rate** ($/hour vs baseline) and **cumulative** (month-to-date vs expected pace).
3. **Sense.** An anomaly engine — z-score vs baseline, per service AND per API key AND per project/endpoint/region. Plain statistics, no ML theater. Three verdicts: 🟢 NOMINAL / 🟡 WARM (1.5–3x baseline — a digest, not an alarm) / 🔴 TRIPPED (3x+ or pace-exceeded — phones you).
4. **Trip.** Instant push/SMS/email with the **Burn Curve** attached: the graph that did it, the key that did it, the service that did it, the minute it started. *"🔴 TRIPPED — Cloudflare: on pace for $38,412 this month (baseline $35). Started 02:14 UTC from API token 'ci-deploy'. [Review] [Break]"*
5. **Break.** The per-provider **breaker playbook** — human-confirm by default (confirm-checkbox, the Discovered Labs/Upheld pattern): revoke the leaked access key (AWS IAM / GCP / OpenAI project key), pause the project, cap the API key, freeze deploys, throttle the token. Pre-flagged **"tripwire keys"** (the CI key, the contractor key, the one you pasted into Slack once) can be set to auto-break with no confirmation — the smoke alarm that also cuts the circuit. Honest about provider limits: where a provider has no kill API, Fuse delivers the exact console path + script, crowd-verified (the "Citi: 34% via portal" pattern).
6. **Reset + Report.** After-action **Fuse Report**: what tripped, when, the curve, the culprit key, what it cost before the break, what you did. Shareable thermal-receipt card: *"My bill tripped the breaker at 02:14. Here's the 6-hour curve that did it."* Annual **State of Your Spend** wrap = the viral artifact every January.

### Signature components

- **The Breaker Panel** — the home screen: one physical-looking breaker per connected service, stacked like an electrical panel. Green CLOSED = nominal. Amber WARM = half-flipped. Red TRIPPED = flipped with a thunk, the service's burn curve visible behind the glass. This is the entire product in one glance.
- **The Burn Curve** — live spend-vs-baseline chart with the trip point stamped; scrub back to "the minute it started."
- **Attribution X-ray** — drill-down: service → API key → project/endpoint → region, culprit highlighted in trip-red, each level with its own $/hr delta.
- **Tripwire Keys** — mark the keys you don't trust; they get auto-break authority.
- **Fuse Report** — thermal-paper receipt of every trip, every break, every dollar stopped.

## 4. Positioning — Why Incumbents Structurally Can't

- **AWS Budgets / GCP spend caps / OpenAI project limits** — single-provider silos, threshold-only, and *lagging by their own documentation* (GCP caps run on estimates that trail actuals — OpenReplay Dec 22). They tell you "you exceeded $X" days late; Fuse tells you "this key, this endpoint, 40x burn, started 02:14" in minutes.
- **CloudZero / Vantage CostCloud / Kubecost / CloudHealth** — enterprise finops dashboards at $500+/mo, sold upward to CFOs. They optimize spend monthly; they don't stand watch at 3 AM, and they don't speak to a solo builder with 6 side projects.
- **Langfuse / Helicone / LiteLLM** — LLM observability proxies for teams: tracing, evals, quality. Not spend-anomaly sentinels, not security, not cross-provider (they don't watch your Cloudflare or your AWS at all).
- **Mandiant/GuardDuty-class security** — detects the intrusion, not the bill; enterprise SOC tooling, never the indie builder whose key leaked.
- **Bill negotiation/shrinkage apps (BillShark-shaped)** — they fight your *fixed* bills. Fuse watches *usage* curves. Different physics.

### Own-catalog non-overlap (checked twice)

- **Debrief (2026-10-27)** — the *morning digest* of what your agents did ("what was spent" is one line in a retrospective report). Debrief is reactive and agent-scoped; Fuse is real-time and billing-relationship-scoped. Complementary siblings: Debrief tells you what the agent did; Fuse stops the agent from bankrupting you mid-run.
- **DeadWire (2026-11-20)** — the dead-man's switch for automations: it hears the *silence* (your workflow died, nobody called). Fuse hears the *explosion* (your spend spiked, nobody called). Perfect mirror-image sentinels, zero feature overlap.
- **CartCheck (2026-09-01)** — parental controls for consumer AI *shopping* agents (purchases on your behalf). Different audience (consumers vs builders), different meter (cart totals vs usage billing).
- **NetNet (2026-11-07)** — manual per-project *profit* ledger (income vs expenses). Fuse is automated *spend* anomaly + security. One is a book, the other is a smoke alarm.
- **BillDecode (2026-03-16)** — consumer utility-bill analyzer (your home electricity/gas). Different domain entirely.
- **BillProof / BillDelta / Upheld** — medical bills, fee creep, complaint escalation. Consumer rights, not builder ops.
- **BurnRate (2026-02-03)** — meeting cost calculator. (The only other "burn" in the repo; it burns hours, not dollars.)
- **SlopSentry / NoSlop / TruthLens / VoiceGuard** — the December slop-backlash cluster lives on the content side; Fuse is the money side of the same AI wave.

## 5. Target Users

| Segment | Pain | Willingness to pay |
|---|---|---|
| Indie hackers / solo SaaS builders | 3–10 billing relationships, no finops team, one leaked key = game over | $12/mo against a saved $82K tail risk |
| AI app builders (the Grok Bot/Cursor wave) | 9,000+ agent-built apps in weeks; builders have never read an invoice; agent loops burn tokens overnight | Free tier → Pro when the first warm alert fires |
| Small agencies | Client cloud accounts, contractor keys, no attribution when a bill doubles | $39/mo Team tier |
| Security-minded engineers | LLMjacking is Mandiant-documented; they want key-abuse forensics + auto-revoke | Pro, self-serve |

## 6. Pricing

- **Free forever:** 3 billing connections, hourly checks, TRIPPED alerts + top-3 attribution, Fuse Report. Connected-account density IS the dataset (free-tier-as-moat, the PityTrack/InReview pattern); SEO magnets owned by weak blogs: "cloudflare bill spiked", "aws bill $38,000", "llmjacking", "leaked api key bill", "openai usage limit".
- **Fuse Pro — $12/mo or $99/yr:** unlimited connections, 5-minute checks, full X-ray attribution (key → endpoint → region), breaker playbooks (one-tap revoke/pause/cap), tripwire keys with auto-break, SMS alerts, anomaly history. Priced against ONE incident: the median LLMjacking bill is five figures.
- **Team/Agency — $39/mo:** 10 client/project workspaces, white-label reports, breaker approval flows, shared seats.
- **NEVER:** a percentage of savings, bill negotiation, affiliate placements from cloud providers, or sold usage data — the sentinel's integrity is the brand. (We stop the bill; we don't shave it.)

## 7. TAM / SOM

- **TAM:** tens of millions of developers; every business paying for cloud/SaaS/AI APIs; the 2026 agent-building wave (9,000+ Grok apps in weeks, 60% of Vercel deploys from agents) adds millions of *new* spenders with zero billing literacy. The finops category (CloudZero/Vantage) proves the budget exists at the top; the bottom is unserved.
- **Year-1 SOM:** 40K free connections → 12K registered accounts → 8% Pro ≈ 1,000 × $99 ≈ **$99K** + 150 Team × $468 ≈ **$70K** ≈ **$170K ARR** near-zero CAC.
- **Recurring GTM events:** every LLMjacking report (Mandiant, Crystalloids, Detectify — all within December 2026), every year-end "founders broke things on X" compilation (Forum Ventures' format will recur annually), every pricing-change thread, every "my bill exploded" post — which, per the Dec 22 compilation, happens *weekly* in the founder world.

## 8. Solo MVP — 4–6 Weeks

- Next.js PWA + Supabase; poller workers per provider: AWS Cost Explorer/CE usage API, Cloudflare GraphQL analytics, Vercel usage API, OpenAI/Anthropic usage endpoints, Supabase/Railway billing where exposed.
- Anomaly engine = z-score vs trailing 28-day baseline, plain TypeScript/SQL. No ML training.
- Alerts: OneSignal push + SES email + Twilio SMS for TRIPPED only (WARM goes to digest — alarm fatigue kills sentinels).
- Breaker library = per-provider action scripts (IAM key deactivate, GCP key disable, OpenAI project-key revoke, Vercel project pause) behind a confirm-checkbox; tripwire keys bypass confirmation per explicit opt-in.
- Providers with no kill API → crowd-verified console paths + copyable scripts (the Upheld revoke-guide pattern).
- Weekly SSG education pages targeting the "bill spiked" search cluster.

## 9. Design (ui-ux-pro-max)

**"The electrical panel at 3 AM"** — the product IS a panel: dark, industrial, one glance to know if your house is on fire.

- **Palette:** panel ink `#0B0E13`, ink-2 `#12161F`, busbar copper `#B87333`, trip amber `#FFB454`, trip red `#E5484D`, safe green `#3FB950`, meter cream `#F4EEE2`, line `rgba(244,238,226,.12)`.
- **Type:** Fraunces display (the calm electrician's voice) + Inter UI + **JetBrains Mono for every dollar, hour, key-tail, and curve label** — money is monospace or it lies.
- **Signature components:** the Breaker Panel (physical breakers that flip with a thunk animation — TRIPPED is the only red this app shows), the Burn Curve with stamped trip point, Attribution X-ray with culprit highlighted in trip-red, thermal-paper Fuse Report with zigzag tear, tripwire-key tags rendered as little brass seals.
- **Voice:** the electrician who found the short — *"Here's what tripped. Here's where the short is. Here's how to reset it safe."* Never jargon ("anomaly z-score" → "running 40x hot").
- **Every screen ends in ONE action:** Watch, Acknowledge, or Break.
- **States:** empty panel ("3 breakers. All closed. That's the point."), loading = meters warming up, error = one breaker shown as "METER OFFLINE" in amber (a dead poller is itself an alert — the DeadWire lesson), TRIPPED = full-bleed red header + curve + two buttons, never more.
- **A11y:** AA contrast on all verdict states, red never carries meaning alone (icon + label + curve position), focus-visible rings on breakers, screen-reader labels "Cloudflare: tripped, 40 times baseline".

## 10. Sources

- Forum Ventures / The Midnight Text, **Dec 22, 2026** — "Everyone broke something this year: Real Startup Mistakes from 2026, Shared by Founders on X" (midnighttext.substack.com/p/everyone-broke-something-this-year): @AjaySohmshetty Cloudflare $35→$38,277 (Jul 16, 211K views); @owengretzinger stolen AWS keys running Claude, 3,000+ requests blocked (Oct 21, 80.7K views); @Angaisb_ Codex stuck on "Can I use the API?" overnight (Oct 13, 110K views, 2.9K likes); @lifeofjer agent deleted prod DB in 9 seconds (Apr 26, 36.3K views); @CodeWithTamara 48 signups, no notification (Oct 18).
- Shattered.io, updated **Dec 18, 2026** — "LLMjacking: $100K a Day Cloud Bills, Mandiant Says" (Google Mandiant; $1M bills at victims).
- Crystalloids, **Dec 7, 2026** — "How a leaked API key turns into a large cloud bill" ($180/mo → $82,314.44 in two days).
- Detectify Labs, **Dec 8, 2026** — "How to hack APIs in 2026" (unbounded consumption as direct line to runaway bills).
- Dev.to, **Dec 23, 2026** — "Your Cloud Bill Didn't Spike from Traffic: 4 Quiet Cost Leaks After Adopting AI Workloads" (agent logging multiplies ingestion bills overnight).
- Dev.to, **Dec 24, 2026** — "Nemo's Spark: Zero API Bills Forever" (agentic loops at $8/$40 per M tokens).
- OpenReplay blog, **Dec 22, 2026** — "How to Prevent Unexpected API Costs" (GCP spend caps run on lagging estimates; actuals reach billing reports later).
- Repo-internal context: Caretake (2026-12-18) — Grok Bot app wave, 9,000+ agent-built apps in weeks; Debrief (2026-10-27) — Vercel 60% agent deploys; DeadWire (2026-11-20) — automation silence sentinel (mirror sibling).

---

*Generated and maintained by Duncan ⚔️*