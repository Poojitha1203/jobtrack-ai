# Portfolio kit

Ready-to-use text for a portfolio site, resume and LinkedIn. Live demo: https://jobtrack-ai-poojitha.vercel.app

## Project card

**JobTrack AI** — Job application tracker and career management platform

A full-stack SaaS-style app for managing a job search: Kanban pipeline, resume-to-job matching, skill gap analysis, interview prep, analytics, test-mode subscriptions and an admin dashboard.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Express 5 · Supabase (Postgres, Auth, Storage, RLS) · Razorpay Test Mode · Recharts · Vercel

**Links:** [Live demo](https://jobtrack-ai-poojitha.vercel.app) · [Source code](https://github.com/Poojitha1203/jobtrack-ai)

Suggested cover image: a screenshot of the dashboard.

## Short description (about 50 words)

JobTrack AI helps job seekers organise every application in one place. It tracks applications on a drag-and-drop board, compares resumes with job descriptions to show missing skills, recommends interview questions and charts job-search progress. Built with React, TypeScript, Express and Supabase, with Row Level Security and test-mode payments.

## Resume bullets

- Built a full-stack job tracking platform with React 19, TypeScript, Express 5 and Supabase, covering 15+ features from a Kanban pipeline to analytics and an admin dashboard.
- Designed a Postgres schema with Row Level Security on every table and composite foreign keys, so the API queries as the signed-in user and cannot read another user's data.
- Wrote a rule-based skill-matching engine (123 skills with aliases, required vs preferred detection) that powers job match scores, skill gap priorities and interview recommendations.
- Integrated Razorpay Test Mode with server-side HMAC-SHA256 signature verification, plan limits enforced by the API, and an admin dashboard with role-based access control.
- Added an automated security suite (84 tests) checking authentication on every endpoint, admin authorization, CORS, headers, rate limiting and injection attempts; deployed client and API on Vercel.

## LinkedIn post

I just released **JobTrack AI v1.0.0** — a job application tracker I built to learn full-stack development end to end.

What it does:
- Tracks applications on a drag-and-drop Kanban board
- Compares your resume with a job description and lists missing skills
- Suggests interview questions for each job and tracks practice
- Shows analytics on response rates, sources and in-demand skills
- Has Free/Pro plans with Razorpay test-mode checkout and an admin dashboard

What I learned: Postgres Row Level Security, designing a REST API in TypeScript, verifying payments on the server, and writing security tests.

Live demo: https://jobtrack-ai-poojitha.vercel.app
Code: https://github.com/Poojitha1203/jobtrack-ai

#webdevelopment #react #typescript #supabase #fullstack

## Demo walkthrough (2 minutes)

1. Landing page → register → dashboard.
2. Add an application with a job description → drag it across the Kanban board.
3. Upload a resume → Job match on that application → show missing skills → Skill gap page.
4. Interview prep recommendations for the job.
5. Analytics charts.
6. Subscription → upgrade with UPI `success@razorpay` → Pro features unlock.
7. (Admin account) Admin overview and Users.
