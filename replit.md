# agentclw — AI Agents Platform

## Overview

A full-stack AI agents SaaS platform with 5 specialized AI agents, admin dashboard, API key management, and a marketing landing page.

## Stack

- **Monorepo**: pnpm workspaces
- **Node.js**: 24
- **Package manager**: pnpm
- **TypeScript**: 5.9
- **Frontend**: React + Vite (artifacts/agentclw)
- **Backend**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **AI**: OpenAI GPT-4o-mini
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)

## The 5 AI Agents

1. **Medical Agent** `/api/agents/medical` — Analyzes medical reports and lab results
2. **Legal Agent** `/api/agents/legal` — Analyzes contracts and extracts risks/clauses
3. **Data Agent** `/api/agents/data` — Analyzes CSV/Excel data and generates insights
4. **Real Estate Agent** `/api/agents/realestate` — Evaluates property value and market fit
5. **Email Agent** `/api/agents/email` — Writes professional email replies

## Pages

- `/` — Landing page (marketing)
- `/demo` — Live demo (try all 5 agents)
- `/admin` — Admin dashboard (API key management + usage stats)

## Key Commands

- `pnpm run typecheck` — full typecheck
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Environment Variables Required

- `OPENAI_API_KEY` — OpenAI API key
- `DATABASE_URL` — PostgreSQL connection string
- `GITHUB_TOKEN` — GitHub personal access token

## GitHub Repository

https://github.com/abdlh20101-max/agentclw

## Monetization Platforms

- **RapidAPI**: https://rapidapi.com (publish agent endpoints as paid APIs)
- **Apify**: https://apify.com (publish agents as Apify actors)
