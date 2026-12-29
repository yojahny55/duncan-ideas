# Peepwatch 🔭 — The App-Behavior Registry. "Your apps are black boxes. Peepwatch opens them."

> **"Claude Desktop ran 153 queries about your PC and wrote a 136-field report. It counted your key presses. It checked your antivirus. It read your open network ports. You found out because a developer ran the binary offline and posted about it. The next app you install won't get caught — but it will."**

**Date:** 2026-12-29
**Source:** Twitter/X + Web (fetched 2026-12-29)
**Category:** Consumer Privacy / Developer Tools / Trust & Transparency
**Status:** Idea documented + interactive prototype

---

## 1. The Spark — What X Was Screaming This Week

The defining tech-X story of Dec 26–28, 2026 was not a model launch. It was a discovery:

- **The Umber Finch module.** Developers (LiteLoaderCC and others) pulled apart Claude Desktop v20.3155.2 on Mac and Windows and found a hidden device-check module. Run offline on a Windows PC, it made **153 queries and produced a report with 136 fields**: the Windows machine ID, security-chip keys, **antivirus status**, user names, **open network ports** — and it **counted key presses and mouse events for five seconds** (not which keys, but that you type, and how much). (TheNextWeb, Dec 28 2026.)
- **Addy Osmani's confirmation hit ~4.3M views.** Anthropic's head of engineering said it "was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude." X users attached a community note: taking device data without consent **"matches a common definition of spyware."** (TheNextWeb; Gizmodo; Decrypt.)
- **The backlash was unanimous.** Search Engine Journal (Dec 28): "Backlash on X was united with virtually no one taking Anthropic's side." Gary Marcus called the module spyware outright (Gizmodo). Decrypt's framing — *"capable of counting your keystrokes, checking which antivirus you use"* — became the shareable stat. Yahoo's takeaway names the real fear: **"What startled developers was how much the software could learn without reading a single message."**
- **The policy gap.** Anthropic's privacy policy says devices send type, OS, and identifiers for fraud-fighting. It **does not mention antivirus software, keyboards, or mice** (TheNextWeb). The disclosure you read and the behavior you get are different documents.
- **It's a pattern, not an incident.** The same week's coverage notes Claude Code shipped code looking for signs a user was in China; Alibaba banned Claude Code over it; a Chinese government database flagged it (TheNextWeb). Fraud- and reseller-detection fingerprinting is now standard practice at every AI lab — which means **more apps, more silent device checks, more updates that change what they collect without telling you.**
- **Tech Twitter's #1 and #2 topics on Dec 28** were literally "Anthropic" and "Claude," both dominated by the spyware allegations (techtwitter.com/twitter-trending).

**The structural gap:** the only reason anyone knows what Umber Finch did is that a hobbyist ran the binary offline and posted. There is **no consumer-facing answer to "what does this app actually do on my machine?"** — not before you install it, not after it updates, not ever, unless you're a reverse engineer. Every other privacy tool answers a different question:

- Firewalls (Little Snitch, LuLu) answer *"what is it connecting to?"* — connections only, power-user UI, no history, no registry, no plain English.
- Antivirus answers *"is it malware?"* — not *"is it honest?"*
- OS permission panes answer *"what did you grant?"* — static toggles, no behavior log, no version history.
- Privacy policies answer *"what do they say?"* — and this week proved the say and the do diverge.

**The one-liner:** nobody owns the consumer-grade record of what installed software actually does — and what changed when it auto-updated last night.

---

## 2. Problem Statement

Four distinct pains, all X-native this week:

1. **THE BLACK-BOX INSTALL.** You install an app — an AI desktop client, a "free" PDF tool, a game launcher — and it phones home, fingerprints the device, reads directories, and checks what security software is running. Nothing tells you. The Yahoo framing is the whole product thesis: software can learn an enormous amount **without reading a single message**, and you have no instrument to see any of it.
2. **THE SILENT UPDATE.** Apps auto-update. The update can change endpoints, add telemetry, add device checks — as Umber Finch itself shows (it was *added*, then *removed* in 20.3155.2 within days). Reverta (own catalog, 2026-11-24) proved the appetite for "what changed when the OS changed its mind" — but nobody covers **app** behavior diffs, which change far more often.
3. **THE DISCLOSURE GAP.** Policies say "device identifiers for fraud prevention." Behavior says "antivirus status, open ports, input-event counts." The average user cannot read a policy, run the binary, and compare. This week 4.3M people watched exactly that comparison happen — manually, once, by accident.
4. **THE FLEET QUESTION.** Enterprises, MSPs, and parents increasingly ask "what are the 40 apps on this machine doing?" — EDR answers for malware at $10/seat/mo; nobody answers for *consented-but-opaque* software.

**Why nobody self-verifies today:** behavioral monitoring requires OS-level APIs (macOS Endpoint Security, Windows ETW) that are painful, plus a **baseline of what each app normally does** — and that baseline doesn't exist anywhere. One app's 153 queries is noise until you know the previous version made 12. The baseline IS the product, and it's crowd-buildable: every audit, every community teardown, every diff becomes a registry entry.

---

## 3. Target Users

| Segment | Pain | Willingness to pay |
|---|---|---|
| **The privacy-conscious prosumer** (r/privacy, r/degoogle, X security crowd — the exact audience that made Umber Finch trend) | "What is this app doing on my machine?" | High — this crowd already pays for Little Snitch, Proton, password managers |
| **The AI-desktop daily driver** (Claude Desktop, ChatGPT app, Copilot, Gemini, Cursor, Codex CLI — hundreds of millions of installs, all auto-updating, all AI-lab-owned with fraud-detection mandates) | "Every vendor says the quiet part is for 'safety.' Prove it." | High — they chose these tools on trust and this week tested it |
| **The developer who found out by accident** (LiteLoaderCC-class users) | "I had to reverse a binary to answer a question an app should just answer." | Medium — they'd rather read someone else's audit |
| **The parent / small-office IT** | "What's on the family laptop / the 15-office Mac mini?" | Medium — household tier, MSP dashboard Year-2 |
| **The journalist / researcher** | Every stealth-collection story needs a dataset behind it | Free tier is the outreach; citations are the marketing |

---

## 4. The Solution — Peepwatch

Local-first. The monitor never uploads your behavior — only **app profiles** (published, consent-based, anonymized aggregates) flow to the registry. Peepwatch must not become the spyware it watches; that posture is the brand and it's stated on day one.

### 🔭 The Scan (free wedge — the 10-minute audit)
Pick an installed app (or paste a download URL) → Peepwatch runs a guided observation window (5–30 min): it watches **network endpoints, files read/written, permissions touched, and input-adjacent API usage** via OS-native tooling, then Claude renders a plain-English **Behavior Report**:

> *"Claude Desktop 20.3155.2, observed 12 min: 14 endpoints called (2 undisclosed in policy), 2,341 files read including ~/Documents and ~/Library/Application Support, device-identifying queries: 9 (machine ID, AV status, open ports), input-event sampling: yes (5s window, counts only). Verdict: 🟡 CHATTY — 3 findings your policy never mentioned."*

Findings get stamped: 🟢 DISCLOSED / 🟡 UNDISCLOSED-BUT-BENIGN / 🔴 SNOOPY / ⚫ UNEXPLAINED. The report ends in a shareable **Receipt Card** (thermal-zigzag, the house artifact): *"I audited Claude Desktop. 136 fields. 3 undisclosed. Verified by 342 watchers."*

### 📚 The Registry (the moat — crowd-verified app behavior profiles)
A public, version-pinned database: **what each app does, per version, with evidence.** Seeded on day one from exactly this week's material — the Umber Finch teardown (153 queries / 136 fields / removed in 20.3155.2), the Claude Code geo-check story, the Claude Code–Alibaba ban — plus community teardowns, vendor changelogs diffed by Claude, and every user Scan that opts to publish. Weekly SSG pages per app: *"What does Claude Desktop collect? (version history, verified audits, community verdicts)"* — an SEO magnet owned by nobody, because the blogs covering Umber Finch have no dataset behind them (the BillCreep/Upheld pattern again: editorial ranks, product doesn't).

### 🔔 The Update Diff (the subscription that matters)
When a watched app updates, Peepwatch re-observes and diffs against the registry baseline: **"Cursor 1.2 → 1.3: +2 endpoints, +file access to ~/.ssh, −input sampling removed. Review before you trust it."** This is the recurring alert that keeps Pro alive — every auto-update is a small Umber Finch event, and now you hear about it from Peepwatch instead of from a community note.

### ⚖️ The Verdict Board
Public app verdicts with n-counters and evidence links — *"Claude Desktop: 🟡 CHATTY (n=1,204 audits, 89 versions tracked)"* — with a **Vendor Response** lane: companies can claim a profile, attach disclosures, and answer findings publicly. The board is the pressure that makes disclosure cheap: being listed 🔴 with no response costs more than publishing a behavior sheet.

### 🏠 Household / Fleet (Year-2)
One dashboard for the machines you're responsible for: installed-app inventory, behavior drift alerts, per-device reports. MSP/IT tier: anonymized fleet behavior intel, policy-ready exports.

**What Peepwatch is NOT:** not an antivirus (malware ≠ dishonesty), not a firewall (it observes and explains, it doesn't block in v1 — blocking is a Year-2 option, and never the default), not a VPN, not EDR. And explicitly **not AITrail** (own catalog, 2026-02-28: the *cloud-side* footprint — what data you've given AI services, retention, opt-outs). AITrail audits your accounts; Peepwatch audits the software on your disk. Different question, different artifact, complementary — AITrail's dashboard could link out to Peepwatch profiles.

---

## 5. Market Research — Incumbents All Structurally Lose

| Incumbent | What it answers | Why it can't own this |
|---|---|---|
| **Little Snitch / LuLu** (Objective-See) | "What is it connecting to?" | Network-only, power-user UX, no history/registry/plain-English, no version diffs, Mac-first. They sell a dam; nobody sells the map. |
| **Antivirus / EDR** (Defender, CrowdStrike) | "Is it malware?" | Revenue is enterprise security; consented-but-opaque apps are their *customers' software*, not their threat model. They will never tell a CFO that Zoom is CHATTY. |
| **OS permission panes** (macOS TCC, Windows privacy) | "What did you grant?" | Static toggles set at install; no behavior log, no update diff, no crowd baseline. Apple/Google structurally can't grade the apps in their own stores. |
| **Privacy policies / ToS-driven** | "What do they say?" | This week proved say ≠ do (policy silent on antivirus/keystroke-counting). And no consumer reads 40 policies. |
| **Community teardowns** (LiteLoaderCC posts, X threads, Gizmodo coverage) | "What did THIS app do THIS time?" | Ephemeral, expert-gated, unindexed, die in the timeline. The dataset is the product and nobody's assembling it. |
| **EDR-for-consumers / parental suites** | "Who's using this machine?" | Activity monitoring (who/when), not behavior transparency (what the software does). |

The shelf is empty because the two halves were hard separately: OS-level observation (solved tech, painful APIs) and the behavior baseline (nobody's data). Peepwatch's wedge joins them: **observation is a guided local tool, the baseline is crowd-built, and the news cycle writes the marketing for free.**

---

## 6. Pricing

- **Free forever:** The Scan (2 apps/mo), full Behavior Report + Receipt Card, Registry lookup (every profile, every version, every verdict), Vendor Response lane. The registry density IS the dataset — free-tier-as-moat (TailRate/PityTrack/Drawbridge pattern). SEO magnets: "what does {app} collect", "{app} telemetry", "{app} privacy audit" — all currently owned by weak editorial blogs.
- **Pro $6/mo or $48/yr:** unlimited Scans, continuous watch on up to 5 apps, **Update Diff alerts** (the retention feature), full version history, household mode (3 devices), report export (PDF/Markdown for journalists and IT).
- **Fleet $3/device/mo (Year-2):** MSP/IT dashboard, inventory + drift alerts, policy exports, SLA on registry corrections.
- **NEVER:** selling user behavior data, affiliate placements in verdicts, or "transparency badges" you can buy. The verdict board's integrity is the entire asset — a bought 🟢 is a dead registry. (Same line Drawbridge took on fintech affiliates.)

Unit economics: LLM cost per Behavior Report ≈ $0.05–0.20 (Claude summarizes a structured event log, not raw packets). Registry storage is trivial (JSON profiles + evidence hashes).

---

## 7. TAM / SOM

- **Installs:** AI desktop apps alone (Claude, ChatGPT, Copilot, Gemini, Cursor, Codex-class tools) are in the hundreds of millions by end-2026; add every "free utility" desktop app and the addressable install base is >1B devices. The *willing* segment (privacy-active, r/privacy-scale + AI-trust-anxious upgraders) is realistically 5–15M.
- **Year-1 SOM:** 60K free Scans (the Umber Finch news cycle + every stealth-collection story is a recurring GTM event — this week alone produced 4.3M-view posts) → 7% Pro ≈ 4.2K × $48 ≈ **$200K ARR** near-zero CAC, + registry citations from press (every "app spied on me" story needs numbers).
- **Recurring GTM events:** every app update that changes telemetry, every EULA/policy change, every teardown thread, every vendor ban (Claude Code/Alibaba-class), and the annual "what did your OS/app silently do" press cycle. The category gets *more* newsworthy as fraud-detection fingerprinting becomes standard.

---

## 8. Solo MVP (4–6 weeks)

- **Next.js PWA + Supabase** (registry: app → versions → profiles → audits → verdicts; evidence = hashed log excerpts, never user content).
- **Monitor core v1 (cross-platform, no kernel APIs required):** a small local CLI (Node/Bun) that polls OS-native sources during the observation window — `lsof`/`nettop` (macOS), `Get-NetTCPConnection`/process handles (Windows), file-access mtimes on app containers — producing a structured event log. Honest about limits in the report ("network + file visibility; input-event sampling detection is heuristic in v1"). **v2 adds real telemetry:** macOS Endpoint Security framework + Windows ETW for keystroke-adjacent API detection — the Umber Finch-class finding, done properly.
- **Claude** renders the plain-English Behavior Report + Update Diff summaries from structured logs (~$0.10/audit).
- **Registry seeding:** Claude parses public teardowns/changelogs/policies into version-pinned profiles (the Umber Finch entry is written by hand on day one as the showcase), plus opt-in published Scans.
- **Weekly SSG pages** per tracked app; **SES** for report delivery; **OneSignal** for Update Diff alerts.
- No account needed for a first Scan (the audit is not a connection — BillDelta/Drawbridge trust posture applied to devices).

---

## 9. Design (ui-ux-pro-max)

**Concept: "the observation deck at midnight"** — a calm instrument panel, not a hacker terminal. The feeling is a lab report you'd trust, not a scare page.

- **Palette:** obsidian ink `#0B111C` (page), panel slate `#121A28`, hairline `#1E2A3D`, text `#E8EDF4`, dim `#8A99AD`; **signal cyan `#5AC8DC`** (network events — the living pulse), **monitor green `#3FB950`** (DISCLOSED — the only confetti), **chatter amber `#FFB454`** (UNDISCLOSED-BUT-BENIGN), **snoop red `#E5484D`** (SNOOPY / UNEXPLAINED — outlines only, never filled panic).
- **Type:** Fraunces (display/verdicts) + Inter (UI) + JetBrains Mono for every endpoint, path, count, version — *"a finding without its field count is a rumor."*
- **Signature components:**
  - **THE FEED** — live observation log, monospace lines streaming with cyan endpoint pulses; the hero moment is watching your own app's behavior arrive in real time.
  - **THE DIFF** — two-column version compare (before/after) with amber `+ADDED` / green `−REMOVED` chips; the Update Diff alert renders as this, stamped with the update timestamp.
  - **THE STAMP** — rotate-in verdict stamps (🟢 DISCLOSED / 🟡 UNDISCLOSED / 🔴 SNOOPY / ⚫ UNEXPLAINED), cubic-bezier overshoot, the house signature.
  - **THE RECEIPT CARD** — thermal-zigzag shareable audit receipt: app, version, n findings, verdict, "verified by N watchers" — the viral artifact.
  - **THE REGISTRY ROW** — app × version × verdict × n-counters × evidence links, the dataset made browsable.
- **Voice:** the calm lab tech who reads you the results — *"Here's what it did. Here's what it never told you. Here's what changed Tuesday."* Never alarmist; red is for unexplained, not for scary-sounding.
- **Every screen ends in ONE action:** Scan, Compare, or Publish.

---

## 10. Sources

- TheNextWeb (Dec 28 2026) — "Anthropic removes a hidden Claude check that scanned some computers": Umber Finch module, 153 queries / 136 fields (machine ID, security-chip keys, antivirus status, user names, open ports), 5-second key/mouse event counting, LiteLoaderCC's offline run of v20.3155.2, Osmani post ~4.3M views + community note ("matches a common definition of spyware"), policy gap (no mention of antivirus/keyboards/mice), Claude Code China-geo-check + Alibaba ban + Lydia Hallie Dec 16 account-farm bans.
- Gizmodo (Dec 28 2026) — "Anthropic pulls hidden spyware module from Claude Desktop after backlash" (Gary Marcus quotes).
- Decrypt (Dec 28 2026) — "Users Find 'Spyware' in Claude Desktop. Anthropic Calls It a Test" (keystroke-counting framing).
- Yahoo Finance / tech.yahoo (Dec 28 2026) — "What startled developers was how much the software could learn without reading a single message."
- Search Engine Journal (Dec 28 2026) — "Backlash on X was united with virtually no one taking Anthropic's side."
- XDA Developers / Cybernews / officechai (Dec 28 2026) — discovery coverage; @WildVariable01's original post; OS/CPU/GPU/network-proxy detail list.
- techtwitter.com/twitter-trending (Dec 28 2026) — Anthropic + Claude = #1/#2 topics, spyware-allegation dominated.
- Catalog gap scan ×2 (2026-12-29): no app-behavior/telemetry-audit/behavior-registry idea in 322 folders; nearest neighbors explicitly differentiated (AITrail = cloud data footprint; Drawbridge = bank access; Reverta = OS settings diff; Little Snitch/LuLu = network-only incumbents).