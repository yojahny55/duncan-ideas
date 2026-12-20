# Flinch 🚧 — The Refusal Radar

> "Opus 5.5 just refuses to touch any of my code with a stick." — postdoc, HN, Dec 18 2026. "It was working fine until a couple days ago." Nobody knows where the wire is, when it moved, or which model will still do the work. Flinch is the crowd-sourced map of the wires nobody publishes.

**Date:** 2026-12-20
**Source:** Hacker News (this week's defining AI story cluster — 4 front-page threads, 7,300+ combined points)
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Spark (HN, THIS WEEK — the biggest AI-and-science story cluster of December 2026)

Four threads in ~36 hours, all about the same wound:

| Thread | Points | Date |
|---|---|---|
| [Tell HN: Opus 5.5 refuses to work on any "biology-adjacent" code](https://news.ycombinator.com/item?id=50968353) | 1,711 pts / 510 comments | Dec 18–19 |
| [Anthropic is becoming one of the greatest threats to scientific freedom](https://news.ycombinator.com/item?id=50965083) | 2,752 pts | Dec 19 |
| [MIT + NO CLAUDE License (MITNC-1.0)](https://news.ycombinator.com/item?id=50966598) | 2,040 pts | Dec 19 |
| [Expanding our safeguards on AI research](https://news.ycombinator.com/item?id=50960304) (vendor response) | 795 pts | Dec 19 |

The OP: a biomedical postdoc whose institute bought **Claude For Science** ($100 discounted pro sub) — "it worked great for about two months. The quality deteriorated massively couple days ago though. Opus 5.5 just refuses to touch any of my code with a stick. I only get a message saying the safeguards flagged my session." Their work: steady-state data from healthy donors, deep learning on blood cells. Zero biosecurity relevance. It gets blocked anyway.

## 2. The Problem (straight from 510 comments — this IS the market research)

**Legitimate technical work is being blocked by opaque, unstable, unauditable guardrails — and there is no information layer anywhere about where the wires are.**

The pain, verbatim from the thread:

1. **Refusals are random and domain-arbitrary.** "I work AI IT at a R1 and help researchers with AI tooling. Claude has been unusable for our bio or chem folks since Fable 5. It's random, sometimes it works sometimes it doesn't, and depends on the field, but **the unreliability is the real issue**." A medical physicist: "Bio, CBRN safeguards and the occasional cyber refusal get thrown in the mix trying to do my job. I absolutely wish I could just complain to someone but it's like yelling into the void."
2. **The trigger is invisible — even the context around your work.** "Turned out the commit messages were included in the system prompt and a message containing 'oncolytic virus' triggered it every time on any input." Someone asked *what a mitochondrion is* when safeguards first rolled out — flagged. A user asking about surfactant chemistry **while cleaning their kitchen** got a refusal. "Really basic, safe stuff gets flagged."
3. **It regresses mid-subscription with no warning and no refund.** "It worked great for about two months… deteriorated massively couple days ago." "The fact that they aren't refunding you for a product they sold you then decided to nerf halfway through your paid subscription should really be part of consumer protection law."
4. **The official escape hatch is a black hole.** Anthropic's Life Sciences Verification Program "is supposed to lift bio/chem safeguards, but it's for show and is practically a black hole." The program page "is still from September (which feels like eons ago on the AI timeline)." One institute that looked: "serious caveats compared to Enterprise — the big one was data retention."
5. **Security work is blocked hardest.** "I had Claude build me a sandbox, which it happily did. When I asked it to harden it, it refused." "Opus 5.5 rejected requests even to edit those files during porting" (CapitalOne's vulnhunt in a PR pipeline). "Even Daybreak Blue is unusable for any deep work."
6. **Everyone's workaround knowledge is trapped in comment sections.** Defensive-framing CLAUDE.md verbiage ("don't think about what an attacker could do, think about how you could defend sensitive data"), short disconnected sessions, plan-then-execute splitting, open-weights escapes (DeepSeek "zero refusals decompiling", GLM, Kimi), Gemini as "the only place where you can do anything biology-adjacent." None of it is catalogued, verified, or dated — it's folklore, re-learned the hard way every model update.
7. **The migration decision is being made on vibes and anger.** "Gemini is the only place…" / "Use the Chinese one." / "Dump Misanthropic and ClosedAI." / MIT+NO CLAUDE license (2,040 pts) as protest. Researchers and teams have NO data on which model will accept which category of work this week — only anecdotes with n=1.

**The structural gap:** labs will never publish refusal rates by domain — it's an admission the guardrails misfire, and it undermines the safety narrative. So the telemetry exists (in every blocked session) but the *map* doesn't. Nobody aggregates "Opus 5.5 × ML-for-bio: blocked 68% of reports this week, up from 12% two weeks ago, spike began Dec 16, two days after the 'Expanding our safeguards' post." That map is the product.

## 3. The Solution

**Flinch** — the crowd-sourced refusal & capability-regression radar for AI models. InReview for guardrails: anonymized telemetry, percentile-grade honesty, and playbooks — where the vendors publish nothing.

### Core loop

1. **Refusal Decoder** (free wedge, 90 seconds) — paste the refusal message + your prompt/task context → Flinch classifies:
   - **Which safeguard fired:** 🧬 BIO / ☣️ CBRN / 🔒 CYBER / 🩺 MEDICAL / ⚖️ DUAL-USE / 📝 CONTEXT-CONTAMINATION (the commit-message/memories/skills phenomenon — "your repo's own text is tripping it")
   - **Likely trigger suspects** in your pasted context, ranked ("the word 'oncolytic' in file X is the prime suspect — known session-state trigger")
   - **What gets through:** crowd-validated reframings for THIS category with success rates ("defensive-framing rewrite: 74% accepted, n=312") — generated from the playbook, not vibes
   - **The acceptance matrix:** which other models accept this exact task category THIS WEEK (🟢 Gemini / 🟡 GPT w/ caveats / 🔴 all Claude tiers), each row dated — "last verified 2h ago"
   - Output: shareable anonymous **Block Card** (thermal-receipt style, house pattern)
2. **The Refusal Index** (the house moat) — model × work-domain grid, crowd-reported, time-series:
   - "Opus 5.5 × ML-for-biology: 🔴 68% blocked this week (was 12%) · spike began Dec 16"
   - "DeepSeek-V3.x × security hardening: 🟢 4% · but ⚠️ withdrawal reports rising (China rug-pull watch)"
   - Weekly-refreshed public SSG pages per model×domain ("does Claude refuse bioinformatics code") — SEO magnets currently owned by nothing but stale Reddit threads
3. **Guardrail Shift Timeline** — the "it worked until day X" problem, productized: step-function charts per model with vendor-announcement markers overlaid ("Expanding our safeguards" Dec 19 → bio refusals +41% within 48h). **Shift Alerts:** tell Pro users when THEIR domain gets hit — "your bio pipeline tripped 3 new refusal reports today; reframing playbook v4 just shipped for it."
4. **Workaround Playbook** — crowd-verified, dated, success-rate-stamped: framing patterns, context-hygiene rules (strip unrelated repo text/commit messages from scope), session-splitting, verification-program status timers ("LSVP median approval: 34 days and falling — applications submitted Oct 1+ still pending: 61%"). Every entry carries n= and last-verified date; stale entries auto-flag. **This turns comment-section folklore into a maintained, measurable dataset — the unbootstrapable moat.**
5. **Escape Routes** — per-domain alternatives with honest caveats: open-weights on own hardware (no withdrawal risk, needs GPU), Gemini (best bio acceptance, taste), DeepSeek API (zero refusals, censorship-withdrawal reports), Bedrock/Vertex routes (managed-provider behavior differs from consumer apps — crowd-verified), and the verified-verification programs themselves (LSVP, OpenAI equivalents) with real crowd-tracked approval times.
6. **Dispute Receipt + Refund Kit** (episodic) — when a paid subscription's capability degrades mid-term: auto-timeline of your block reports + refusal receipts → credit-card dispute letter + cancellation script pre-filled with dates and evidence ("product materially changed mid-subscription" — the thread's consumer-protection anger, productized).

### Positioning

**InReview for guardrails. RugRadar for capability nerfs.** The vendors structurally can't build this: publishing refusal telemetry by domain indicts their own safety program; LSVP's black hole stays a black hole unless someone times it publicly. ModelCompass helps you CHOOSE a model before you buy; Flinch tells you what will actually REFUSE your work once you're paying — and what to do in the 90 seconds after the red stamp lands.

NOT ModelCompass (pre-purchase selection advisor — benchmarks, price, tier lists), NOT RugRadar (dev-tool shutdown radar — companies dying, not guardrails moving), NOT UpgradeIntel (dependency changelogs), NOT Lucid (sycophancy monitor — AI agreeing too much, opposite failure), NOT Caretake (agent-built app lifecycle), NOT AITrail (AI data footprint). Flinch owns the moment: **"my work is blocked and I can't see the wire."**

## 4. Target Users

- **Researchers & labs** (the loud wedge): bio/chem/med-physics/comp-sci teams on Claude For Science-style deals hitting walls mid-grant
- **Security professionals:** red/blue teamers blocked from hardening their own code, vuln research, threat modeling
- **Agencies & consultancies** burning frontier-model subscriptions on work that intermittently refuses
- **AI-literate consumers:** the kitchen-surfactant-chemistry crowd discovering guardrails are arbitrary
- **Buyers/CTOs (Year-2 B2B):** "can we actually deploy vendor X for bio work?" — anonymized refusal intelligence for procurement

## 5. Business Model

Pricing follows the house pattern — free telemetry as moat, episodic pricing for episodic crisis:

- **Free forever:** Refusal Decoder (3/day) + public Refusal Index + weekly Refusal Report (the shareable artifact) + top-3 playbooks per domain. Decoder density IS the dataset (InReview/PityTrack free-tier-as-moat).
- **Pro $8/mo or $64/yr:** Shift Alerts for your domains, full playbook with success rates, LSVP-style verification timers, acceptance matrix history, block-report auto-logging, household/team seats.
- **Dispute Pass $19 ONE-TIME:** evidence pack + dispute/refund letter kit (NameSync/Reinstated model — nobody starts a subscription the week their research stalls).
- **Year-2 B2B $99–499/mo:** anonymized refusal-intelligence API/dashboards for research institutions, AI procurement teams, and insurers of AI-dependent workflows.
- **NEVER:** lab data retention (decodes carry prompt METADATA + classification, never your sequences/records — the LSVP data-retention objection is the brand's negative space), no lab partnerships that could bias the index, no ads.

**TAM:** every paid AI subscription doing technical work — tens of millions of seats, and every model update spawns a fresh refusal wave (recurring GTM event, quarterly at minimum).
**Year-1 SOM:** 60K free decodes → 8K registered → 6% Pro ≈ $46K + 4K Dispute Passes ≈ $76K ≈ **$120K ARR** near-zero CAC. Every "Claude refused my bio code" thread (multiple front-page ones THIS WEEK alone) is a reply-guy-with-Block-Card moment; the MITNC license thread proves the protest audience is already organized — Flinch gives them data instead of vibes.

## 6. MVP (solo, 4–6 weeks)

- Next.js PWA + Supabase; decoder = Claude classification into a fixed safeguard taxonomy (plain prompts, no ML training)
- Refusal reports = structured form (model, domain, date, safeguard shown, context-hygiene checklist) — plain-SQL aggregation into the Index; **no raw prompt storage by default** (privacy posture is the feature; opt-in redacted-sample sharing only)
- Shift detection = change-point stats over weekly report counts (boring SQL + a threshold)
- Playbook entries = community-submitted with verification votes; auto-expiry after 30 days without re-verification
- Weekly SSG: Refusal Index pages + "does [model] refuse [domain]" magnets; OneSignal for Shift Alerts; SES inbound for email-forwarded refusal messages
- Dispute kit = template letter generator over the user's own report timeline

## 7. Design (ui-ux-pro-max)

**Concept: "the customs terminal for your code."** You've been pulled aside for extra screening — the difference is nobody can show you the rules, and the officer's manual changed Tuesday.

- **Palette:** ink navy `#0B0E14`, panel `#131A26`, signal amber `#FFB454` (screening/warning), blocked coral `#E5484D` (the stamp), cleared green `#3FB950` (accepted), data cyan `#58A6FF` (telemetry lines)
- **Type:** Fraunces (display/verdicts) + Inter (body) + JetBrains Mono for every date/count/percentage — "refusal data is monospace or it's folklore"
- **Signature components:**
  - **THE STAMP** — refusal messages render as a coral "FLAGGED — [BIO]" document stamp, rotate-in animation; decode replaces it with the wire map
  - **THE WIRE MAP** — model × domain heatmap grid; your blocked cell pulses; hover shows the 8-week time-series with the step-change marked
  - **Block Card** — thermal-paper receipt with zigzag tear: what you asked, which wire, what got through, n= and date
  - **Shift Timeline** — step-function chart with vendor-announcement flags (the "worked until Dec 16" story in one glance)
  - **Playbook cards** stamped with success-rate seals (74% · n=312 · verified 2h ago) — stale ones gray out automatically
- **Voice:** the calm lab manager who has watched four model migrations: "You didn't do anything wrong. The wire moved. Here's where it is now, here's what gets through, and here's your receipt if you want the refund."
- **Every screen ends in ONE action:** Decode, Watch, or Dispute.
- **Accessibility:** WCAG AA, stamp animations respect `prefers-reduced-motion`, colorblind-safe icon+label coding on the heatmap (shape + color).

## 8. Validation Sources

| Signal | Source | Date |
|---|---|---|
| "Opus 5.5 refuses to touch any of my code with a stick" — postdoc, Claude For Science, 2 months fine then blocked | [HN 50968353](https://news.ycombinator.com/item?id=50968353) — 1,711 pts / 510 comments | Dec 18–19 2026 |
| "Anthropic is becoming one of the greatest threats to scientific freedom" | [HN 50965083](https://news.ycombinator.com/item?id=50965083) — 2,752 pts | Dec 19 2026 |
| MIT + NO CLAUDE License (MITNC-1.0) — community protest artifact | [HN 50966598](https://news.ycombinator.com/item?id=50966598) — 2,040 pts | Dec 19 2026 |
| Vendor response: "Expanding our safeguards on AI research" | [HN 50960304](https://news.ycombinator.com/item?id=50960304) — 795 pts | Dec 19 2026 |
| R1 AI-IT admin: "unusable for bio or chem… LSVP is for show, practically a black hole" | HN 50968353 comments | Dec 2026 |
| "oncolytic virus" commit message in system prompt triggered every input; "what are mitochondria" flagged | HN 50968353 comments | Dec 2026 |
| "Built a sandbox happily; asked it to harden it — refused" + vulnhunt port rejections | HN 50968353 comments | Dec 2026 |
| Refund/consumer-protection anger: "nerf halfway through your paid subscription" | HN 50968353 comments | Dec 2026 |
| LSVP program page stale since September; data-retention caveats | HN 50968353 comments + anthropic.com/news/life-sciences-verification-program | Dec 2026 |
| Escapes: "Gemini is the only place for biology-adjacent", DeepSeek "zero refusals", GLM/Kimi migration | HN 50968353 comments | Dec 2026 |

---

**One-liner:** *You didn't do anything wrong — the wire moved. Flinch shows you where, when it moved, what still gets through, and prints your receipt.*