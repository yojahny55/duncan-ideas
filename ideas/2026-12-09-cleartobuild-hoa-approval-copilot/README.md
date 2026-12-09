# ClearToBuild 🏛️ — Check before you build. Fight back after you're fined.

**Date:** 2026-12-09
**Source:** Reddit-sourced news cluster, Dec 5–9 2026 (direct Reddit API blocked; gathered via web search of Reddit-thread coverage)
**Category:** Proptech / consumer advocacy / documents-AI
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Problem Statement

**Homeowners have no idea what their HOA actually allows — until the fine arrives. And when it does, they're staring at legalistic letter-speak with a deadline and no playbook.**

The week of Dec 5–9, 2026 stacked the evidence — nearly every story sourced from a Reddit thread:

1. **Florida lanai screens (Dec 7, The Cooldown/Yahoo):** First-time townhome owners installed lanai screens and only *afterward* learned they needed architectural approval — now they're afraid to tell the HOA at all: *"We live in a townhome community, and honestly, we didn't even think about needing [approval]..."* The fear of the violation process is bigger than the violation.
2. **The $25,000 metal-roof fine (Dec 5, TwistedSifter, from Reddit):** HOA demanded $25k and removal of a metal roof; neighbors rallied to replace the whole board. Commenter: *"They served my folks with a letter claiming they were in violation... and demanded a $25,000 fine."* Nobody knows if the fine is even enforceable — that requires reading the CC&Rs and amendments, most owners have never opened.
3. **HOA horror-story listicles everywhere (Dec 8, BuzzFeed/Yahoo):** "Christmas decoration inspectors," "power-tripping board members," 29+ stories of arbitrary enforcement. The genre exists because the information asymmetry is total: the board reads the rules; the homeowner guesses.
4. **The insurance ultimatum, same cluster (Dec 5, Oregon):** insurer said replace the roof or lose coverage; an independent roofer said 6–8 more years. When two "authorities" contradict, the homeowner has no tiebreaker — the same "who actually has the rules here?" paralysis as HOA disputes.
5. **North Carolina HOA fees hitting $2,500/mo (Dec 8, The Independent):** when HOAs get expensive, enforcement gets aggressive. More money + more anger + same information gap = more fines.
6. **Warranty-claim denial cluster (Dec 7–8):** inverter warranty "closed without an inspection," HVAC warranty quote skepticism — the same pattern one layer over: institutions making decisions on documents homeowners can't parse.

**The structural gap:** 37M+ Americans live in HOAs (Community Associations Institute). The governing documents — CC&Rs, bylaws, architectural guidelines, board resolutions, years of amendments — are typically 100–400 pages of dense legalese, often scattered across a shared drive or a binder in the management company's office. The board and the property manager read them daily. The homeowner reads them never, or reads them wrong and finds out via certified letter.

No incumbent serves this. HOA management platforms (AppFolio, Buildium, CINC, Frontsteps) serve **boards and managers** — they digitize violations *against* residents. There is no resident-side tool that answers the two questions that actually matter:

- **"Can I do this?"** (before you build, paint, park, install, decorate)
- **"What do I do now?"** (after the violation letter lands)

**The gap: an entire segment of American housing runs on rules residents can't read, with no consumer-side product translating them.**

---

## 2. The Product: ClearToBuild

**One-liner:** *Upload your HOA's rulebook once. Then ask "can I do this?" before you build, and let it decode + answer violation letters for you.*

### Core mechanics

**1. Rulebook ingestion (the onboarding wedge)**
Owner (or a whole neighborhood, pooled) uploads CC&Rs, bylaws, architectural guidelines, and any board resolutions/amendments — PDF or even photos of binder pages. OCR + LLM extraction builds a structured, searchable rule graph: every restriction, every approval requirement, every deadline, every fine schedule, every amendment and its effective date. Output: a **plain-English rulebook** the owner can actually read, with citations back to the exact document/section.

**2. The Clearance Check (the "can I do this?" moment)**
Ask in plain language: *"Can I install lanai screens?" "Can I paint my door navy?" "Can I put a basketball hoop in the driveway?" "Can I rent my unit on Airbnb for 2 weeks?"* ClearToBuild returns a verdict card: **CLEAR / NEEDS APPROVAL / PROBABLY VIOLATES**, the exact rule sections cited in plain English, the approval application requirements, and — where the rules say the board must respond within N days — a **deemed-approval timer** (many states, FL included, have statutory response windows; silence has legal meaning, and nobody tells residents).

**3. The Violation Decoder (the "what do I do now?" moment)**
Paste or photograph the violation letter. ClearToBuild decodes it: what rule it actually cites (and whether the cited rule says what the letter claims — mismatches are common), the real deadline, the fine escalation schedule, what a reasonable response looks like, and a **drafted rebuttal or cure-plan letter** grounded in the actual documents. Includes the "did they even follow their own process?" check — notice requirements, hearing rights, board quorum — because arbitrary enforcement is the #1 theme in the horror stories.

**4. The Paper Trail (the moat builder)**
Every clearance check, every submission, every board response gets timestamped and stored. In a fine hearing or a small-claims case, "I requested approval June 2, the rules say 30 days to respond, it's been 71 days" is a weapon — and ClearToBuild generated the evidence automatically.

### What it is NOT
- Not an HOA management platform. It takes the resident's side, permanently. No board dashboards, no violation-issuing tools.
- Not a lawyer. It's a decoder and a preparer; the escalation path (attorney, mediation, DBPR/commission complaint) is surfaced, not sold.

---

## 3. Target Users

**Primary:** First-time and current HOA homeowners in high-density states (FL, NC, CA, TX, AZ, VA — where ~60% of US HOAs live) who just bought, just got a letter, or just want to change *something* about their home without fear. The lanai-screens couple is the exact ICP: motivated, nervous, googling at 11pm.

**Secondary:**
- **HOA newbs on boards** — same document problem, opposite chair (upsell path, separate product later).
- **Realtors & buyers agents** — "does this HOA allow X?" is a deal-killer question during escrow; agents will run clearance checks to de-risk listings.
- **Home inspectors & contractors** — they see violations and unpermitted work weekly; a shareable verdict card is a sales tool ("your architect says the HOA rules say…").

**Market size check (top-down):** ~37M Americans in HOAs (CAI). Even 2% annual reach with a $49/yr product = $36M ARR ceiling before the B2B2C realtor/inspector channel. Bottoms-up: Florida alone has ~10,700 associations (DBPR records) — one county's worth of word-of-mouth is a viable GTM.

---

## 4. Tech Stack

**Prototype:** Static HTML/CSS/JS (this repo) — zero dependencies, runs from `prototype/index.html`.

**MVP (8–10 weeks):**
- **Frontend:** Next.js + Tailwind, mobile-first PWA (the audience is on phones, reacting to letters in driveways)
- **Backend:** Node.js (Fastify) + Postgres; document store on S3-compatible storage
- **Ingestion pipeline:** OCR (Textract or local Tesseract for MVP) → chunking → embeddings (pgvector) → LLM extraction pass into structured rule schema (restriction / approval-required / deadline / fine-schedule / amendment-linked)
- **Verdict engine:** retrieval over the rule graph + LLM reasoning with mandatory citations; deterministic layer for deadlines/fine math (never let the LLM do arithmetic on money)
- **Letter decoder:** multimodal LLM (photo of certified letter) → structured violation object → response drafter with document-grounded citations
- **Auth/billing:** Clerk + Stripe

**Architecture note:** the rule graph is the product. Every verdict, every rebuttal, every timer hangs off extracted rules with citations. Extraction quality is the entire moat — invest there, not in chat UI.

---

## 5. Monetization

| Tier | Price | What you get |
|---|---|---|
| **Free** | $0 | 3 clearance checks, 1 violation decode/month, read-only rulebook of your community |
| **Homeowner Pro** | $49/yr or $9/mo | Unlimited checks, unlimited decodes, rebuttal letter drafting, deemed-approval timers, paper trail export |
| **Neighborhood** | $149/yr per community | One shared rulebook for the whole HOA, all residents covered, board-announcement channel (resident-side only) |
| **Pro channels** | rev-share | Realtor seats (per-transaction clearance reports), inspector/contractor pro accounts |

**Why $49/yr works:** a single HOA fine is $25–$25,000 (see the Dec 5 story). The product pays for itself if it prevents *one* fine or wins *one* deemed-approval argument. Anchor pricing against fines, not against software.

**Expansion:** escalation-to-attorney referrals (lead gen), fine-negotiation service tier, title-company embeds at purchase time ("this HOA's rules, decoded, in your disclosure package").

---

## 6. Why now

- HOA aggression is rising (fee spikes, enforcement budgets) while resident-side tooling is at zero — every incumbent sells to the board.
- Document AI (OCR + grounded extraction + citation enforcement) crossed the "trustworthy enough on legalese" threshold in 2025–26. This was impossible to ship cleanly two years ago.
- The Reddit/news cycle proves the demand is emotional, not informational: people aren't asking "where are the rules," they're asking "am I about to get fined $25,000 and how do I answer the letter." Fear + a letter in hand + 11pm googling = conversion-ready users.

---

## 7. Prototype

Open `prototype/index.html` — three tabs demonstrating the core loop:
1. **Clearance Check** — ask "can I install lanai screens?" against a sample rulebook; get verdict + cited rules + approval timer.
2. **Violation Decoder** — paste a sample violation letter; get plain-English decode, deadline math, fine escalation, and a drafted response.
3. **Rulebook** — the plain-English rulebook view with document citations.

All logic runs client-side with a hardcoded sample HOA rulebook (Sunset Ridge HOA, FL) — no backend, no API keys.
