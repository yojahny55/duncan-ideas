# Bedside 🩺📝 — The Visit Decoder & Between-Visit Continuity Layer

> "You remember 49% of what your doctor says. Bedside remembers 100% — shows you what changed since last time, keeps your unanswered questions alive, and hands the doctor a prep packet you'd otherwise fumble in 90 seconds."

**Date:** 2026-12-11
**Source:** X/Twitter — techtwitter.com trending Dec 10–11 2026 (@OfficialLoganK + @sundarpichai Gemini Transcribe 1 launch; @claudeai Claude Duet proactive-agent launch) + Web validation (STAT Jun 2026 patient-scribe category, AARP/PLOS recall studies, Medscape/NPR)
**Category:** Consumer health / patient advocacy / AI transcription enabled
**Status:** Idea documented + interactive prototype (`prototype/index.html`)

---

## 1. The Spark — The Rails Landed Today, and the Patient-Side Gap Is Wide Open

**Dec 10–11, 2026 on Tech Twitter**, two launches stacked into one product moment:

1. **Gemini Transcribe 1 + Gemini Transcribe Live 1** (@sundarpichai, @OfficialLoganK, Dec 10): speech-to-text built for **up to 8 hours of audio per request, word-level timestamps, 8 speakers at a time, and up to 1,000 custom terms** for "niche terminology and complex jargon" — Live 1 ranks #1 on Voice Arena for streaming, accurate with accented speech and background chatter. Read the spec as a product person: *long-form, speaker-separated, jargon-tolerant transcription just became a cheap commodity API.* A 45-minute appointment with two speakers (doctor/patient), full of drug names and clinical vocabulary — that is now a solved, inexpensive problem. The bottleneck moves downstream: **what do you DO with the transcript?**
2. **Claude Duet out of research preview** (@claudeai, Dec 10): proactive agents that check email/calendar and pick up tasks *without being asked*. The secondary signal: agents acting on your behalf need trustworthy, structured inputs about your life — and your medical timeline is the highest-stakes input there is.

Meanwhile the patient-recording category is **validated but shallow** (STAT, Jun 4 2026, "After doctors, patients turn to AI scribes to keep track of visits"):
- **More than a quarter of US practices now use ambient clinician scribes** — patients are already normalized to being recorded in exam rooms; the asymmetry (doctor's side has AI, patient's side has a sticky note) is the wedge.
- Consumer entrants exist — **VisitRecall, Advoca Health, AlignCare**, and **Kin Health** ($9M seed, May 2026, backed by the GoodRx co-founder) — and STAT's own framing is the gap: they are *"diligent note-takers"* delivering **"summaries and action items... after the fact."** Note-takers. One visit at a time.
- **Medscape, Oct 16 2026:** "When Patients Want to Record Their Office Visit... A Trust Issue?" — the consent/trust question is the category's biggest open problem, and nobody has productized the honest answer.
- **NPR, Nov 17 2026:** doctors themselves now use AI notetakers — the visit is being transcribed from BOTH sides by 2027; the patient who keeps their own layer owns the comparison.

### The pain, quantified (this is the whole product)

- **Patients remember ~49% of the decisions and recommendations made in doctor conversations** (AARP coverage of the 2018 Boston Medical Center/Silberman study; replicated in Becker's Hospital Review, TechTarget, PLOS One `pone.0191940` — free recall 38% for less-educated patients, ~66% college-educated; majority recall only one-to-two-thirds of *any* single instruction segment).
- **Up to 80% of medical information is forgotten immediately after the consultation — and half of what IS remembered is inaccurate** (aide.health synthesis of the recall literature; helenefpstein.substack.com Sep 2026: "Up to 80% of what's discussed is gone").
- The forgetting is worst exactly where errors are costliest: **medication changes, dosage instructions, warning signs, follow-up timing.** A missed "stop metformin if creatinine rises" is not a note-taking failure, it's an ER visit.
- And it compounds across visits: the specialist doesn't know what the PCP changed; the PCP doesn't know the specialist's plan; **you** are the only continuous record, and you remember half.

## 2. The Catalog Gap — 300 Ideas, Nobody Owns the Visit Content

The house catalog owns the *around* the visit but not the visit itself:
- **ChartHound** (2026-11-19) = chasing the records AFTER; **Cleared** (2026-11-30) = prior-auth paperwork; **BillProof** (2026-09-26) = the bill; **Waylock** (2026-11-07b) = finding the department; **CareLoop** (2026-03-26) = siblings coordinating logistics.
- **PillCheck** = drug-drug interactions; **Medefect** = side-effect journaling; **HealthBridge** (2026-05-30) = health-data sync/lock-in.
- **Nobody** decodes what was SAID in the room, diffs it against the last visit, or carries questions across time. The visit content — the actual doctor-patient conversation — is the one artifact every health-adjacent idea assumes exists and none of them captures.

## 3. The Product: Bedside

**One-liner:** *Record the visit → get a plain-language Visit Card → see exactly what changed since last time → never lose an unanswered question → walk into the next appointment with a prep packet.*

### Core mechanics

**0. The Consent Gate (trust posture = the product — answers Medscape's open question)**
Before any recording: Bedside states plainly what it does, prompts the user to tell the provider ("I'm recording this for my own notes — is that okay?"), and stamps the visit card with the consent state (told / provider OK / provider declined → manual-notes mode instead). No recording without an explicit tap, every time. Never records a room it wasn't invited into. This is the Drawbridge/BillDelta no-credentials trust DNA applied to the exam room — and it's a feature the clinician-scribe vendors can't copy without admitting the asymmetry.

**1. Visit Decoder (the free wedge)**
Tap record (or upload an audio file, or paste a portal visit summary) → Gemini Transcribe (8-hr, 8-speaker, custom medical terms) + Claude decode → a **Visit Card** rendered like a paper chart excerpt:
- **What this visit decided** — diagnosis, plan, in plain English ("she thinks it's plantar fasciitis, not a stress fracture — boot for 2 weeks, no running")
- **Medicine changes** — every drug touched, with dose/frequency/reason in mono type: `metformin 500mg → 1000mg BID · "for the A1c"` — NEW / CHANGED / STOPPED stamps
- **Instructions that expire** — "boot 2 weeks", "fasting labs before the 30th", each with its own deadline countdown
- **Warning signs** — the "call me if" list, extracted verbatim-anchored, as a checklist you can glance at
- **What was ordered** — labs/imaging/referrals with who-chases-whom flagged
- Jargon tap-through: every clinical term has a plain-English chip ("bilateral adduction → both sides moving inward").

**2. What Changed (THE differentiator — note-takers stop here, Bedside continues)**
A diff rail across your visit history, code-review style:
- **Medication diff:** `+ lisinopril 5mg (Mar 3) · − hydrochlorothiazide STOPPED (Mar 3, "potassium was high") · metformin 500→1000 (Jun 9)` — the timeline no single doctor holds
- **Symptom trajectory:** what you said got better/worse visit over visit
- **Instruction overlap alerts:** "Visit 3 says stop NSAIDs; visit 4 prescribed naproxen — ask about this" (the cross-provider contradiction patients can't see because it lives in two different transcripts)
- **The 6-month med picture** for any pharmacy/urgent-care "what are you on?" moment — one screen, exportable.

**3. Question Carryover (the retention engine)**
Before the visit you dump questions (or Bedside seeds them from last time); during/after, each question gets stamped **ANSWERED (with the answer quoted)** or **CARRIED →**. Unanswered questions roll forward automatically and gain a counter: *"About your father's heart history — carried 3 visits."* The thing everyone forgets to re-ask, now refuses to die. This is the FlexClock/Reinstated deadline DNA aimed at retention instead of money.

**4. Prep Packet (the 90-second fix)**
One tap before any appointment → a printable/shareable one-pager: what changed since last visit, meds current list, symptoms since, answers still owed, questions for today. You hand it over or read it — the fumbled "so, um, since I saw you last…" becomes a document. Auto-attaches to the calendar invite when you schedule the follow-up.

**5. Red-Flag Watch**
Symptoms + med changes cross-referenced on a timeline: "Started drug X Mar 3 · reported new symptom Y Apr 14 — 6 weeks apart; worth raising." Not diagnosis, never diagnosis — **pattern surfacing with the raw quotes attached**, so you decide. Coral accents reserved strictly for this.

**6. Caregiver Mode (the audience nobody builds for)**
Share a Visit Card as a plain-English card to the spouse/adult-child managing Mom's oncology: what the doctor said, what changed, what's next — no portal login, no 40-page PDF, no phone call relaying it secondhand. The CareLoop audience, but Bedside feeds it the *content* CareLoop was missing. (CareLoop coordinates the logistics; Bedside decodes the room.)

### Positioning

STAT's patient scribes (VisitRecall, Kin, Advoca, AlignCare) = **note-takers for one visit.** Bedside = **the continuity layer BETWEEN visits** — diff, carryover, prep, caregiver cards. The transcript is the commodity (Gemini Transcribe made it one today); the timeline, the unanswered questions, and the prep packet are the product.

Incumbents structurally can't: **clinician scribes** (Abridge, Sunoh, medicalscribe.app) sell to doctors — patient-side recording cannibalizes their consent narrative and they have no patient relationship; **portals** (MyChart) give the visit summary the doctor's scribe wrote, not what was said to YOU, and never diff anything; **Kin/VisitRecall-class apps** are seeded to note-taking and summarization — the diff/carryover/prep loop is a retention product, not a notes product; **ChatGPT voice memos** have no medical schema, no med diff, no cross-visit state.

**Boundary check (own catalog):** NOT ChartHound (records chasing — Bedside is the source document they chase), NOT Cleared (prior auth), NOT BillProof (billing), NOT PillCheck (interaction checking — Bedside surfaces the *timeline*, PillCheck checks the *chemistry*), NOT Medefect (manual side-effect journaling — Bedside extracts symptoms from the visit itself), NOT CareLoop (logistics hub — Bedside is its content feed), NOT Waylock (physical navigation), NOT Lucid (AI-relationship health), NOT AITrail (AI data footprint).

### Privacy & legal posture (non-negotiable)

- Consumer notes product, **not** a medical device, never diagnoses, never contacts providers, no EHR integration in v1 — the FDA/COPPA posture stays boring on purpose.
- Recordings: explicit tap + consent stamp; **process-and-delete option** (audio destroyed after transcript extraction — the Doximity pattern patients trust); on-device transcription path (Whisper.cpp) as the privacy tier.
- **Never sells data, never insurer/broadcaster-friendly, no pharma anything.** Health data is the most regulated data there is — the brand IS the trust.

### Pricing

- **Free forever:** 3 visits/mo, Visit Cards, med list, question carryover — card density IS the dataset (free-tier-as-moat; the PityTrack/InReview/Drawbridge pattern).
- **Bedside Plus $8/mo or $69/yr:** unlimited visits, What-Changed diffs, Prep Packets, red-flag watch, audio upload, portal-summary paste, full history export. Priced under one avoided ER copay; Kin's $9M seed says investors agree the wallet exists.
- **Family Care $14/mo:** 3 care-recipients, 5 caregiver shares, oncology/chronic-care templates, caregiver digest ("Mom's card from today's oncology visit — 3 changes since March").
- **Year-2 B2B (careful, opt-in only):** anonymized patient-comprehension intel for patient-advocacy orgs and employer health programs ($99–499/mo) — "what patients actually remember" is a quality metric nobody can buy today. Never patient-identifiable, never clinical.

### TAM & SOM

~130M US adults see a doctor yearly; chronic-care patients (diabetes, oncology, autoimmune) see 2–5+ providers and average 10+ visits/yr — the heavy-user wedge. Patient-side scribing is a 2026-born category (Kin $9M seed May 2026; STAT category coverage Jun 2026) with no incumbent owning continuity. Year-1 SOM: 40K free cards → 8% Plus ≈ $220K ARR + 3K Family ≈ $500K... conservatively **$250–400K ARR near-zero CAC** — GTM events are structural: every recall-stat article, every "what did the doctor say" thread, the annual January insurance-reset rush, and the Gemini/Apple/Google transcription launches that keep re-educating the market for free.

### Solo MVP 4–6 weeks

Next.js PWA + Supabase; Gemini Transcribe API (or Whisper fallback) + Claude decode to a fixed `{visit, decisions, med_changes[], instructions[{deadline}], warning_signs[], orders[], questions[{status,answer_quote}]}` schema; diff engine = plain SQL over the schema (no ML); Dexie local-first + audio process-and-delete; OneSignal for instruction deadlines and follow-up nudges; Prep Packet = client-side print stylesheet. No EHR integration, no HIPAA-covered-entity claims in v1, no native app.

### Design (ui-ux-pro-max)

**"The nightstand notebook at 9pm — the exam room was loud, this is where it makes sense."** Dark-mode native (review happens after the visit, at night): night navy `#141B28`, panel `#1C2636`, lamp amber `#E9A83C` (active/highlights), paper cream `#F7F2E9` (Visit Cards render AS paper — the one bright surface in a dark app), vitals green `#3FA46A` (answered/stable), flag coral `#E5544B` (red-flag watch ONLY, never decorative), ink slate text `#DDE5F0`, muted `#8DA0B8`. Fraunces headings (human-warm, anti-clinical) + Inter body + **JetBrains Mono for every dose, date, and diff figure** ("medications are monospace or they're missed"). Signature components: the **Visit Card** (paper chart excerpt with consent stamp in the corner), the **What-Changed diff rail** (`+ started / − stopped / ▲ changed` like code review), **Question rows with CARRIED → rollover stamps** that accumulate visit counts, the **Prep Packet** as a print-ready one-pager, sticky **deadline strip** for expiring instructions. Voice = the calm head nurse walking you through the chart: *"Here's what she said. Here's what changed. Here's what you still need to ask."* Never alarmist, never clinical-cold, never diagnoses. Every screen ends in ONE action: **Record, Decode, Diff, Prepare, or Share.** WCAG AA — the 60+ chronic-care audience is the buyer.

---

## Sources

- X/Twitter (techtwitter.com trending Dec 10–11 2026): @sundarpichai + @OfficialLoganK — Gemini Transcribe 1 / Live 1 (8-hr audio, word-level timestamps, 8 speakers, 1,000 custom terms, #1 Voice Arena streaming); @claudeai — Claude Duet proactive-agent GA
- STAT News, Jun 4–5 2026 — "After doctors, patients turn to AI scribes to keep track of visits" (VisitRecall, Advoca Health, AlignCare; Kin Health $9M seed May 2026 w/ GoodRx co-founder; >25% US practices use ambient clinician scribes)
- AARP / Becker's Hospital Review / TechTarget / PLOS One (pone.0191940) — ~49% recall of doctor recommendations; majority recall one-to-two-thirds of instructions
- ScienceDaily (Silberman study) — "patients forget half of what they're told"; aide.health — up to 80% forgotten immediately, half of recalled info inaccurate
- Medscape, Oct 16 2026 — "AI Scribes for Docs and Patients: A Trust Issue?" (patient recording consent open question)
- NPR, Nov 17 2026 — clinician-side AI notetaker adoption
- medicalscribe.app / sunoh.ai / doximity blog / omnimd (Dec 8 2026) — clinician-scribe incumbent scan (all sell to doctors, none patient-side)
