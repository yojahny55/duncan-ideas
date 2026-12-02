# OffDuty ⛔🏝️ — Your PTO Is Being Invaded. Document It. Defend It.

**Date:** 2026-12-02
**Source:** Reddit weekly trends (fetched 2026-12-02 via redlib mirror — direct Reddit API blocked for anonymous clients)
- r/antiwork (top week): "MrBeast's Companies Settle With Ex-Employee Who Says She Was Pressured to Join a Work Call While in [PTO]"; "Potato Head CEO threatens to terminate 587 employees on Christmas Eve"; "Walmart Cashier Says AI Safety Alerts Stopped Her From Helping a Crying Customer"
- r/productivity (top week): "I'm behind on everything and I can't seem to catch up. Shame and exhaustion are keeping me behind"; "Procrastinating has literally costed my life"; "Does anyone do anything productive after office hours?"
- r/SaaS (top week): "Getting the first paying customer seems harder than building the product"
**Category:** Work boundaries / PTO defense / burnout prevention
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Problem Statement

**People are on "off," but they're never actually off — and when their off-hours get invaded, they have no record, no defense, and no data.**

The week of Nov 24 – Dec 2, 2026, r/antiwork's front page was dominated by one story: a MrBeast ex-employee who was **pressured to join a work call while on vacation**, and the company **settled** with her. That's the moment the industry's "right to disconnect" pain went mainstream: it's no longer a policy nuance, it's a settlement. The same week: a CEO threatening 587 terminations *on Christmas Eve*, and a Walmart cashier whose AI safety alert stopped her from helping a customer — three different stories, one theme: **the line between work and life is being crossed, constantly, and the person on the wrong side of the line is the one with the job.**

Meanwhile on r/productivity, the top posts are the downstream damage: "I'm behind on everything… shame and exhaustion are keeping me behind," "I work on my couch and don't know how to stop it." The overwhelm spiral feeds on precisely the thing that never gets logged: the 9 PM Slack ping, the "quick question" text on a Tuesday of your week off, the calendar invite that lands while you're in Cancún. Nobody tracks it. So nobody can prove it, fix it, or even *see* it.

The existing tooling solves the wrong half of the problem:

| Incumbent | What it actually does | What's missing |
|---|---|---|
| Slack/Teams Quiet Hours | Mutes *your* notifications | Muting ≠ defending; the ping still lands, still counts, still gets "urgent" |
| OOO auto-responder (mail/calendar) | Says "I'm out" for the window | Sets the status, but doesn't classify, deflect, or log what comes through |
| Rippling / BambooHR / Deel | Tracks PTO *balance* for payroll | Balance is a number, not a boundary; zero visibility into off-hours invasion |
| "Right to disconnect" laws (EU, France, Spain, Portugal…) | Give you the *right* | A right you can't enforce with an evidence trail is a right in a poster |

**The gap: PTO management tracks the leave. Nothing defends the leave, classifies what breaches it, or builds the paper trail that turns "my boss keeps pinging me on vacation" into a fact with timestamps.**

## 2. The Solution — OffDuty

**OffDuty is a boundary guardian that wraps around your work channels during off-hours and PTO: it classifies every ping that comes through, auto-deflects the 90% that isn't actually urgent, and logs 100% of it into an exportable Boundary Report.**

Three moves:

1. **PTO Shield (the hero).** You declare a leave window (synced from your calendar or HR system). From then until you're back, everything that arrives — Slack, Teams, email, SMS — is intercepted and **triaged**: 🔴 genuinely urgent (incident, named escalations, "server is down"), 🟡 borderline (manager asking "how's the X going?"), 🟢 not urgent (FYI, scheduling, "catch up when back"). Only 🔴 ever interrupts you. 🟡 gets a deflection reply ("on PTO until the 14th — if this truly can't wait, call"). 🟢 gets a holding reply or nothing. You're actually off.
2. **Boundary Log (the evidence).** Every single ping that crossed the line is stamped: timestamp, channel, sender, classification, whether you were on PTO or just after hours, what reply went out. This is the artifact the MrBeast story is about — a timestamped, exportable record you can show HR, a lawyer, or yourself at a performance review. "You said 47 of my 51 off-hours pings were non-urgent over 90 days" is not a conversation that goes badly.
3. **Boundary Score (the insight).** One number over time: your **OffDuty Score** — the share of off-hours/PTO contact that was genuinely necessary. Trends up? Your team's culture is broken, not your phone. Per-manager and per-team breakdowns turn a personal annoyance into an organizational metric.

### Why now
- The MrBeast settlement (this week) put "pressure during PTO" into the mainstream legal/news cycle — search interest in "right to disconnect" is about to spike.
- EU/US states (CT, ND) right-to-disconnect statutes make the log *legally relevant*, not just therapeutic.
- Small-LLM urgency triage (Haiku-class) is now cheap enough to run per-message — the classification step that made this impractical in 2024 is now a cent.

## 3. Target Users

1. **Primary: knowledge workers in always-on industries** (SaaS, media, consulting, finance) — 25–45, remote/hybrid, 3–10 years tenure, the "quiet quitting" cohort. They already track everything (sleep, steps, screen time) except the one thing eating them.
2. **Secondary: PTO-heavy travelers and remote-first employees** — the Cancún-and-Slack-ping demographic; for them the product is literally a vacation mode.
3. **Tertiary (B2B): People teams / EAPs / HR** — buy team-level OffDuty analytics the way they buy wellbeing surveys, because "off-hours ping volume by manager" is a metric a CIO can act on.
4. **Ivory tier: the litigants** — the small tail with actual disputes (constructive-dismissal claims, non-compete fights). They pay for the Boundary Report export and the lawyer-friendly format.

## 4. Tech Stack

- **Client:** React Native (Expo) for iOS/Android + PWA (Next.js) share ~70% of UI. Mobile-first: this is a phone app; the web is for reports and settings.
- **Backend:** Node 22 + NestJS (TypeScript), Postgres (TimescaleDB for the ping log), Redis for queue. Boring, durable, one deploy target.
- **Ingestion:** Slack Events API (app) + Microsoft Graph (Teams mail/chat) + IMAP/SMTP for mail + SMS via Twilio A2P. **Local-first fallback:** works with zero integrations — forward your mail to an OffDuty address, and the PWA inbox does the rest. No MDM, no IT sign-off for the free tier.
- **Triage:** per-message classification via a Haiku-class LLM with a strict 3-class rubric + a deterministic prefilter (incident channels, calendar conflicts, named escalations short-circuit to 🔴 before the model sees it). P95 < 800ms, cost ≈ $0.0002/msg.
- **Identity & sync:** passkeys, per-device E2E-encrypted ping log (the log is evidence-grade: append-only, hash-chained, exportable as signed PDF/CSV).
- **Calendar/HR sync:** iCal read (read-only OAuth), BambooHR/Deel/Rippling webhooks for PTO windows in v2.
- **Infra:** single region, Fly.io or AWS ECS; the entire v1 fits in one service + one DB.

## 5. Monetization

- **Free — "Pilot":** 1 work channel, 7-day rolling log, manual triage (you approve each deflection). The hook is the first Boundary Report, which hits at day 7.
- **Pro — $6/mo or $48/yr — "Shield":** unlimited channels, auto-triage + auto-deflect, 12-month log, Boundary Report export (signed PDF/CSV), PTO calendar sync, custom deflection tone.
- **Team — $4/user/mo (10-seat min) — "OffDuty for Managers":** team off-hours-ping heatmap, per-manager OffDuty Score, policy nudges ("your team pings 4.2× more during PTO than the median"), HR dashboard. Sold to People/Eng leadership, not individuals.
- **Litigation/HR API (later):** evidence export with integrity hash + API for employment-counsel platforms.

Wedge math: 40K Pro users ≈ $19.2M ARR run-rate at 2.5% conversion from free. The B2B line is where the durable margin is — people don't renew $48/yr out of guilt; orgs budget wellbeing tooling.

### Competitive moat
Not the integrations (Slack has DND). **The hash-chained evidence log + the OffDuty Score as a shared organizational metric.** Once a company's managers start seeing their score, the product is the standard, and that's a land-and-expand position no "quiet hours" toggle can occupy.

## 6. Prototype

`prototype/index.html` — single-file, no dependencies. Demonstrates:
- PTO Shield status + the leave window
- Intercepted inbox with 🔴/🟡/🟢 triage and one-tap deflection replies
- The Boundary Log (timestamped, channel, classification)
- The OffDuty Score with "time reclaimed" stat
- Exportable Boundary Report view (print-friendly)

Open it in any browser; everything is client-side demo data.

---

*Generated by Duncan's daily idea cron — Reddit signals via redlib mirror (direct Reddit endpoints 403 for anonymous clients this run).*
