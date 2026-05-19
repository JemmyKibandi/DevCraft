# DevDrill Setup Guide

## Prerequisites
- Node.js 20+
- PostgreSQL database (local or hosted — Railway, Supabase, Neon)

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment

Copy `.env.local` and fill in the values:

```bash
# Database — get from Railway/Supabase/Neon
DATABASE_URL="postgresql://user:password@host:5432/devdrill"

# NextAuth secret — generate with:
# openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Google OAuth — create at console.cloud.google.com
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# GitHub OAuth — create at github.com/settings/apps
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."

# Anthropic — get from console.anthropic.com
ANTHROPIC_API_KEY="sk-ant-..."

# Web Push VAPID keys — generate with:
# npx web-push generate-vapid-keys
VAPID_PUBLIC_KEY="..."
VAPID_PRIVATE_KEY="..."
VAPID_SUBJECT="mailto:you@example.com"

# Client-side VAPID key
NEXT_PUBLIC_VAPID_PUBLIC_KEY="..."  # same as VAPID_PUBLIC_KEY
```

## 3. Set up the database

```bash
# Push schema to database
npm run db:push

# Seed with 42 questions
npm run seed
```

## 4. Run development server

```bash
npm run dev
```

Open http://localhost:3000

## OAuth Setup

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add redirect URI: `http://localhost:3000/api/auth/callback/google`

### GitHub OAuth
1. Go to [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/applications/new)
2. Set Authorization callback URL to: `http://localhost:3000/api/auth/callback/github`

## Database Options

| Option | Free Tier | Notes |
|--------|-----------|-------|
| [Neon](https://neon.tech) | 0.5 GB | Serverless PostgreSQL, best for Vercel |
| [Supabase](https://supabase.com) | 500 MB | Full Postgres + realtime |
| [Railway](https://railway.app) | $5 credit | Simplest setup |

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set all environment variables in the Vercel dashboard, replacing `NEXTAUTH_URL` with your production URL.

## Architecture

```
app/
├── (auth pages)   login, register
├── onboarding/    5-step profile wizard
├── dashboard/     daily drill home (Server + Client components)
├── drill/[id]/    full-screen question with CodeMirror + Claude AI review
├── review/        ad-hoc code review
├── progress/      streak heatmap + radar chart + level
└── settings/      profile + notification preferences

api/
├── auth/          NextAuth handlers + register
├── questions/     daily rotation + individual fetch
├── attempts/      submit code → Claude review → save
├── review/        ad-hoc review via Claude
├── progress/      user stats aggregation
├── user/          settings + onboarding
└── notifications/ push subscription
```

## Question Categories

42 questions across 5 categories:
- **Algorithms** (15): Arrays, Two Pointers, Sliding Window, Binary Trees, BFS/DFS, Dynamic Programming, Binary Search
- **Backend** (8): Rate limiting, URL shortener, JWT auth, SQL schema, event bus, analytics queries, retry logic, LRU cache
- **Frontend** (8): useDebounce, infinite scroll, virtual list, form validation, CSS Grid, TypeScript generics, optimistic UI, accessible modal
- **Networking** (6): HTTP/1.1 vs HTTP/2, WebSocket chat, DNS, load balancing, TLS handshake, CDN
- **Behavioral** (5): Technical disagreement, project pride, ambiguous requirements, debugging process, failure reflection
