# Stitchflow Knowledge Base — For Image Generation

**Source:** CEO Jay's blog-writer repo (https://github.com/srinivsn/blog-writer.git)
**Cloned to:** `blog-writer/` in this project
**Sync command:** `cd blog-writer && git pull` (run before bulk generation batches)
**Last synced:** February 25, 2026
**Parent document for content:** stitchflow-social (Jane's repo) — this is background context only

---

## CRITICAL: What To Use This For

Before generating any image, check this file for:
- Exact numbers (never estimate or round)
- Real app names with specific details
- Correct terminology (Jay's exact phrases)
- Real before/after metrics for specific use cases
- Which apps have no APIs (and why that matters)

---

## What Stitchflow Actually Is

**One-liner:** "Stitchflow makes IT teams and their workflows AI-native."

**Precise product description:** An MCP server with ~100 deep IT/identity integrations that uses AI to build fully automated IT workflows (offboarding, user access reviews, license management) running across every app — including apps without APIs.

**Three data channels:**
1. **~100 API integrations** — read + write capability (deep: 8 fields per app)
2. **Browser automation** — Chrome extension, local execution, handles apps without APIs
3. **CSV ingestion** — data-only for apps with no API and no automatable web UI

**All three feed one reconciled identity graph.**

**NOT:**
- NOT software you log in to
- NOT SaaS templates / one-size-fits-all
- NOT just faster (capability amplification, not productivity improvement)
- NOT a reporting tool ("We don't just tell you there's a gap. We close it.")
- NOT a dashboard product

---

## The 3 Core Use Cases

### 1. Offboarding

**The problem:** Employee departure triggers dozens of disconnected manual actions. Apps without APIs get skipped entirely. No audit trail. Compliance exposure.

**Stitchflow workflow:**
1. Trigger: Slack form, HRIS termination event, or Jira ticket
2. Branching logic: Different actions per exit type (voluntary FTE / involuntary FTE / contractor)
3. API actions: Deactivate Okta, suspend Google Workspace, archive to Vault, deprovision across connected apps
4. Browser automation: Lock/erase Kandji device, deactivate ChatGPT Enterprise, Navan, etc.
5. Human checkpoints: Manager confirmation for certain apps, exception flagging
6. Reports: Completeness report to Slack with per-app evidence

**Real before/after (exact numbers):**
- 7 steps → 1 (process steps)
- 2 hours per offboard → < 2 minutes
- 0 audit trail → full evidence per action
- Apps without APIs skipped → handled via browser automation
- ~$4,000/month license waste from stale accounts (Turing case) → immediate reclamation

**Customer: Turing (2,000-person engineering company)**
- 50-200 developer offboards per week
- Jira ticket detection (1-2 tickets/day, 5-25 users each)
- Before: 10-16 active IT hours/month
- After: < 2 minutes per batch
- ChatGPT Enterprise handled via local browser agent

**Customer: Fountain (200-person media company)**
- 4 core apps (Okta, Google Workspace, Kandji, Navan) + dozen downstream
- 3 exit types = 12 distinct action sets
- Navan deferred deactivation (30 days for benefits window)
- L1 helpdesk executes — no admin access needed
- Audit trail written to Jira

---

### 2. License Management

**The problem:** Unused licenses pile up invisibly. Manual cleanup is painful (3-4 hours/app/quarter) so it gets skipped. Renewals happen at same seat count. Waste compounds.

**Three categories:**
1. **Deactivated** — inactive in IdP but has active license
2. **Unknown** — account in app but no IDP match (contractors, shadow signups)
3. **Inactive** — active employee but no login in 90+ days

**Per-app rules with real economics (these are EXACT — do not change):**
- **Zoom ($13/seat)** → auto-remove. Drops to Basic, user self-recovers.
- **Adobe Creative Cloud ($55/seat)** → ask-first. Active Creative Cloud projects at risk.
- **ChatGPT Enterprise ($30/seat)** → ask-first. No API for usage data.
- **Calendly** → never remove event type owners. Breaks team scheduling.

**Real before/after:**
- 3-4 hours per app per quarter → 3 minutes active + 3-day automated Slack campaign
- Quarterly (often skipped) → continuous or any cadence
- No audit trail → full evidence with user responses recorded

**Customer: Rula (600-person telehealth company)**

Calendly cleanup alone:
- 198 total users analyzed
- 42 candidates (7 deactivated, 4 unknown, 31 inactive)
- 28 seats reclaimed
- **~$3,400 annual savings from this one app alone**

All 5 apps, first cycle:
- 62 unused seats total
- $910/month savings
- $10,900/year savings
- Zoom: 23 seats reclaimed (200→177), ~$300/mo
- ChatGPT: 11 seats reclaimed (500→489), ~$330/mo
- Calendly: 28 seats reclaimed (198→170), ~$280/mo
- IT team: 3 people
- Active IT time per quarter: < 3 minutes

---

### 3. User Access Reviews (UAR)

**The problem:** Quarterly SOC 2/ISO reviews require proving who has access to what across every app. Manually pulling CSVs from 20+ apps, cross-referencing, chasing decisions = 3 weeks. Apps without APIs get skipped.

**Four-category gap classification (exact terms):**
1. **Offboard miss (red/critical)** — deactivated in IdP but still active in app
2. **No IDP match (yellow)** — account in app, no corresponding identity
3. **Privilege escalation (orange)** — permission changed without approval (e.g., Viewer→Admin)
4. **Clean (green)** — matched, active, no gap

**Real before/after:**
- 3 people, 3 weeks → automated detection + 5-day reviewer window
- Manual spreadsheet cross-referencing → automatic four-category classification
- Email threads, low response rates → Slack DMs with one-click decisions
- Quarterly only → continuous monitoring between cycles

**Customer: Vercel (300-person developer tools, 150+ apps)**

Pilot scope (7 apps): Google Workspace, Slack, GitHub, Zoom, Freshservice, Kandji, Okta
- 35 gaps surfaced
- 22 accounts removed
- 8 confirmed appropriate (kept with documentation)
- 3 under investigation
- 2 escalated after no reviewer response

GitHub specifically:
- 312 total accounts
- 4 offboard misses
- 12 no-IDP-match accounts (SAML email format mismatch — automatically reconciled)

---

## Real Statistics (EXACT — Never Round or Estimate)

### Research Citations
- 95% of enterprise GenAI projects produce zero measurable financial return within 6 months (MIT Sloan, 2024)
- 42% of companies scrapped AI initiatives entirely in 2025 (up from 17% prior year)
- Average company runs 101 apps (Okta)
- AI adoption in IT jumped from 27% to 36% in just six months (McKinsey)

### SCIM Paywalling (721 apps examined)
- 301 apps (42%) have SCIM paywalled behind highest tier
- 411 apps (57%) have no SCIM at any price
- 9 apps (1%) have SCIM on base tier

### SCIM Pricing Markup (per 100 users — EXACT)
| App | Base | With SCIM | Markup | Annual premium |
|-----|------|-----------|--------|----------------|
| GitHub | $4/user/mo | $21/user/mo | 5.25x | +$20,400/yr |
| HubSpot | $800/mo | $3,200/mo | 4.0x | +$28,800/yr |
| Figma | $16/user/mo | $55/user/mo | 3.4x | +$46,800/yr |
| Dropbox | $12/user/mo | $36/user/mo | 3.0x | +$28,800/yr |
| Slack | $8.75/user/mo | $19/user/mo | 2.2x | +$12,300/yr |
| Salesforce | $80/user/mo | $165/user/mo | 2.1x | +$102,000/yr |

### Time Benchmarks (EXACT)
- Manual offboarding (15 apps): ~2 hours
- Annual offboarding hours (500-person company, 75 departures): 150 hours
- License cleanup per app per quarter: 3-4 hours
- SOC 2 access reviews per quarter: 3 people, 3 weeks
- Total annual IT ops hours (500-person company): 400+ hours

### With Stitchflow
- Offboarding per batch: < 2 minutes
- License cleanup active IT time: < 3 minutes + automated Slack campaign
- Access reviews: 5 days (vs. 3 weeks)
- Setup: < 1 week, ~2 hours of customer time

### Cost of Unautomated Apps
- Per unautomated app per year, 500-employee company: ~$12,000
  - $6K IT labor (101 hours/year)
  - $4K unused licenses
  - $2K compliance exposure
- Average unautomated apps per org: 16
- Average annual cost (16 apps): $192,000
- Worst case: 43 apps, 970-employee company = $1.34M/year exposure

### Pricing
- Setup: $10,000 (includes first fully automated workflow)
- Ongoing: $2,000 per 500 employees per month (floor: $2K)
- 1,000-person company year 1 ROI: $58K investment vs $58.9K license savings from 3 apps alone

---

## Real App Names & Specific Details

### Apps WITH APIs (deep integrations)
| App | Visual description | Key detail |
|-----|-------------------|------------|
| Okta | Blue circle logo | Primary identity provider, triggers deprovisioning |
| Google Workspace | Colorful G logo | Email/Drive suspension, archival to Vault, OU mapping |
| Slack | Colorful hashtag shape | Primary notification/report channel, DMs for approvals |
| Zoom | Blue video camera logo | $13/seat, auto-remove safe |
| GitHub | Octocat silhouette | SAML email mismatch issue, org removal |
| Kandji | Device management | Device lock/erase via browser automation |
| Jira | Blue "J" icon | Ticket detection, audit writebacks |
| Freshservice | Green logo | Help desk tool |

### Apps WITHOUT APIs (Browser Automation)
| App | Price | Problem | Rule |
|-----|-------|---------|------|
| Adobe Creative Cloud | $55/seat/mo | No usage API, no deprovisioning API | Ask-first — active projects at risk |
| ChatGPT Enterprise | $30/seat/mo | No public API for usage data | Ask-first — Playwright browser agent |
| Navan (Tripactions) | Unknown | No API | 30-day deferred deactivation (benefits window) |
| Figma | $15-75/user (tier) | No deprovisioning API | Check tier |
| Canva | $13/user/mo | No API | Browser automation |
| Miro | $8-16/user | No API | Browser automation |
| Calendly | Varies | No easy API | NEVER remove event type owners — breaks scheduling |
| Aircall | Varies | No API | Browser automation |

---

## Core Messaging (Jay's Exact Phrases)

**The canonical transformation line:**
"AI doesn't just speed up the process. It replaces a fragile, multi-step, multi-tool, multi-human process that depends on memory with a complete flow that handles every app, routes every exception, and delivers proof it was done. That's not an improvement. That's a different thing entirely."

**The context argument:**
"You have context that AI doesn't have... AI + your context = 10x."

**What "amplification" means:**
- NOT "productivity improvement"
- NOT "10x faster"
- "Capability amplification" — a different thing entirely
- Jay now says "10x" (not "2x-8x" which is outdated)

**The three-ingredient model:**
1. AI capable of doing anything on a computer
2. Your unique, deeply specific context (policies, edge cases, tribal knowledge)
3. Secure, maintained, auditable integrations across every app + identity graph
→ Remove any one and it breaks

**"Every app" vs "~100":**
- Buyer-facing: "every app, including apps without APIs"
- Technical/credibility: "~100 deep integrations"

**Never say:**
- "Log in to Stitchflow" (not a dashboard product)
- "Custom" or "bespoke" → say "built for your environment"
- "Training" → say "enablement" or "the skill stays with your team"
- "3x" or "2x-8x" → Jay now says "10x"
- "Faster" → "not faster, a different thing entirely"

---

## Compliance Buyer ICP

**Entry point:** Audit deadline, not AI urgency. The compliance lead needs to pass their next SOC 2, PCI-DSS, HIPAA, or ISO review — the deadline is non-negotiable.

**Key phrase (for image copy):**
"Your audit is in 8 weeks. Evidence across every app. Not just the ones connected to your IdP."

**Pain (exact):**
- Auditor asks: who reviewed this account, what did they see, what happened next? "It's in the spreadsheet somewhere" = a finding.
- Apps without APIs get skipped entirely. Auditor asks about every app, not just the ones with easy exports.
- Reviewer fatigue → "approved" rows nobody actually reviewed. Evidence trail reflects decisions nobody actually made.
- Between quarterly reviews, new gaps accumulate for months before anyone looks.

**The critical distinction:**
"We don't just tell you there's a gap. We close it and generate the evidence."
Used against Drata/Vanta objection: "They tell you there's a gap. We close it."

**Frameworks (tier 1 for messaging):**
- SOC 2 Type II — always include (universal B2B mid-market)
- SOX / ITGC — public/pre-IPO (public disclosure of weaknesses)
- HIPAA — healthcare-adjacent (breach-triggered enforcement)
- PCI-DSS v4.0 — payments (March 2025 mandatory, now covers system accounts)
- ISO 27001 — international/EU deals

**What real evidence looks like (vs. spreadsheet theater):**
- Every account classified: offboard miss (red), no-IDP-match (yellow), privilege escalation (orange), clean (green)
- Per-decision records: who reviewed, what they decided, why, what happened next
- Remediation executed and verified across every app, including apps without APIs
- Auditable trace from "flagged" → "decided" → "acted on" → "verified"

**Compliance-specific copy block (exact — from golden-messaging.md):**
> "Your next audit requires evidence that specific people made specific decisions about specific accounts, and that those decisions were executed and verified. Not a signed spreadsheet. Not bulk-approved rows. Per-decision records across every app, including the ones without APIs. AI builds the entire evidence workflow in days. SOC 2, ISO 27001, HIPAA, PCI-DSS, SOX. $10K setup. Less than a week."

---

## Identity Graph — Specific Technical Facts

**The problem it solves:**
"Jane Smith in BambooHR. jsmith@company.com in Okta. j.smith in GitHub. jane.smith in Salesforce." — 4 systems, 4 formats, 1 person. 1 in 5 identity records wrong = no one trusts the data.

**Specific matching problems (real, not generic):**
- GitHub SAML emails don't match IDP format
- Atlassian requires Guard for SCIM — without it, manual matching
- Slack Connect creates cross-org accounts that confuse deprovisioning
- Same accounts show up "unmatched" every quarter

**The key distinction:**
"Okta knows who is in Okta. Stitchflow knows who is in every app."

---

## What These Concepts Look Like Visually

**Offboarding:**
- Slack form → triggers → 47 apps all processing in parallel
- Completeness report sent back to Slack: per-app ✓ or ✗ with evidence
- NOT: a flow diagram with generic boxes

**License Management:**
- Slack DM to inactive user: "You haven't used [App] in 90 days. Do you still need it?"
- Response options: Keep / Remove
- App card showing $55/seat savings immediately visible

**Access Reviews:**
- Four-category gap view: red (offboard miss), yellow (no IDP match), orange (privilege escalation), green (clean)
- Slack DM to reviewer with Keep / Remove / Investigate buttons
- Evidence package: timestamps, per-decision audit trail

**Identity Graph:**
- Same person shown across 4 app records with different name formats
- Question marks on connecting lines → reconciled view after Stitchflow
- NOT: a node diagram with abstract circles

---

## Community Sentiment (Proof Source)

**File:** `blog-writer/5-proof/community-sentiment.md`
**Contents:** 84 verbatim Reddit (r/sysadmin, r/ITManagers, r/cybersecurity) and Hacker News quotes across 7 themes. Collected February 2026. All verifiable via source links.

**Use for image generation:**
- Copy validation: does image text sound like how IT pros actually talk (not vendor-speak)?
- Pull-quote sourcing: real IT admin language, real frustration, real urgency
- Hook testing: does the hook match what practitioners actually complain about?

**7 themes available:**

| Theme | Validates | Sharpest quote |
|-------|-----------|----------------|
| Offboarding chaos | Blogs 07, 10, 19 | "If I had a nickel for every job where IT was never informed a person left, I'd have nickel poisoning." |
| License waste | Blogs 11, 21 | "I learned we were paying for the ghosts of long-gone employees" |
| Access review pain | Blogs 12, 20 | "First week I started I had an auditor call me since an IT-audit was due. Never heard of it, had to power through." |
| SCIM/apps-without-APIs | Blogs 08, 14 | "I give you the SSO Wall of Shame: sso.tax" (1,019 upvotes) |
| AI in IT ops | Blogs 01, 02, 03, 09 | CEO mandates 10 agentic AI deployments/month. Top comment: "She doesn't know what AI is, let alone agentic AI." |
| Integration maintenance | Blogs 13, 16 | "Just found out we had 200+ shadow APIs after getting pwned." (1,801 upvotes) |
| Identity sprawl | Blog 18 | "Identity and access management is so radical on paper... It's like I'm trying to pick a lock in the dark." |

**Key meta-patterns for messaging:**
- HR is the universal bottleneck (offline in every theme — IT never gets notified)
- Excel is the default access review tool. Everyone knows it's broken. Nobody has a replacement.
- AI mandates come from above with no use cases defined ("10 agentic AI deployments per month")
- DIY scripts work for 5-10 apps then collapse when the person who wrote them leaves

---

## Sync Instructions

To get Jay's latest updates before a bulk generation session:

```bash
cd /Users/adithyan/Documents/claude_code/design-pipeline/blog-writer
git pull
```

Then re-read `5-proof/key-statistics.md` for any updated numbers before generating data-driven images.

---

*Last updated: February 25, 2026*
*Source: blog-writer/2-positioning/, blog-writer/3-pov/, blog-writer/5-proof/, blog-writer/1-product/*
