# TALYX AI — MVP Frontend

A Next.js 14 + Tailwind CSS frontend for **TALYX AI**, an L&D platform that helps professionals identify capability gaps and build evidence-based development plans.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom design tokens
- **Language**: TypeScript (strict)
- **Icons**: Lucide React
- **Typography**: Fraunces (display) + DM Sans (body) + JetBrains Mono (numerics)

## Design System

Editorial aesthetic built around three core colors:

| Token | Hex | Usage |
|-------|-----|-------|
| `ink` | `#0E1B2C` | Primary text, dark surfaces |
| `cream` | `#F7F3EC` | Background, light surfaces |
| `saffron` | `#C8862E` | Accent, CTAs, progress |
| `sage` | `#5C7A6B` | Success, secondary accents |

All tokens live in `tailwind.config.js` and `app/globals.css`. CSS variables expose `--ink`, `--cream`, `--saffron` for direct use.

## Project Structure

```
talyx-ai/
├── app/
│   ├── layout.tsx              # Root layout, font imports, metadata
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # Tailwind + custom CSS
│   ├── dashboard/page.tsx      # Dashboard view
│   ├── lna/page.tsx            # 3-step LNA questionnaire
│   └── idp/page.tsx            # Development plan with editable goals
├── components/
│   ├── layout/
│   │   ├── app-shell.tsx       # Page wrapper with sidebar + topbar
│   │   ├── sidebar.tsx         # Persistent left navigation
│   │   └── topbar.tsx          # Top header with search + user
│   ├── ui/
│   │   ├── button.tsx          # Button primitive (4 variants, 3 sizes)
│   │   ├── card.tsx            # Card / CardHeader / CardBody
│   │   ├── badge.tsx           # Badge with semantic tones
│   │   └── progress.tsx        # Progress bar
│   └── dashboard/
│       ├── metric-card.tsx     # KPI cards with delta indicator
│       └── activity-feed.tsx   # Timeline of recent events
├── lib/
│   ├── utils.ts                # cn() class-merge helper
│   └── mock-data.ts            # Competencies, IDP, user, activity
├── tailwind.config.js
├── tsconfig.json
├── postcss.config.js
├── next.config.js
└── package.json
```

## Pages

### `/dashboard`
Hero greeting, four KPI cards, featured goal with 70:20:10 breakdown, activity feed, quick actions.

### `/lna`
Three-step flow: **Role → Assess → Results.** Self-rate 8 competencies on a 1–5 scale; the system computes gap = `target − current`, ranks priorities, and offers an "Generate IDP" CTA.

### `/idp`
Plan summary strip, expandable goal cards with editable 70:20:10 methods, click-to-cycle status pills (`Not started → In progress → Completed`), share/export actions.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing Mock Data

All mock data lives in `lib/mock-data.ts`. To wire to a real API:

1. Replace the exported constants with `fetch()` calls (or use Next.js Server Components for data fetching).
2. Add an `app/api/` route layer or call your backend directly.
3. The TypeScript types (`Competency`, `DevelopmentGoal`, `User`, `ActivityItem`) define the contract.

## What's Intentionally Excluded (V1 Scope)

- Authentication
- Manager / team views
- LMS integrations
- AI-generated learning recommendations
- Notifications
- Multi-language support

These belong in V2. See the MVP scope document for sequencing.
