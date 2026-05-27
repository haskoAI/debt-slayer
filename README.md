# ⚔️ Debt Slayer

**Your AI financial companion to crush debt, build habits, and grow real wealth.**

A mobile-first, premium fintech web app — *Duolingo × Revolut × Notion* for personal finance. AI coaching, smart debt-payoff strategies, gamified goals, spending analytics and a daily money feed.

> **Runs out of the box in DEMO MODE** — no API keys, no database required. Add Supabase + OpenAI keys to switch on real auth, persistence and live AI.

---

## ✨ Features

| Screen | What it does |
| --- | --- |
| **Landing** | App-store-grade marketing page — hero, features, pricing, testimonials, animations |
| **Auth + Onboarding** | Login / register (Supabase) + a delightful multi-step onboarding |
| **Dashboard** | Total debt, savings, AI score ring, payoff progress, debt-free prediction, streak, daily AI advice, quick actions |
| **Debt Tracker** | Add debts/cards/loans; **snowball vs avalanche** simulator with a live payoff chart, interest savings and payoff order |
| **Daily Money Feed** | Vertical, infinite-scroll feed of tips, book ideas, investing & mindset cards — with likes, saves and a streak |
| **AI Coach** | Streaming chat with 4 specialist agents, typing animation, suggestions |
| **Spending Analytics** | Category breakdown (pie + bars), cash flow, AI insights |
| **Goals** | Emergency fund, savings, investing goals with milestones and forecasts |
| **Rewards** | XP, levels, achievements, badges, challenges, streaks |
| **Future Simulator** | Compound-growth projection of your net worth over time |

## 🧠 AI Agent Architecture

Four focused agents in [`src/agents`](src/agents), each with a system prompt, suggestion chips and a **key-free offline responder**:

- `FinancialCoachAgent` — budgeting, saving, habits
- `DebtStrategyAgent` — payoff strategy, snowball/avalanche, simulations
- `SpendingAnalysisAgent` — spending leaks & recommendations
- `MotivationAgent` — short, punchy motivation

They're served through a reusable [`ai.service.ts`](src/services/ai.service.ts) that streams identically whether OpenAI is configured or the offline responder is used — so the UI never breaks.

---

## 🛠 Tech Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS** + **shadcn/ui**-style primitives · **Framer Motion**
- **Zustand** (state, persisted) · **Recharts** (charts)
- **Supabase** (Auth + Postgres) · **Prisma** (ORM) · **OpenAI** (streaming)
- Deploy: **Vercel**

## 🗂 Project Structure

```
src/
├── app/                      # App Router
│   ├── (marketing)/          # Landing page  →  /
│   ├── (auth)/               # login, register
│   ├── onboarding/
│   ├── (app)/                # authed shell: dashboard, debts, feed,
│   │                         #   coach, analytics, goals, achievements, simulator
│   ├── api/                  # auth, debts, goals, feed, analytics,
│   │                         #   notifications, ai/chat (streaming)
│   ├── layout.tsx · globals.css · not-found.tsx
├── components/
│   ├── ui/                   # button, card, dialog, tabs, slider, progress…
│   └── shared/               # logo, nav, top-bar, providers, motion, empty-state…
├── features/                 # feature modules (one folder per screen)
│   ├── dashboard · debts · feed · coach · analytics
│   ├── goals · gamification · simulator · marketing · onboarding · auth
├── agents/                   # AI agent architecture (4 agents + router)
├── services/                 # ai.service.ts, repository.ts
├── store/                    # Zustand store (useAppStore)
├── hooks/                    # use-ai-chat, use-financials, use-hydrated
├── lib/                      # env, prisma, supabase, openai, demo data, nav, utils
├── utils/                    # finance math, formatting
└── types/                    # shared domain types
prisma/
├── schema.prisma             # users, debts, transactions, goals, achievements,
│                             #   ai_messages, streaks, daily_feed, notifications
└── seed.ts                   # realistic demo data → DB
```

---

## 🚀 Getting Started

```bash
# 1. Install (uses --legacy-peer-deps for React 19 peers)
npm install --legacy-peer-deps

# 2. Generate the Prisma client
npm run prisma:generate

# 3. Run the app — works immediately in DEMO MODE
npm run dev
```

Open http://localhost:3000.

### Verify types

```bash
npm run typecheck   # tsc --noEmit (passes clean)
```

## 🔑 Environment Variables

Copy `.env.example` → `.env.local`. **Everything is optional** — leave blank for demo mode.

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Enables live streaming AI (else offline coach) |
| `OPENAI_MODEL` | Defaults to `gpt-4o-mini` |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase auth + client |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key |
| `DATABASE_URL` / `DIRECT_URL` | Prisma → Supabase Postgres (pooled / direct) |

## 🗄 Database (optional, for production)

```bash
# Push the schema to Supabase Postgres
npm run prisma:push        # or: npm run prisma:migrate

# Seed realistic demo data
npm run seed
```

The Prisma schema maps every domain model: `users`, `debts`, `transactions`,
`goals`, `achievements`, `user_achievements`, `ai_messages`, `streaks`,
`daily_feed`, `feed_activity`, `notifications`.

## ▲ Deploy to Vercel

1. Push to GitHub and import the repo into Vercel.
2. Add env vars (any subset — the app degrades gracefully).
3. Build command is preconfigured in `vercel.json`: `prisma generate && next build`.
4. Ship it. The AI chat route is configured for streaming with a 30s max duration.

---

## 🧩 Design Notes

- **Demo-first**: the Zustand store is seeded from [`src/lib/demo.ts`](src/lib/demo.ts) and persisted to `localStorage`, so the full app is interactive with zero backend. The same dataset seeds the database, so hosted and offline experiences match.
- **Graceful degradation everywhere**: Supabase client, Prisma client and OpenAI client all return `null` when unconfigured and the app falls back cleanly.
- **Pure finance engine**: payoff simulation, compound growth and the financial-health score live in [`src/utils/finance.ts`](src/utils/finance.ts) — no I/O, easy to test.

> ⚠️ Debt Slayer is an **educational tool**, not financial advice.
