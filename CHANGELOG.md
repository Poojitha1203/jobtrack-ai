# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Optional email alerts for due reminders, sent every 5 minutes by a Supabase-scheduled job through Resend. Off until a user turns them on in Settings.
- Automatic interview reminders 1 day and 1 hour before, kept in sync when an interview is rescheduled, renamed or cancelled.
- GitHub Actions CI: server type check and tests, client lint and build on every pull request and push to `dev` and `main`.
- `npm run check`, `npm test` and `npm run typecheck` root scripts.

## [1.0.0] — 2026-11-26

First public release.

### Added

- **Foundation:** npm workspaces monorepo with a React 19 + Vite + TypeScript client and an Express 5 + TypeScript API; design system, landing page, dashboard layout, sidebar and responsive navigation.
- **Authentication:** Supabase Auth registration, login, logout, password reset and protected routes; profiles created by a database trigger.
- **Database:** Postgres schema with Row Level Security on every table, ownership enforced with composite foreign keys, explicit Data API grants.
- **Applications:** CRUD with search, filters, sorting and pagination; company found or created by name.
- **Kanban board:** drag and drop between statuses with ordering saved in a single transaction.
- **Companies, interviews, calendar and reminders.**
- **Resumes:** PDF upload to private per-user storage, in-browser text extraction, default resume.
- **Job match and skill gap analyzers:** rule-based engine over a 123-skill catalog with aliases, required vs preferred detection and learning priorities.
- **Interview preparation:** 61-question bank across 10 categories, recommendations per job, practice tracking.
- **Analytics:** trends, response rate, funnel, sources, interviews by company and in-demand skills, with accessible chart colours and table views.
- **Subscriptions:** Free and Pro plans with API-enforced limits, Razorpay **Test Mode** checkout, server-side HMAC signature verification, cancel and downgrade, payment history.
- **Admin dashboard:** role-based access, user management (roles, plans), platform statistics and system overview.
- **Security:** rate limiting, security headers, CORS allow-list, strict validation, `no-store` API responses, automated API security tests, SQL configuration audit and `SECURITY.md`.
- **Deployment:** two Vercel projects (client and API) with SPA routing and security headers for the client. Live at <https://jobtrack-ai-poojitha.vercel.app>.

### Fixed

- API build on Vercel: `helmet` import now works with CommonJS typings (#18).

[1.0.0]: https://github.com/Poojitha1203/jobtrack-ai/releases/tag/v1.0.0
