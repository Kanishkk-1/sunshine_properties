# Supabase setup for Sunshine Properties

Connect your hosted site to Supabase so **properties** and **photos** persist across deploys.

---

## Step 1 — Create a Supabase project

1. Go to [https://supabase.com](https://supabase.com) and sign in (free tier is fine).
2. Click **New project**.
3. Pick a name (e.g. `sunshine-properties`), set a database password, choose a region close to India (e.g. Mumbai/Singapore).
4. Wait ~2 minutes for the project to finish provisioning.

---

## Step 2 — Run the database schema

1. In your Supabase project, open **SQL Editor** (left sidebar).
2. Click **New query**.
3. Copy the entire contents of `supabase/schema.sql` from this repo and paste it.
4. Click **Run**. You should see “Success”.

This creates:
- `properties` table (all listings)
- `property-images` storage bucket (photos)

---

## Step 3 — Copy your API keys

1. Go to **Project Settings** → **API**.
2. Copy these values:

| Supabase label | Put in `.env.local` as |
|----------------|------------------------|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| anon public | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| service_role (secret) | `SUPABASE_SERVICE_ROLE_KEY` |

⚠️ **Never** put `SUPABASE_SERVICE_ROLE_KEY` in client-side code or commit it to GitHub. Only use it in server env vars (Vercel → Settings → Environment Variables).

---

## Step 4 — Local `.env.local`

Create `.env.local` in the project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Admin login
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
ADMIN_SECRET=long-random-string

# Site URL (production)
NEXT_PUBLIC_SITE_URL=https://www.sprcaltys.com
```

Restart the dev server:

```bash
npm run dev
```

---

## Step 5 — First visit seeds your 55 buildings

1. Open `http://localhost:3000/admin` and log in.
2. On first load, the app **automatically inserts** all 55 buildings from the codebase into Supabase.
3. Upload a photo on any property → it goes to **Supabase Storage** and shows on the live site.

The admin header will show **Database: Supabase** when connected.

---

## Step 6 — Deploy (Vercel / hosting)

Add the same environment variables in your host’s dashboard:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SECRET`
- `NEXT_PUBLIC_SITE_URL`

Redeploy. Properties and photos now survive every deploy.

---

## Without Supabase (local only)

If Supabase env vars are missing, the app falls back to:
- `data/properties.json` for listings
- `public/uploads/properties/` for images

Fine for local testing; **not** suitable for Vercel/serverless hosting.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Admin shows “Database: Local file” | Check `.env.local` has all 3 Supabase vars; restart `npm run dev` |
| “relation properties does not exist” | Run `supabase/schema.sql` in SQL Editor |
| Photo upload fails | Confirm `property-images` bucket exists (schema creates it) |
| Images don’t load | Check `NEXT_PUBLIC_SUPABASE_URL` matches your project |
