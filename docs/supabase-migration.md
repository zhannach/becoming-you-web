# Standalone Supabase Migration & Email Auth Setup Guide

Becoming You has been detached from Lovable Cloud and configured to run against your own free **Supabase** project (PostgreSQL + Row-Level Security + built-in Email Auth).

---

## 1. Create your free Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account.
2. Click **New project**, pick a name (e.g. `becoming-you-web`), set a strong database password, and select the region closest to your users.
3. Wait ~1–2 minutes for PostgreSQL and Auth to finish provisioning.

> **Free-tier note:** Supabase's free plan includes 500 MB database storage and 50,000 monthly active users, and pauses a project after 7 days of zero database activity. You can resume a paused project in one click from the dashboard.

---

## 2. Apply the database migrations & seed data

All schema definitions, Row-Level Security (RLS) policies, profile triggers, and seeded content live in [`supabase/migrations/`](../supabase/migrations/):

- `20261229000001_initial_schema.sql` — Tables (`profiles`, `exercises`, `workouts`, `tracker_profiles`, `weigh_ins`, `workout_days`, `bookings`), RLS policies, and the `on_auth_user_created` profile trigger.
- `20261229000002_seed_workouts.sql` — All 26 Beyond Recovery workouts.
- `20261229000003_seed_exercises.sql` — All 42 postpartum recovery exercises across Phases 1–4 (days 0–365).

### Option A — Supabase CLI (recommended)

```bash
npm install -g supabase
supabase login
supabase link --project-ref <YOUR_PROJECT_REF>
supabase db push
```

*(Find `<YOUR_PROJECT_REF>` in Supabase Dashboard → **Project Settings → General → Reference ID**.)*

### Option B — Supabase Dashboard SQL Editor (no CLI required)

1. Open **SQL Editor** in your Supabase Dashboard.
2. Run each file in `supabase/migrations/` in order (`000001`, then `000002`, then `000003`). All three scripts are idempotent and safe to re-run.

### Optional: Exporting any extra rows from Lovable Cloud

The old Lovable Cloud endpoint (`aozahroakirfyzoswcpv.supabase.co`) no longer resolves via DNS, so the seed migration uses the 38 exercises and 26 workouts preserved in this repository (plus the 4 staple exercises referenced by the progression windows). If you can still open the old database inside Lovable's UI and want to copy any custom rows or video IDs you added directly in Lovable, run this in Lovable's SQL console and import the result into your new project:

```sql
SELECT day_from, day_to, phase, delivery, title, focus, description, steps,
       duration_minutes, sort_order, video_youtube_id, video_title,
       video_channel, video_start_seconds
FROM public.exercises
ORDER BY day_from, sort_order;
```

---

## 3. Configure environment variables

Copy `.env.example` to `.env` locally (`.env` is gitignored):

```bash
cp .env.example .env
```

In Supabase Dashboard → **Project Settings → API** (or **API Keys**), copy:
- **Project URL** → `VITE_SUPABASE_URL`
- **Publishable key** (or legacy **anon public** key) → `VITE_SUPABASE_PUBLISHABLE_KEY`

```env
VITE_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_PUBLISHABLE_OR_ANON_KEY"
```

When deploying to **Vercel** or **Netlify**, add the same two environment variables in your host's project settings. (`vercel.json` and `public/_redirects` are already included so client-side auth routes like `/auth/callback` and `/reset-password` never 404 on reload.)

---

## 4. Configure Supabase Email Authentication

In Supabase Dashboard → **Authentication**:

1. **Providers → Email**:
   - Ensure **Enable Email provider** is ON.
   - Ensure **Confirm email** is ON.
   - Set **Minimum password length** to `8`.
2. **URL Configuration**:
   - **Site URL**: `http://localhost:8080` while developing (switch to your production domain, e.g. `https://becoming-you.vercel.app`, when live).
   - **Redirect URLs**: Add both local and production callback URLs:
     - `http://localhost:8080/auth/callback`
     - `http://localhost:8080/reset-password`
     - `https://YOUR_DOMAIN/auth/callback`
     - `https://YOUR_DOMAIN/reset-password`

---

## 5. Production email delivery (Free Resend SMTP)

Supabase's built-in mailer is intended for development only and is capped at **2 auth emails per hour**. Before inviting real users:

1. Create a free account at [resend.com](https://resend.com) (3,000 emails/month free).
2. Verify your sender domain (or use Resend's verified domain) and create an API key.
3. In Supabase Dashboard → **Project Settings → Authentication → SMTP Settings**, enable **Custom SMTP**:
   - **Host**: `smtp.resend.com`
   - **Port**: `465` (or `587`)
   - **Username**: `resend`
   - **Password**: your Resend API key (`re_...`)
   - **Sender email**: e.g. `noreply@yourdomain.com`
   - **Sender name**: `Becoming You`

---

## 6. Verification checklist

After starting the app locally (`npm run dev`), verify the full end-to-end flow:

1. **Public content loads:** Visit `/journey` and `/beyond-recovery` — exercises and workouts load from your new Supabase project.
2. **Guest sync:** While signed out, add a weigh-in on `/tracker` and click **I moved today** on `/beyond-recovery`.
3. **Sign up & confirm:** Register on `/register`, verify you see the "Check your email" confirmation screen, click the email confirmation link (`/auth/callback`), and confirm you land signed in on `/account` with your name populated from `public.profiles`.
4. **Profile editing:** Click **Edit profile** on `/account`, update your name or practice type, reload the page, and confirm the change persists.
5. **Guest data synced:** Revisit `/tracker` and `/beyond-recovery` — your earlier guest weigh-in and moved day are now saved in Supabase.
6. **Password reset:** Log out, visit `/forgot-password`, click the reset link (`/reset-password`), set a new password, and log in with it.
