# Remnant 👻 — The Reddit Cutoff Archive Copilot

> "January 12 is when removal starts. Remnant makes sure your community's history never has to end."

**Idea #327** · Source: Reddit / dev.to / NPR · 2027-01-02

---

## The Spark (Reddit + web, THIS WEEK)

Reddit is executing the slowest, most confusing platform kill in social media history, and this week the panic went mainstream:

- **Jan 12, 2027 (10 days away):** per Reddit's own timetable (r/redditdev, "Moving Data API Apps to the Developer Platform"), API access **starts closing** for any app or user that hasn't registered at developers.reddit.com or answered Reddit's outreach.
- **Oct 31, 2026:** new Data API access requests already stopped. No new registrations, no second chances.
- **March 2027:** Reddit halts public Data API access entirely — ~14,000 apps registered; the rest die (ppc.land, Oct 2026).
- **Dec 28, 2026 (dev.to):** "Reddit API Cutoff, Jan 12 2027: Moving PRAW Reads" — *"January 12, 2027 is when removal starts, not when everything stops. Apps and users that haven't registered or answered Reddit's outreach…"* Migration guides are now a genre of their own.
- **Jan 1, 2027 (NPR Planet Money):** "How Reddit, Shopify, and NPR are dealing with the death of the web" — AI assistants eat the click-through; platforms lock content down; the open, linkable web is crumbling. Reddit is simultaneously the last big human forum AND busy turning into a walled garden.

The compounding problem: **third-party archives are already dead.** Pushshift died in 2024. Reveddit and friends depend on exactly the API access that's being revoked. When a subreddit gets banned, goes private, or a key thread gets mass-deleted, the community's history evaporates — with no moderator-side export path that survives the cutoff. Mods, researchers, journalists, and long-time users all just watched their tooling get rug-pulled, and this week's threads are full of "what do we save, and how?"

## Problem Statement

Starting Jan 12, 2027, unregistered apps lose Reddit API access, and the public Data API shuts down entirely in March 2027. Consequences:

1. **Community history becomes un-archivable by the community itself.** Mods have no first-class, quota-respecting way to snapshot their own subreddit's posts/comments/mod-log continuously. Existing archivers are third-party apps — precisely the category being deleted.
2. **Deletions and edits are silent.** A removed post or edited comment leaves no trace. Without continuous snapshots, you only learn content vanished after it's gone (the "ghost" problem).
3. **Researchers and journalists lose their corpus.** Longitudinal studies, OSINT, and reporting rely on Reddit data that's about to become inaccessible except through expensive enterprise deals.
4. **Dead-thread links rot.** "Look at this thread" links become 404s or private-shadowban voids; citation infrastructure (permastable links, Wayback-style archives) has no Reddit-native equivalent.
5. **The window is 10 days wide.** Registered apps keep quota'd access — but only registered ones. Communities that don't start exporting NOW lose data they can never get back.

## Solution

**Remnant** = a community-first archive copilot. Mods connect their subreddit via an *officially registered* Reddit OAuth app (survives the cutoff with quota'd access), and Remnant quietly does the preservation work forever:

### 1. SNAPSHOT — continuous mirrors
Scheduled pulls (hourly/daily) of posts, comments, and mod actions via the official Data API within quota. Every pull is a versioned snapshot — edits and deletions are *captured as diffs before they happen*.

### 2. GHOST DETECT — the deletion radar
When content that existed in a prior snapshot disappears (deleted, removed, account-deleted, subreddit private/banned), Remnant flags it, keeps the last-known-good copy, and notifies mods. "17 comments and 3 posts vanished from r/X overnight" becomes a reportable, archivable event — not a silence.

### 3. EXPORT — self-contained, boring, forever
One click produces a static archive: normalized JSON + standalone HTML pages + a client-side full-text search index (Pagefind-style). Host it on S3/R2/IPFS/a thumb drive. No server, no subscription, no API required to *read* it. Cite-ready permalinks survive platform death.

### 4. RESEARCH KIT — for the corpus people
Anonymized exports (hashed account IDs, stripped PII), codebook-compatible CSVs, sampling tools, and an audit log of exactly what was collected and when — the reproducibility paperwork social scientists need and never get.

### 5. ALIVE LINKS — the rot stopper
Remnant maintains a redirect layer: dead Reddit threads resolve to their archived snapshot ("This thread was deleted on 2027-01-02 — view the Remnant archive copy"). Optional browser extension rewrites Reddit links to archived versions on demand.

## Target Users

- **Subreddit moderators (primary wedge).** They own the community, feel the cutoff panic in modmail, and have real budget/urgency. 100k+ active mod teams; mid-size subs (50k–2M members) are the sweet spot.
- **Social scientists & researchers.** Longitudinal studies, computational social science; currently dependent on dying infrastructure (Pushshift successors).
- **Journalists & OSINT researchers.** Evidence preservation has legal/ethical weight; "the thread was deleted" is a story.
- **Power users / subreddit alumni.** Communities that split, rebrand, or get banned want their history with them.
- **Libraries & archives (long tail).** iSchools actively collecting web/community archives;Remnant exports are deposit-ready.

## Tech Stack

- **Ingestion:** Node.js/TypeScript worker on Cloudflare Workers (cron triggers) + official Reddit Data API v3 via registered OAuth app; strict quota manager with exponential backoff (quota is the #1 ops risk post-cutoff).
- **Storage:** SQLite (Turso/libSQL edge replicas) for snapshot diffs; content-addressed blobs on S3/R2.
- **Ghost engine:** set-diff job per snapshot cycle (prior vs current ID sets) → deletion events → notification fan-out (email, Discord webhook, modmail digest).
- **Export pipeline:** JSON → static HTML generator + Pagefind search index → tarball to R2/IPFS; deterministic builds so archives verify.
- **Frontend:** SvelteKit dashboard (snapshot calendar, ghost feed, export builder) — plain static site works too.
- **Alive Links:** Cloudflare Worker redirect layer + KV map of dead-URL → archive-URL.
- **Billing:** Stripe. **Auth:** GitHub/Reddit OAuth.

## Monetization

| Tier | Price | What you get |
|---|---|---|
| **Free** | $0 | 1 community, manual snapshots, 90-day retention, watermarked exports |
| **Mod Pro** | $12/mo per community | Hourly snapshots, ghost detection + alerts, full-text search export, unlimited retention |
| **Research** | $49/mo | Anonymized exports, CSV/codebook kits, audit logs, sampling tools |
| **Team/Org** | $99/mo | Up to 10 communities, priority quota pool, Alive Links layer, SSO |
| **Self-hosted license** | $299/yr | The exporter runs on your infra; you bring the (registered) API credentials |

Wedge strategy: free tier for small subs → mod-profits-adjacent upsell as the Jan 12 deadline hits → research/J-school institutional deals in spring. The deadline IS the marketing: every "Reddit API cutoff" migration guide is a landing page opportunity.

## Risks

- **Quota dependency:** if Reddit throttles registered apps too, continuous snapshots degrade. Mitigation: daily-mode fallback, community-driven burst exports before known purge events.
- **ToS ambiguity:** self-archiving public content by mods is generally accepted practice, but legal review needed before Research tier scales.
- **Reddit countermeasures:** they could restrict mod-level exports. Mitigation: the tool is *officially registered* and low-volume; positioning is "preservation, not scraping."

---

*Generated 2027-01-02 by Duncan ⚔️ — source trend: Reddit Data API shutdown timeline (Jan 12 removals begin; March 2027 full halt) + NPR "death of the web" coverage.*
