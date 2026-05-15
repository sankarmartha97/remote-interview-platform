# CodeCall — Investment Strategy & Fundable Product Roadmap

**Version:** 1.0  
**Date:** 2026-05-15  
**Author:** Sankar Martha  
**Purpose:** Define the product, technical, and business decisions that make CodeCall investable — from working demo to fundable startup

---

## The Core Thesis

> **CoderPad built a $100M company by putting a code editor next to a video call.  
> CodeCall will do it again — but AI-native, faster, and cheaper to adopt.**

The technical interview software market is real, large, and still early. Every engineering team hiring 5+ engineers/year needs this. Most still use a patchwork of Zoom + Google Docs + a terminal. The product pain is acute and the buyer is a VP of Engineering with a budget.

---

## Table of Contents

1. [Market Opportunity](#1-market-opportunity)
2. [Competitive Landscape](#2-competitive-landscape)
3. [Differentiation & Moat](#3-differentiation--moat)
4. [Business Model](#4-business-model)
5. [Product Stages — MVP to Series A](#5-product-stages--mvp-to-series-a)
6. [Architecture Evolution Plan](#6-architecture-evolution-plan)
7. [AI Feature Roadmap (The Real Moat)](#7-ai-feature-roadmap-the-real-moat)
8. [Database Strategy](#8-database-strategy)
9. [Metrics to Track From Day 1](#9-metrics-to-track-from-day-1)
10. [What NOT to Build](#10-what-not-to-build)
11. [Investment Milestones](#11-investment-milestones)
12. [Investor Pitch Talking Points](#12-investor-pitch-talking-points)
13. [Team & Execution Risk](#13-team--execution-risk)
14. [Build Order — Investment-Optimized](#14-build-order--investment-optimized)

---

## 1. Market Opportunity

### Total Addressable Market (TAM)

| Segment | Size | Source |
|---|---|---|
| Global technical hiring software market | ~$4.5B (2026) | Growing 14% YoY |
| Technical interview tools specifically | ~$800M | Subset of above |
| SMB + startup engineering teams (underserved) | ~$300M | Primary target |

### Why Now

- Remote-first hiring is permanent — in-person whiteboarding is gone
- AI code assistants (Copilot, Cursor) mean candidates need to be tested differently — real problems, conversation-based
- CoderPad ($100M raised), HackerRank (~$1B valuation), CodeSignal — all enterprise-heavy, overbuilt for SMB
- **The SMB gap is open.** A 10-person startup paying $500/month for CoderPad is massively over-served

### Target Customer

**Primary (Year 1–2):**
- Startups and SMBs with 10–200 employees
- Hiring 3–20 engineers per year
- Currently using: Zoom + Google Docs, or paying $200–500/month for CoderPad

**Secondary (Year 2–3):**
- Mid-market engineering teams (200–2000 employees)
- Wants: ATS integration, analytics, multi-interviewer, AI scoring

---

## 2. Competitive Landscape

| Product | Price | Key Weakness | CodeCall Advantage |
|---|---|---|---|
| CoderPad | $200–500/month | Overbuilt, pricey, no AI analysis | AI-native, 1/5 the price |
| HackerRank Interview | Custom (enterprise) | Requires candidate accounts | Zero friction — no signup |
| interviewing.io | By session fee | Marketplace model, not a tool | Own your hiring process |
| CodeSignal | Custom (enterprise) | Assessment focus, not live interview | Real conversation, real code |
| Google Meet + Docs | Free | No code editor, no execution | One unified tool |
| Zoom + CoderPad | $200–500/month | Two tools, context switch | Single URL |

### The Real Gap

**No product in this space is AI-native.** They all add AI as an afterthought bolt-on. CodeCall can be built with AI baked into the core interview loop from day one — not a feature, but the product.

---

## 3. Differentiation & Moat

### Layer 1 — Friction Elimination (Day 1)
- Zero signup to start a session
- One URL to share
- Works in browser, no install

**Why it matters to investors:** Lower friction = higher top-of-funnel. Viral sharing built-in (send a link, get a user).

### Layer 2 — AI Interview Intelligence (Months 3–6, The Real Moat)

This is what separates CodeCall from a "code editor with video":

| Feature | What it does | Why investors care |
|---|---|---|
| **AI Code Reviewer** | Real-time analysis: flags bugs, suggests alternatives, scores complexity | Reduces interviewer prep time; makes junior interviewers more effective |
| **Interview Scorecard Generator** | After session, AI auto-generates a structured scorecard from code + conversation transcript | Removes post-interview admin; creates shareable artifacts |
| **Question Suggester** | AI suggests follow-up questions based on what the candidate just wrote | Helps less experienced interviewers |
| **Candidate Code Playback** | Replay how the candidate built the solution (keypress-by-keypress) | Hiring committee can review without scheduling another call |
| **Anti-Plagiarism / Copy Detection** | Flags if code appears to be pasted from LeetCode solutions | Differentiator for enterprise |

### Layer 3 — Data Moat (Year 1–2)
Every session that passes through CodeCall generates structured data:
- What problems were asked
- How candidates approached them
- What the hiring outcome was (if integrated with ATS)
- Code quality signals

This dataset becomes proprietary. After 10,000 sessions, CodeCall's AI is trained on real interview data — no competitor can replicate that without years of sessions.

### Layer 4 — Platform Stickiness (Year 2–3)
- Question library with company-specific problems
- Candidate database (all people you interviewed in one place)
- ATS integrations (Greenhouse, Lever, Ashby)
- Hiring team analytics (which interviewers are most effective?)

Once a team stores their questions and candidate history in CodeCall, switching cost becomes very high.

---

## 4. Business Model

### Pricing Tiers

| Tier | Price | Who | Limits | Key Features |
|---|---|---|---|---|
| **Free** | $0/month | Individual, side-project | 5 sessions/month, no history | Core interview, code editor, video |
| **Pro** | $29/month per seat | Startups, individual recruiters | Unlimited sessions | + Session history, AI scorecard, playback |
| **Team** | $99/month (5 seats) | Engineering teams | Unlimited | + Analytics, question library, shared scorecards |
| **Enterprise** | Custom ($500–2000/month) | 200+ employee companies | Unlimited | + SSO, ATS integrations, admin dashboard, SLA |

### Revenue Model

**Primary:** Subscription SaaS (monthly/annual)  
**Secondary (Year 2):** Usage-based for code execution overages, API access for ATS integrations  
**Tertiary (Year 3):** Enterprise custom contracts, white-label

### Unit Economics Target

| Metric | Target |
|---|---|
| Free → Pro conversion | 8–12% |
| Pro → Team upgrade | 25% within 6 months |
| Monthly churn (Pro) | < 3% |
| CAC (content/PLG) | < $150 |
| LTV (Pro, 18-month avg) | ~$520 |
| LTV:CAC | > 3:1 |
| Gross margin | > 80% (SaaS baseline) |

### Go-to-Market Strategy

**Phase 1 — Product-Led Growth (PLG)**
- Free tier drives adoption through viral link sharing
- Every session invite is an acquisition channel (candidate sees CodeCall, becomes a user)
- SEO content: "how to conduct technical interviews", "technical interview tools"

**Phase 2 — Community + Content**
- Developer community (dev.to, Hacker News, Reddit r/cscareerquestions)
- "How I interviewed 50 engineers" case studies
- YouTube: "technical interview tips" targeting both sides of the table

**Phase 3 — Outbound (Year 2)**
- Target VP Engineering at Series A/B startups
- Referral program: existing users invite their team
- Partner with bootcamps and coding schools (candidate-side top of funnel)

---

## 5. Product Stages — MVP to Series A

### Stage 0 — Working Demo (Current)
**Goal:** Something functional to show  
**Timeline:** 3–4 days  
**What it has:** Video + code editor + code execution + chat  
**What it lacks:** Auth, persistence, AI, polish  
**Investor readiness:** 0% — it's a prototype

---

### Stage 1 — MVP v1 (Fundable Demo)
**Goal:** Something you can put in front of real users and get signal  
**Timeline:** 3–4 weeks from now  
**Target:** 50 real sessions from real companies  

**Must build:**
- [ ] Core interview experience (per PLAN_CODECALL.md + SPEC_CODECALL.md)
- [ ] Landing page with clear value prop + waitlist
- [ ] Session history page (requires auth + DB — Supabase)
- [ ] Basic auth (email/Google via Supabase Auth)
- [ ] Analytics tracking (PostHog — self-hosted or cloud)
- [ ] Session recording (keystroke replay, not video)
- [ ] One AI feature: post-session scorecard generator

**Success metric:** 50 sessions/month, 5 paying teams  
**Investor readiness:** 30% — "interesting idea with early signal"

---

### Stage 2 — Traction (Pre-Seed Ready, $250K–$500K)
**Goal:** Prove people will pay, prove retention  
**Timeline:** Months 2–5  
**Target:** $2,000–5,000 MRR, 20+ paying teams  

**Must build:**
- [ ] Question library (save and reuse problems)
- [ ] AI code review (real-time hints + post-session analysis)
- [ ] Team workspace (invite interviewers, share scorecards)
- [ ] Session playback (watch candidate code replay)
- [ ] Candidate database (all past candidates in one place)
- [ ] Referral program (viral invite mechanism)
- [ ] Mobile-responsive (candidates on laptops varies)

**Success metric:** $5K MRR, < 5% monthly churn, 3 companies with 3+ seats  
**Investor readiness:** 60% — "early traction, needs more data"

---

### Stage 3 — Product-Market Fit (Seed Ready, $1M–$3M)
**Goal:** Repeatable growth, clear ICP, strong retention  
**Timeline:** Months 6–12  
**Target:** $20K–50K MRR, 100+ paying teams  

**Must build:**
- [ ] ATS integrations (Greenhouse, Lever, Ashby)
- [ ] Anti-plagiarism detection (LeetCode solution matching)
- [ ] AI question suggestions (based on job description)
- [ ] Multi-interviewer panel support (3+ people in a room — requires SFU)
- [ ] Enterprise SSO (SAML/OIDC)
- [ ] Analytics dashboard for hiring managers
- [ ] Self-hosted / private cloud option (enterprise requirement)
- [ ] Public API for custom integrations

**Success metric:** $30K MRR, < 3% churn, NPS > 50, 3 enterprise contracts  
**Investor readiness:** 90% — "clear PMF, fundable at $3–5M pre-money"

---

### Stage 4 — Scale (Series A, $5M–$15M)
**Goal:** Accelerate what's working  
**Timeline:** Months 12–24  
**Target:** $200K MRR  

**Must build:**
- [ ] Automated async interview (candidate records themselves, AI evaluates)
- [ ] AI interview calibration (flag inconsistent interviewers)
- [ ] Candidate-side profile (share your past performance with future companies)
- [ ] Integration marketplace (Slack, JIRA, GitHub activity)
- [ ] Interview training module (train interviewers using AI feedback)
- [ ] White-label offering for coding bootcamps

---

## 6. Architecture Evolution Plan

The architecture must evolve as the product scales. Plan decisions now to avoid expensive rewrites later.

### Current (Demo)
```
React Client ←→ Node.js Socket.IO Server
                 (in-memory rooms only)
WebRTC P2P (STUN only)
Piston API (code execution)
No auth, no database
```

### Stage 1 — MVP v1 Architecture

```
React Client
  ├── Supabase Auth (email + Google OAuth)
  ├── Socket.IO Server (signaling + relay)
  ├── Supabase DB (sessions, users, messages, code snapshots)
  └── Piston API (code execution)
WebRTC P2P (+ Twilio TURN for cross-NAT)
PostHog (analytics)
```

**New packages needed:**
```bash
# Client
npm install @supabase/supabase-js
npm install posthog-js

# Server
npm install @supabase/supabase-js   # for session writes
```

**Why Supabase:**
- Postgres + Auth + Realtime + Storage in one dashboard
- Free tier handles 50K MAU
- 1 person can manage it — no DevOps needed
- Investors recognize it as a solid choice

### Stage 2 — Traction Architecture

```
React Client
  ├── Supabase Auth
  ├── Socket.IO Server (+ Redis adapter for multi-instance)
  ├── Supabase DB
  ├── Keystroke recorder (stores code events for playback)
  ├── Claude API (AI scorecard, code review)
  └── Piston API
WebRTC P2P + Twilio TURN
Deployed: Railway (server) + Vercel (client)
```

**Why Redis:**
- Socket.IO rooms break across multiple server instances without Redis adapter
- Needed before any horizontal scaling

### Stage 3 — Scale Architecture

```
React Client
  ├── Supabase Auth
  ├── Socket.IO Server cluster (Redis adapter, auto-scale)
  ├── LiveKit / mediasoup SFU (replaces P2P for 3+ person rooms)
  ├── Supabase DB (+ read replicas)
  ├── Claude API (AI features)
  ├── Background job queue (Bull/BullMQ) for async AI processing
  └── Self-hosted Piston (own execution cluster)
CDN: Cloudflare
Monitoring: Sentry + Datadog
```

**SFU Decision (important):** WebRTC P2P works for 1:1 only. 3+ person panel interviews require a media server (SFU). **LiveKit** is open-source, self-hostable, and has a managed cloud option. Plan the switch to happen at Stage 3 before it becomes urgent.

---

## 7. AI Feature Roadmap (The Real Moat)

This is the section that makes CodeCall fundable in 2026. Every investor will ask "what's the AI angle?"

### AI Feature 1 — Post-Session Scorecard (Build at Stage 1)

**What:** After session ends, Claude analyzes the full code history + chat transcript → generates a structured hiring scorecard automatically.

**Output format:**
```
Candidate: [name]
Problem: Two Sum
Language: Python
Time to first working solution: 12 minutes

Technical Assessment:
- Algorithm choice: HashMap approach — optimal O(n) ✓
- Edge cases handled: Empty array, duplicates ✓ / Negative numbers ✗
- Code quality: Clear variable names, missing docstring
- Debugging approach: Systematic, used print statements

Communication:
- Explained approach before coding: Yes
- Asked clarifying questions: Yes
- Responded well to hints: Yes

Overall signal: Strong Hire / Hire / No Hire / Strong No Hire

Suggested follow-up questions for next round:
1. ...
2. ...
```

**Implementation:**
```js
// After session ends, server calls Claude API:
const scorecard = await anthropic.messages.create({
  model: 'claude-opus-4-7',
  messages: [{
    role: 'user',
    content: `You are a technical interview evaluator. 
    Analyze this interview session and generate a structured scorecard.
    
    Code written (in order): ${codeHistory}
    Chat transcript: ${chatMessages}
    Language: ${language}
    Problem: ${problem}
    Duration: ${durationMinutes} minutes
    
    Generate a scorecard following this format: [format]`
  }]
});
```

**Why investors love this:** Reduces post-interview admin by 80%. Creates a shareable artifact. Differentiated.

### AI Feature 2 — Real-Time Code Analysis (Build at Stage 2)

**What:** As candidate types, AI watches code and surfaces insights for the interviewer in a private panel (candidate doesn't see this).

**Interviewer sees:**
- "Candidate is using O(n²) approach — consider asking about optimization"
- "This solution has an off-by-one error on line 7"
- "Candidate hasn't considered the empty input edge case"

**Implementation:** Stream code to Claude API every 5 seconds (not every keystroke).

### AI Feature 3 — Session Playback with AI Commentary (Build at Stage 2)

**What:** Hiring committee can replay the interview — watch exactly how the candidate built the solution — with AI annotations at key moments.

"At 8:12 — candidate realized the brute force was too slow and pivoted to HashMap — this shows good self-correction."

### AI Feature 4 — Question Generator (Build at Stage 3)

**What:** Paste the job description → AI generates 5 targeted technical questions for that specific role, with example solutions and evaluation rubrics.

### AI Feature 5 — Async Interview (Build at Stage 3–4)

**What:** Send candidate a CodeCall link → they record themselves solving a problem at their own time → AI evaluates the submission → interviewer reviews the AI report.

**Why it matters:** 10x the throughput of human-in-loop screening. Candidate from different timezone? No scheduling needed. This is the async hiring future.

---

## 8. Database Strategy

### Phase 1: Add Supabase (at Stage 1, not before)

**Don't add DB to the demo — add it when you add auth.**

**Schema for Stage 1:**

```sql
-- Users table (managed by Supabase Auth, extended here)
create table profiles (
  id uuid references auth.users primary key,
  name text,
  plan text default 'free',   -- 'free' | 'pro' | 'team' | 'enterprise'
  created_at timestamptz default now()
);

-- Interview sessions
create table sessions (
  id uuid primary key default gen_random_uuid(),
  room_id text unique not null,
  created_by uuid references profiles(id),
  created_at timestamptz default now(),
  ended_at timestamptz,
  language text,
  final_code text,
  duration_seconds int
);

-- Code snapshots (for playback)
create table code_events (
  id bigserial primary key,
  session_id uuid references sessions(id),
  timestamp_ms int not null,   -- ms from session start
  code text not null,
  language text not null
);

-- Chat messages (persisted)
create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  sender_name text,
  text text,
  sent_at timestamptz default now()
);

-- AI scorecards
create table scorecards (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  generated_at timestamptz default now(),
  content jsonb,        -- structured scorecard from Claude
  overall_signal text   -- 'strong_hire' | 'hire' | 'no_hire' | 'strong_no_hire'
);

-- Question library
create table questions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id),
  title text,
  description text,
  starter_code jsonb,    -- { javascript: '...', python: '...' }
  difficulty text,       -- 'easy' | 'medium' | 'hard'
  tags text[],
  is_public boolean default false
);
```

**Why this schema is investor-ready:**
- `code_events` enables playback (key product differentiator)
- `scorecards` is where AI output lives (monetization hook)
- `questions` is the beginning of the question library (platform moat)

---

## 9. Metrics to Track From Day 1

**Install PostHog on day 1.** Never build blind. These are the metrics investors will ask for:

### Growth Metrics
| Metric | Target (Month 3) | Target (Month 6) |
|---|---|---|
| Weekly Active Sessions | 100 | 500 |
| New Teams/Week | 5 | 25 |
| Viral Coefficient (invites sent per session) | > 1 | > 1.5 |
| Organic traffic (Google) | 500 visits/month | 3,000 visits/month |

### Retention Metrics
| Metric | Target |
|---|---|
| Week 1 retention (used again) | > 40% |
| Month 1 retention (still using) | > 25% |
| Pro plan monthly churn | < 5% |

### Business Metrics
| Metric | Target (Month 6) |
|---|---|
| MRR | $5,000 |
| Free → Pro conversion | > 8% |
| Average sessions per team/month | > 10 |
| NPS score | > 40 |

### Product Quality Metrics
| Metric | Target |
|---|---|
| Session completion rate (both users stayed) | > 75% |
| WebRTC connection success rate | > 90% |
| Code execution success rate | > 95% |
| P95 code sync latency | < 300ms |

### Tracking Implementation

```js
// Install: npm install posthog-js
import posthog from 'posthog-js';

posthog.init('your-key', { api_host: 'https://app.posthog.com' });

// Track these events:
posthog.capture('session_started', { room_id, language, has_video: true });
posthog.capture('code_executed', { language, success: true, duration_ms: 1200 });
posthog.capture('session_ended', { duration_seconds: 2400, messages_sent: 12 });
posthog.capture('scorecard_generated', { overall_signal: 'hire' });
posthog.capture('plan_upgraded', { from: 'free', to: 'pro' });
```

---

## 10. What NOT to Build

This is as important as what to build. Focus wins funding.

| Feature | Why to skip it |
|---|---|
| Mobile app (iOS/Android) | WebRTC in a browser is sufficient; apps delay launch by months |
| Own video infrastructure | WebRTC P2P → SFU is enough; don't build a video server |
| Own code execution engine | Piston API is free and fast; self-host Piston in Stage 3 only |
| Blockchain / NFT features | Adds no value; investor red flag |
| Chat/messaging platform | Slack/email already exists; focus on the interview |
| Gamification / badges | Distraction from core use case |
| Job board / marketplace | Different business entirely; don't mix |
| Public problem bank (LeetCode-style) | Commoditized; not differentiated |
| Browser extension | Adds install friction; defeats zero-friction positioning |

**The rule:** If it doesn't directly make interviews faster, fairer, or more insightful — cut it.

---

## 11. Investment Milestones

### Milestone 1 — Working Demo (Week 1)
- [ ] All 5 MVP features working (video, editor, sync, execution, chat)
- [ ] Deployed and accessible via public URL
- **Purpose:** Have something to show anyone, anytime

### Milestone 2 — First 10 Real Sessions (Week 2–3)
- [ ] Find 5 engineering teams willing to try it for a real interview
- [ ] Collect structured feedback after each session
- **Purpose:** Validate the core loop with real users before building more

### Milestone 3 — Auth + Persistence + Landing Page (Week 3–4)
- [ ] Supabase auth live
- [ ] Sessions stored and viewable in history
- [ ] Landing page with value prop, screenshots, waitlist
- [ ] Domain name (codecall.dev or similar)
- **Purpose:** Looks like a real product, not a prototype

### Milestone 4 — First AI Feature (Month 2)
- [ ] Post-session scorecard generator live (Claude API)
- [ ] 3 teams using it for real interviews
- [ ] Testimonial from at least 1 engineering leader
- **Purpose:** AI story for investors + first real differentiator

### Milestone 5 — First Dollar (Month 2–3)
- [ ] Stripe integrated
- [ ] Pro plan live ($29/month)
- [ ] 5 paying users
- **Purpose:** Proof of willingness to pay — the most important signal

### Milestone 6 — Pre-Seed Ready (Month 4–5)
- [ ] $2,000 MRR
- [ ] 30+ teams signed up, 10+ paying
- [ ] Clear cohort retention (teams coming back monthly)
- [ ] 1-page deck ready
- **Purpose:** Begin pre-seed conversations ($250K–$500K)

### Milestone 7 — Seed Ready (Month 9–12)
- [ ] $20K+ MRR
- [ ] 100+ paying teams
- [ ] AI features differentiated and proven
- [ ] 2–3 enterprise contracts or letters of intent
- [ ] Full deck, financial model, and data room ready
- **Purpose:** Seed round ($1M–$3M at $5–8M pre-money)

---

## 12. Investor Pitch Talking Points

These are the answers to the questions every investor will ask:

**"What is CodeCall?"**
> "CodeCall is an AI-powered technical interview platform. You share one link, both people join — video, code editor, and AI coaching all in one browser tab. No setup, no install. After the session, AI generates the hiring scorecard automatically."

**"How is this different from CoderPad?"**
> "CoderPad is a code editor with video bolted on, built in 2013. CodeCall is built AI-native in 2026. We auto-generate scorecards, flag edge cases in real-time, and help interviewers ask better follow-up questions. CoderPad charges $500/month; we charge $29."

**"What's your moat?"**
> "Three layers: zero-friction adoption (viral loop from every interview invite), AI intelligence that improves with every session, and a data asset that no competitor can replicate without years of interview data."

**"How do you make money?"**
> "SaaS subscription — $29/month per seat, $99 for teams of 5. Free tier is our top-of-funnel acquisition. Target: 80%+ gross margins. Companies spend $5,000–20,000 in recruiter time per hire; we charge $29/month to make it faster."

**"What's the market size?"**
> "Technical hiring software is ~$4.5B globally, growing at 14% annually. We're targeting the underserved SMB segment — $300M+ of that market — where CoderPad is too expensive and Google Meet is too limited."

**"What's your growth strategy?"**
> "Product-led growth. Every interview invite is an acquisition event — the candidate experiences CodeCall and becomes a user. Interviewers share CodeCall links; candidates share CodeCall links. Viral coefficient target: > 1."

**"Show me the numbers."**
> "We have [X] sessions in [Y] weeks, [Z] paying teams, [$N] MRR, [%] month-over-month growth."

---

## 13. Team & Execution Risk

**Current state:** Solo founder (Sankar Martha), full-stack engineer, built the WebRTC base.

**What investors will push on:**
1. Solo founder risk — "What if you get hit by a bus?" → Mitigate: document everything, bring on a technical co-founder by Series A
2. Go-to-market experience — "Can you sell?" → Mitigate: early sales prove this; find an advisor with enterprise SaaS sales experience
3. AI expertise — "Can you really build the AI features?" → Mitigate: Claude API makes this accessible; it's integration, not research

**What's in your favor:**
- You built the technical base — this is not a slide deck, it's a working product
- You understand the domain (you've been interviewed, maybe you've interviewed)
- Solo founders who ship fast often outrun committee-run teams in the early stages

**Advisor to recruit before seed:**
- 1 VP Engineering from a startup who would use CodeCall (champion + credibility)
- 1 SaaS operator who has sold to engineering leaders

---

## 14. Build Order — Investment-Optimized

This is the exact sequence that maximizes investor signal per week of effort.

```
WEEK 1 — Ship the demo
  Day 1-2: Fix foundation (Tailwind, Video.jsx, useWebRTC hook)
  Day 2-3: Interview.jsx layout + VideoStrip
  Day 3-4: CodeEditor + code sync
  Day 4-5: ChatPanel + OutputPanel + Piston API
  → Deploy to Railway + Vercel
  → GET A PUBLIC URL

WEEK 2 — Get real users
  Day 1: Landing page (one-page, no auth yet)
  Day 2: Share with 5 engineering teams you know
  Day 3-5: Watch sessions, collect feedback, fix 3 biggest complaints
  → 10 real sessions logged
  → First qualitative feedback in hand

WEEK 3 — Add auth + persistence (makes it a product)
  Day 1-2: Supabase auth (email + Google)
  Day 3-4: Session history page
  Day 5: Keystroke recording for playback (stores code_events)
  → Deploy. Now you have user accounts.

WEEK 4 — Ship AI scorecard (the differentiator)
  Day 1-2: Claude API integration (post-session analysis)
  Day 3: Scorecard UI (beautiful, shareable PDF-style page)
  Day 4: Email delivery of scorecard after session
  Day 5: Test with real interview team
  → First "wow" moment for engineering leaders

MONTH 2 — First revenue
  Week 1: Stripe integration + Pro plan billing
  Week 2: Team plan + seat management
  Week 3: Basic analytics dashboard (sessions/month, hiring signal distribution)
  Week 4: Referral program (share CodeCall, get 1 month free)
  → First paying customer

MONTH 2-3 — Get to $2K MRR
  → Outreach to 50 engineering leaders directly (LinkedIn, email, warm intros)
  → 1 blog post: "How we use CodeCall to run technical interviews"
  → Submit to Product Hunt
  → HN Show HN post
  → Talk to 3 angel investors

MONTH 4-5 — Pre-seed conversations
  → Deck ready (10 slides)
  → Data room ready (metrics, cohort analysis)
  → $2K+ MRR as proof
  → Begin conversations with angels and pre-seed funds
```

---

## Summary — What Makes This Investable

| Factor | Current State | Target State |
|---|---|---|
| Working product | Prototype | Deployed, real users |
| Revenue | $0 | $2K+ MRR |
| Differentiation | Code editor + video | AI-native interview intelligence |
| Market | Proven ($4.5B TAM) | Proven + demonstrated demand |
| Moat | None yet | Data + AI + viral loop |
| Team | Solo founder, technical | + 1 advisor, GTM plan |
| Story | "I built a WebRTC app" | "I'm replacing CoderPad for SMBs with AI" |

**The investment story in one sentence:**

> CodeCall is the AI-native technical interview platform for engineering teams who can't afford CoderPad and won't tolerate cobbling together Zoom + Google Docs — and it's already used by [N] teams to run [X] interviews per month.

---

*This document should be reviewed and updated after every major milestone.*  
*Next review: After first 10 real sessions (end of Week 2)*
