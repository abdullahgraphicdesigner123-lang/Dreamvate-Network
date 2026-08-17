# Dreamvate Network Backend Setup

The repository now keeps the existing public React/Vite experience intact while adding a protected `/admin` workspace, Vercel serverless endpoints, and a Supabase/PostgreSQL data layer.

## 1. Create the database

Create a Supabase project, open the SQL Editor, and run the complete contents of [`supabase/schema.sql`](./supabase/schema.sql). The schema creates tables for leads, services, portfolio projects, testimonials, and website settings. Row Level Security is enabled; application reads and writes go through the protected server-side API.

## 2. Create the first admin account

In Supabase Authentication, create one user with the email address that will be assigned to `ADMIN_EMAIL`. Use a strong password and keep public signups disabled after creating the account. The API checks the signed-in user’s email against `ADMIN_EMAIL`, so only this initial account can enter the dashboard.

## 3. Configure local or Vercel environment variables

Copy `.env.example` to `.env.local` for local work, or add the same values under the Vercel project’s Environment Variables settings. `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are browser-safe values. `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, and the email variables are server-only and must never use the `VITE_` prefix.

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes | Supabase URL exposed to the browser client. |
| `VITE_SUPABASE_ANON_KEY` | Yes | Public Supabase key used to establish the login session. |
| `SUPABASE_URL` | Yes | Server-side Supabase URL. |
| `SUPABASE_ANON_KEY` | Yes | Used by the API to validate the user token. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only trusted database access; never expose it client-side. |
| `ADMIN_EMAIL` | Yes | The single authorized admin email address. |
| `RESEND_API_KEY` | No | Enables email notifications for new leads. |
| `ADMIN_NOTIFICATION_EMAIL` | No | Notification recipient; defaults to `ADMIN_EMAIL`. |
| `RESEND_FROM_EMAIL` | No | Verified sender identity for Resend. |

## 4. Email notifications

New leads are always saved first. If the optional Resend variables are configured, the API sends a plain-text notification to the admin after the database insert. A notification failure is logged server-side and does not discard a successfully saved lead.

## 5. Run and verify locally

Install dependencies and start the public Vite site with:

```bash
npm install
npm run dev
```

The public website remains available at `/`. The admin client is available at `/admin`, provided the browser-safe Supabase variables are present. Before pushing changes, run:

```bash
npx tsc --noEmit
npm run build
```

The Vercel deployment automatically detects the `api/` serverless functions. `vercel.json` rewrites direct `/admin` visits to the existing single-page entry point without affecting `/api/*` or public website routes.

## 6. API surface

| Endpoint | Access | Purpose |
| --- | --- | --- |
| `POST /api/leads` | Public | Validates and stores a contact inquiry, then optionally emails the admin. |
| `GET /api/leads` | Admin token | Lists leads in newest-first order. |
| `PATCH /api/leads?id=...` | Admin token | Changes a lead status to `new`, `contacted`, or `completed`. |
| `DELETE /api/leads?id=...` | Admin token | Deletes a lead. |
| `GET /api/admin?resource=dashboard` | Admin token | Returns KPI counts and recent leads. |
| `GET /api/admin?resource=services\|portfolio\|testimonials\|settings` | Admin token | Loads management data. |
| `POST/PATCH/DELETE /api/admin?...` | Admin token | Creates, updates, or deletes management records. |

No private database credential is included in the repository. The committed `.env.example` contains placeholders only.
