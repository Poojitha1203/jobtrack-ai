# JobTrack AI

A full-stack job application tracker and career management platform. Track every application on a Kanban board, manage companies, interviews and reminders, compare your resume with job descriptions, find skill gaps, practise interview questions and see how your job search is going — all from one dashboard.

[![CI](https://github.com/Poojitha1203/jobtrack-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/Poojitha1203/jobtrack-ai/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

**Live demo:** [jobtrack-ai-poojitha.vercel.app](https://jobtrack-ai-poojitha.vercel.app) · **API:** [health check](https://jobtrack-ai-api.vercel.app/api/health) · **Version:** 1.0.0 · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

> Payments run in **Razorpay Test Mode** — no real money is ever charged. Use UPI `success@razorpay` or card `4100 2800 0000 1007` to try the Pro upgrade.

## Screenshots

Try the [live demo](https://jobtrack-ai-poojitha.vercel.app) — screenshots will be added to `docs/screenshots/`.

## Features

- **Authentication** — register, login, logout, password reset and protected routes with Supabase Auth
- **Dashboard** — application stats, response and interview rates, monthly activity, upcoming interviews, weekly goal
- **Applications** — create, edit and delete with search, filters, sorting, pagination, notes, salary range and job link
- **Kanban board** — drag and drop across Wishlist → Applied → Assessment → Interview → Offer → Rejected, saved in one transaction
- **Companies, interviews, calendar and reminders** — contacts and notes, interview rounds with prep notes and feedback, a monthly calendar, follow-up reminders, automatic reminders 1 day and 1 hour before each interview, optional email alerts when a reminder is due
- **Resume manager** — PDF upload to private storage, in-browser text extraction, default resume, resumes linked to applications
- **Job match analyzer** — rule-based match score with matching, missing and preferred skills *(approximate, not an AI prediction)*
- **Skill gap analyzer** — learning priorities from all your saved job descriptions, with skill level and progress tracking
- **Interview preparation** — 61 questions across 10 categories, recommendations per job, practice status and notes
- **Career analytics** — trends, response rate, funnel, sources, interviews by company and in-demand skills
- **Subscriptions** — Free and Pro plans with limits enforced by the API, Razorpay **test mode** checkout, server-side signature verification, cancel or downgrade, payment history
- **Admin dashboard** — role-based access, user management (roles, plans), user / application / subscription statistics and a system overview
- **Security** — Row Level Security on every table, server-side authorization, strict input validation, rate limiting and an automated security test suite

## Architecture

```mermaid
flowchart LR
  Browser["React SPA<br/>(Vercel)"] -- "Supabase Auth<br/>(login, session)" --> Auth[(Supabase Auth)]
  Browser -- "PDF upload<br/>(own folder only)" --> Storage[(Supabase Storage)]
  Browser -- "REST + Bearer token" --> API["Express API<br/>(Vercel Functions)"]
  API -- "user's token → RLS applies" --> DB[(Supabase Postgres)]
  API -- "secret key: billing,<br/>admin reports" --> DB
  API -- "test orders" --> Razorpay[Razorpay Test Mode]
  Browser -- "checkout widget" --> Razorpay
```

- The browser holds only the Supabase **publishable** key. Every API request carries the user's access token, and the API queries Postgres **as that user**, so Row Level Security applies even if a route forgot a filter.
- The Supabase **secret** key stays on the server and is used only for writes users must not make themselves (subscriptions, payments, roles) and for admin reports, after the API has checked who is asking.

## Tech stack

| Layer      | Technology                                                |
| ---------- | --------------------------------------------------------- |
| Frontend   | React 19, Vite, TypeScript, Tailwind CSS v4, React Router 7, Recharts, Lucide icons |
| Backend    | Node.js, Express 5, TypeScript                            |
| Database   | Supabase PostgreSQL with Row Level Security               |
| Auth       | Supabase Auth                                             |
| Deployment | Vercel (free), Supabase (free)                            |

Every service used has a free tier sufficient for this project — no paid APIs are required.

## Project structure

```
jobtrack-ai/
├── client/                 # React + Vite frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── auth/       # ProtectedRoute, GuestRoute, AdminRoute
│       │   ├── ui/         # Design system: Button, Card, Badge, Modal, TextField, Alert, ...
│       │   ├── layout/     # Sidebar, Topbar, Logo, PageHeader
│       │   └── .../        # Feature components (applications, kanban, analytics, billing, ...)
│       ├── config/         # Navigation (single source for sidebar + routes)
│       ├── context/        # Auth, plan and toast providers
│       ├── hooks/          # Reusable React hooks
│       ├── layouts/        # AppLayout, AuthLayout
│       ├── lib/            # Supabase client, Razorpay loader, chart theme, formatting helpers
│       ├── pages/          # Route-level pages (admin pages in pages/admin)
│       ├── services/       # API calls (typed fetch wrapper)
│       ├── types/          # Shared TypeScript types
│       ├── router.tsx      # React Router route table
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css       # Tailwind + design tokens
├── server/                 # Express REST API
│   └── src/
│       ├── config/         # Environment variables
│       ├── controllers/    # Request handlers
│       ├── constants/      # Statuses, plans and limits
│       ├── lib/            # Supabase clients, skill matching, analytics, billing helpers
│       ├── middleware/     # requireAuth, requireAdmin, rateLimit, validateBody, errors
│       ├── services/       # Database and business logic
│       ├── tests/          # API security and input validation tests
│       ├── routes/         # Route definitions
│       ├── types/          # Response types, Express request typing
│       ├── utils/
│       ├── validators/     # zod request schemas
│       ├── app.ts          # Express app (no listen)
│       └── server.ts       # Starts the HTTP server
├── supabase/migrations/    # SQL schema, RLS policies, triggers
├── supabase/tests/         # Read-only SQL security checks
├── docs/                   # Portfolio kit
├── .github/                # Pull request template
└── package.json            # npm workspaces + root scripts
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) **22.12 or newer** (LTS recommended)
- npm 10+ (bundled with Node)
- Git

### Installation

```bash
git clone https://github.com/Poojitha1203/jobtrack-ai.git
cd jobtrack-ai
npm install                                  # installs client + server dependencies
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### Supabase setup (free plan)

1. Create a free account at [supabase.com](https://supabase.com) and a **New project** (pick the region closest to you, save the database password somewhere safe).
2. **SQL Editor → New query** → run each file in [`supabase/migrations/`](supabase/migrations/) **in filename order** (paste the whole file → **Run**, then the next file):
   1. `20261123000000_initial_schema.sql` — tables, constraints, triggers, Row Level Security
   2. `20261123000100_data_api_grants.sql` — explicit API privileges (required on Supabase projects created after May 2026, which no longer expose new tables automatically)
   3. `20261124000000_application_list_view.sql` — applications joined with company names, for search and sorting
   4. `20261125000000_move_application_function.sql` — saves Kanban moves (status + card order) in one transaction
   5. `20261126000000_resume_storage.sql` — private `resumes` storage bucket (PDF, 5 MB max) with per-user folder policies
   6. `20261127000000_seed_skills.sql` — catalog of 123 skills (with aliases) used by the job match analyzer
   7. `20261128000000_seed_interview_questions.sql` — 61 interview questions with suggested answers across 10 categories
   8. `20261129000000_admin_views.sql` — reporting views for the admin dashboard (server-only, not readable by users)
   9. `20261217000000_email_reminders.sql` — email alert setting and sent-at tracking for reminders
3. **Authentication → Sign In / Providers → Email**: for local development turn **Confirm email** off (see the email note below).
4. **Authentication → URL Configuration**: set **Site URL** to `http://localhost:5173` and add `http://localhost:5173/**` under **Redirect URLs**.
5. **Project Settings → API Keys**: copy the **Project URL** and the **publishable key** (`sb_publishable_…`) into both `client/.env` and `server/.env`.

> **Free-tier notes:** 500 MB database, 1 GB file storage, 50,000 monthly active users, 2 active projects. Projects **pause after 1 week of inactivity** (resume from the dashboard; data is kept).
> Storage: 1 GB total, 50 MB max per file (this app limits resumes to 5 MB), 5 GB egress per month.
> Supabase's built-in email sends only **to your project team's addresses** and only about **2 emails per hour**. That's enough to test password reset with your own email. For real users, connect a free SMTP provider in **Authentication → Emails → SMTP Settings**.

To make yourself an admin, run in the SQL Editor (users can never change their own role through the app or API):
`update public.profiles set role = 'admin' where email = 'you@example.com';`
After that, admins can promote other users from **Admin → Users**.

### Run locally

```bash
npm run dev
```

- Frontend: <http://localhost:5173>
- API health check: <http://localhost:4000/api/health>

In development, Vite proxies `/api/*` requests to the Express server, so the frontend uses relative URLs.

### Scripts (run from the project root)

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start client and server together         |
| `npm run dev:client` | Start only the frontend                  |
| `npm run dev:server` | Start only the API (auto-restarts)       |
| `npm run build`      | Type-check and build the frontend        |
| `npm run lint`       | Lint the frontend                        |
| `npm run typecheck`  | Type-check the server                    |
| `npm test`           | Run server unit and security tests (Node test runner) |
| `npm run check`      | Everything CI runs: lint, type check, tests, build |

## REST API

All endpoints except `/api/health` require `Authorization: Bearer <Supabase access token>`.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/api/health` | API status |
| GET / PATCH | `/api/profile` | Current user's profile |
| GET | `/api/applications` | List with `search`, `status`, `companyId`, `location`, `jobType`, `workMode`, `appliedFrom`, `appliedTo`, `sort`, `order`, `page`, `pageSize` |
| GET | `/api/applications/summary` | All applications (for dashboard statistics) |
| POST | `/api/applications` | Create (company is found or created by name) |
| GET / PATCH / DELETE | `/api/applications/:id` | Read, update, delete one application |
| PATCH | `/api/applications/:id/move` | Kanban move: `{ status, orderedIds, appliedAt? }` |
| GET / POST | `/api/companies` | List (with `search` and application counts) / create |
| GET / PATCH / DELETE | `/api/companies/:id` | Read, update, delete (blocked while it has applications) |
| GET / POST | `/api/interviews` | List (`from`, `to`, `applicationId`, `result`, `order`, `limit`) / schedule |
| GET / PATCH / DELETE | `/api/interviews/:id` | Read, update, delete one interview |
| GET / POST | `/api/reminders` | List (`status=open\|completed\|all`, `from`, `to`, `applicationId`) / create |
| PATCH / DELETE | `/api/reminders/:id` | Update (including `isCompleted`) or delete a reminder |
| GET / POST | `/api/resumes` | List / register an uploaded PDF (file goes directly to Supabase Storage) |
| PATCH / DELETE | `/api/resumes/:id` | Rename, set default, or delete (also removes the stored file) |
| POST | `/api/job-match/analyze` | Rule-based match of a resume against a job description |
| GET | `/api/skills` | Skill catalog |
| GET | `/api/skills/mine` | Your saved skills (level, progress, learning goal) |
| PUT / DELETE | `/api/skills/mine/:skillId` | Add or update / remove one of your skills |
| GET | `/api/skills/gap` | Skill demand across your saved job descriptions and your learning priorities |
| GET | `/api/interview-prep/questions` | Question bank with your progress (`categories`, `difficulty`, `status`, `search`) |
| GET | `/api/interview-prep/recommendations` | Question categories for a job (`applicationId`) or your skills |
| PUT | `/api/interview-prep/progress/:questionId` | Save practice status and notes |
| GET | `/api/billing/overview` | Current plan, limits, usage and whether test payments are configured |
| GET | `/api/billing/payments` | Your test payment history |
| POST | `/api/billing/orders` | Create a Razorpay **test** order for Pro |
| POST | `/api/billing/verify` | Verify the payment signature server-side, then upgrade |
| POST | `/api/billing/cancel` · `/api/billing/downgrade` | Cancel at period end / downgrade now (simulated) |
| GET | `/api/analytics?months=3\|6\|12\|0` | Rates, monthly trends, funnel, status, interviews by company, top skills, source effectiveness (`0` = all time) |
| GET | `/api/admin/overview` | **Admin only.** User, application, subscription and payment totals, sign-ups per month, system status |
| GET | `/api/admin/users` | **Admin only.** Users with plan and activity (`search`, `plan`, `role`, `page`, `pageSize`) |
| PATCH | `/api/admin/users/:id` | **Admin only.** `{ role }` or `{ plan }` — admins can't change their own role |
| GET | `/api/admin/payments` | **Admin only.** Test payments across all users (`status`, `page`, `pageSize`) |

Errors are JSON: `{ "error": { "message", "details?", "code?" } }`. Non-admins get `403` from every `/api/admin` endpoint.

## How the job match score works

The match score is **approximate and rule-based — not an AI prediction**.

1. Skills from a catalog of 123 (with aliases such as `react.js` → React) are found in the job description using whole-term matching, so "Java" is not found inside "JavaScript".
2. Lines under headings like *Nice to have* or phrases like *is a plus* mark skills as **preferred**; others are **required**. *About us* and *Benefits* sections are ignored.
3. Each skill gets a weight (required 3, preferred 1, +0.5 per extra mention, max +1).
4. Score = weight of skills found in your resume or saved skills ÷ total weight × 100.

### Skill gap priorities

Every saved job description is scanned with the same engine. A skill you don't have yet is **high** priority when at least 40% of your jobs mention it or 3+ require it, **medium** at 20% or when at least one job requires it, otherwise **low**. Skills saved in *My skills* or found in your default resume count as "have".

## Plans & test payments

| | Free | Pro (₹199 / 30 days, **test mode**) |
|---|---|---|
| Applications | up to 50 | unlimited |
| Resumes | 1 | unlimited |
| Analytics | last 3 months | any range |
| Interview prep | easy questions | all questions |
| Skill gap | top 3 priorities | full list |

Payments use **Razorpay Test Mode only** — the server refuses live keys (`rzp_live_…`). Checkout returns a payment ID and signature; the server recomputes `HMAC-SHA256(order_id + "|" + payment_id, key_secret)` using the order ID **from its own database** and upgrades only if it matches. Subscription and payment rows are written with the Supabase secret key on the server; users can only read their own (RLS).

To test: create a free Razorpay account, switch the Dashboard to **Test Mode**, generate API keys, and put them in `server/.env` with `SUPABASE_SECRET_KEY`. In checkout, pay with UPI `success@razorpay` (or `failure@razorpay`).

## Security

See [SECURITY.md](SECURITY.md) for the full model and how to test it. In short:

- **Row Level Security** on every table; users can read and change only their own rows. Roles, subscriptions and payments can't be written by users at all.
- **Authorization on the server**: every `/api` route except health requires a valid Supabase token, and `/api/admin` re-checks the `admin` role in the database on each request.
- **Input validation** with strict zod schemas (unknown fields rejected), UUID-only ids, http(s)-only links, escaped search terms.
- **Rate limiting** (600 requests / 15 min per IP, 10 payment calls / min per user), security headers (helmet), CORS allow-list, 1 MB body limit, `Cache-Control: no-store`.
- **Payments** are verified server-side with HMAC-SHA256 and test keys only; secrets never reach the browser.
- **Automated tests** (`npm test -w server`) check that every protected endpoint rejects missing, malformed and forged tokens, and cover admin access, CORS, headers, rate limits and injection attempts. [`supabase/tests/security_checks.sql`](supabase/tests/security_checks.sql) audits the database configuration.

## Environment variables

See [`client/.env.example`](client/.env.example) and [`server/.env.example`](server/.env.example).
Real `.env` files are git-ignored and must never be committed. Only `VITE_`-prefixed variables reach the browser, so secrets (Supabase secret key, Razorpay secret) live only in `server/.env`.

## Reminder emails (optional)

Users who turn on **Settings → Notifications** get an email when a reminder is due. Every 5 minutes, Supabase calls `POST /api/jobs/reminder-emails` with a secret. The API emails reminders that fell due in the last 24 hours (at most 10 per run) and records each one as sent, so nothing is emailed twice.

1. Create a free account at [resend.com](https://resend.com) and an **API key**. Until you verify a domain, Resend only delivers to your own account email.
2. Generate a secret with `openssl rand -hex 32`. Add `CRON_SECRET`, `RESEND_API_KEY` and `SUPABASE_SECRET_KEY` to `server/.env` and to the API project in Vercel, then redeploy the API.
3. In Supabase → **Integrations**, enable **Cron** and **pg_net**. Then run this in the SQL Editor, with your secret and API URL:

```sql
select vault.create_secret('<your CRON_SECRET>', 'reminder_cron_secret');

select cron.schedule(
  'send-reminder-emails',
  '*/5 * * * *',
  $$
  select net.http_post(
    url := 'https://<api-domain>/api/jobs/reminder-emails',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'reminder_cron_secret')
    ),
    body := '{}'::jsonb
  );
  $$
);
```

To stop the emails: `select cron.unschedule('send-reminder-emails');`

## Deployment

The app is deployed as **two Vercel projects from the same repository** (both free on the Hobby plan), plus the Supabase project.

| Vercel project | Root Directory | Framework | Environment variables |
| --- | --- | --- | --- |
| API — [`jobtrack-ai-api`](https://jobtrack-ai-api.vercel.app/api/health) | `server` | Express (auto-detected) | `NODE_ENV=production`, `CLIENT_URL`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, optional `CRON_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM` |
| Frontend — [`jobtrack-ai-poojitha`](https://jobtrack-ai-poojitha.vercel.app) | `client` | Vite | `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` |

1. Sign in to [vercel.com](https://vercel.com) with GitHub → **Add New → Project** → import this repository.
2. Create the **API** project: Root Directory `server`, add its variables (`CLIENT_URL` = the frontend URL), deploy. Check `https://<api-domain>/api/health`.
3. Create the **frontend** project: Root Directory `client`, set `VITE_API_URL` to the API URL (no trailing slash), deploy.
4. In Supabase → **Authentication → URL Configuration**, set **Site URL** to the frontend URL and add `https://<frontend-domain>/**` to **Redirect URLs** (password reset and email confirmation links).
5. Pushing to `main` redeploys both projects to production; other branches get preview deployments.

Notes:

- `client/vercel.json` sends every route to `index.html` (client-side routing) and adds security headers; hashed assets are cached for a year.
- Vercel runs the Express app as a serverless function. Requests are limited to 4.5 MB (the API allows 1 MB), and the in-memory rate limiter counts per function instance.
- `VITE_` variables are baked in at build time — redeploy the frontend after changing them. Change server variables → redeploy the API.
- Supabase free projects pause after a week without activity; resume them from the dashboard.

## Testing

```bash
npm run check   # lint + server type check + 84 tests + client build (same as CI)
```

**Continuous integration:** [GitHub Actions](.github/workflows/ci.yml) runs on every pull request and push to `dev` and `main`, with two parallel jobs on Node 22 — *Server* (type check, tests) and *Client* (lint, build). No secrets are needed: the security tests use a fake, unreachable Supabase.

Server tests cover the job match and skill gap engine, analytics, interview recommendations, plan resolution, payment signatures, every protected endpoint's authentication, admin authorization, CORS, headers, rate limiting and input validation. See [SECURITY.md](SECURITY.md) for the database checks and the manual two-account test.

## Limitations

- Job match and skill gap scores are **rule-based** keyword matching against a 123-skill catalog, not AI predictions.
- Payments use **Razorpay Test Mode** only; Pro is simulated for 30 days with no recurring billing.
- The rate limiter is in memory, so each serverless instance has its own counter.
- Supabase's built-in email sends only to project team members (about 2 per hour); a custom SMTP provider is needed for real users.

## Git workflow

- `main` — stable, production-ready releases
- `dev` — integration branch; all feature PRs target `dev`
- `feature/*`, `bugfix/*` — created from `dev`
- `hotfix/*` — created from `main` for critical fixes

## License

[MIT](LICENSE)

## Author

Built by **Poojitha Bojanapu** — [GitHub](https://github.com/Poojitha1203)
