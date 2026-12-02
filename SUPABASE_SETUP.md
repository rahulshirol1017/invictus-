# INVICTUS TECH CLUB — Supabase Backend & Deployment Guide

This guide explains how to connect your existing **Supabase Free Plan** project to this codebase in **Google Antigravity** (or locally) and deploy the database schema, Row Level Security (RLS), Edge Functions, and private administrator access.

> **Important:** The backend only becomes active once you configure your Supabase project variables and deploy the SQL migration and Edge Functions below.

---

## 1. Environment Variables Separation

Never place secret keys (`SUPABASE_SERVICE_ROLE_KEY` or database passwords) inside frontend files or `VITE_*` variables.

### A. Frontend Environment Variables (`.env` — safe for browser)
Copy `.env.example` to `.env` and fill in your values from **Supabase Dashboard -> Project Settings -> API**:

```env
VITE_SUPABASE_URL="https://YOUR-PROJECT-REF.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY"
VITE_ADMIN_PORTAL_PATH="/__invictus-admin-desk"
```

- `VITE_SUPABASE_URL`: Your project URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: Your Supabase publishable / `anon` key.
- `VITE_ADMIN_PORTAL_PATH`: Private path known only to organisers (customize this path before building/deploying, e.g. `/invictus-org-74x9`). It is never linked on the public website.

### B. Server-Side Secrets (Supabase Edge Functions ONLY)
Configure these in **Supabase Dashboard -> Edge Functions -> Secrets** or via CLI (`never` prefix with `VITE_`):

```bash
supabase secrets set \
  SUPABASE_SERVICE_ROLE_KEY="YOUR_SUPABASE_SERVICE_ROLE_KEY" \
  ALLOWED_ORIGIN="https://your-production-domain.com"
```

- `SUPABASE_URL` is automatically injected by Supabase inside Edge Functions.
- `SUPABASE_SERVICE_ROLE_KEY` stays strictly inside Edge Functions so browser visitors can never read or bypass Row Level Security.
- `ALLOWED_ORIGIN` restricts CORS origins on production Edge Function responses (comma-separated if you have multiple domains, e.g. `https://invictus.example.com,http://localhost:3000`).

---

## 2. Database Migration & RLS Setup

The database migration lives at:

```
supabase/migrations/001_initial_schema.sql
```

It creates:
- `public.teams` (`registration_id` generated atomically via `team_registration_seq`, normalized duplicate team-name protection, domain/status constraints, unlimited initial registrations, zero 16-team registration limit)
- `public.team_members` (enforces **exactly 3 members** per team and **1 team leader**, plus duplicate email/mobile prevention)
- `public.admin_profiles` (links authorised administrators to `auth.users`)
- Strict RLS policies blocking all public `SELECT`, `UPDATE`, `DELETE`, and direct `INSERT` access
- `public.register_team_with_members` RPC (atomic transaction called exclusively by `register-team` using `service_role`)
- `public.admin_update_team_status` RPC + trigger (`pg_advisory_xact_lock` ensuring race-condition-free **16-team shortlist limit**)

### Deploy SQL Migration
**Option A — Supabase CLI:**
```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

**Option B — Supabase Dashboard SQL Editor:**
1. Open **SQL Editor** in your Supabase Dashboard.
2. Paste the full contents of `supabase/migrations/001_initial_schema.sql`.
3. Click **Run**.

---

## 3. Deploy Supabase Edge Functions

Two Edge Functions are included:
1. `supabase/functions/register-team/index.ts` — Validates team details, exact 3 members, 1 leader, and ideation fields; prevents duplicates; atomically saves records and returns the unique `INV-XXXX` registration ID.
2. `supabase/functions/admin-portal/index.ts` — Verifies the caller's Supabase Auth JWT and confirms their `admin_profiles` membership before serving registrations, stats, CSV data, or status/shortlist updates.

Deploy both functions:
```bash
supabase functions deploy register-team --no-verify-jwt
supabase functions deploy admin-portal --no-verify-jwt
```

> `admin-portal` enforces strict bearer token + `auth.getUser(token)` + `admin_profiles` verification inside the function on every request.

---

## 4. Secure First Administrator Setup (No Public Signup)

Public administrator signup is intentionally disabled. Create administrators manually from the Supabase Dashboard:

1. Go to **Supabase Dashboard -> Authentication -> Users -> Add User** -> **Create new user**.
2. Enter the organiser's email and strong password, and mark **Auto Confirm User** as checked.
3. Copy the newly created user's **UUID** (`id` column in the Users table).
4. Open **SQL Editor** and grant admin access in `public.admin_profiles`:

```sql
INSERT INTO public.admin_profiles (id, full_name, role)
VALUES (
  'PASTE-AUTH-USER-UUID-HERE',
  'Organiser Name',
  'super_admin'
);
```

### Adding Additional Administrators Later
Repeat steps 1–4 for each organiser using `'admin'` (or `'super_admin'`) as the `role`. Only users present in `public.admin_profiles` can sign in to the private organiser portal and query registrations.

---

## 5. Accessing the Private Admin Portal

1. The public site contains **zero links or references** to the admin portal.
2. Organisers navigate directly to:
   ```
   https://your-domain.com/<YOUR_VITE_ADMIN_PORTAL_PATH>
   ```
   (Default if `VITE_ADMIN_PORTAL_PATH` is unset: `/__invictus-admin-desk`)
3. Sign in with the email and password created in Section 4.

---

## 6. Local Development & Continuation in Google Antigravity

```bash
npm install
cp .env.example .env
# Fill VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, and VITE_ADMIN_PORTAL_PATH in .env
npm run dev
```

For single-page route fallback (`/__invictus-admin-desk` and `/rules`) on static hosts (Vercel, Netlify, Cloudflare Pages), configure standard SPA rewrites so unknown paths serve `index.html`.
