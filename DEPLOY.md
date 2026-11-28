# Deploy guide — castroai.com

One-time setup: Neon database → Vercel project + Blob store → domain → first deploy.

---

## 1. Neon (Postgres)

1. Sign up at [neon.tech](https://neon.tech) (free, no card required).
2. Create a new project — name it `castroai`, region closest to you.
3. In the project dashboard, go to **Connection string** and copy the `psql` / `postgres://` string.
4. Keep it handy for step 3.

---

## 2. Vercel project

1. Sign up / log in at [vercel.com](https://vercel.com).
2. Click **Add New → Project** and import this GitHub repository.
3. Leave the framework preset as **Next.js**, root directory as `/`.
4. **Do not deploy yet** — set env vars first (step 3).

---

## 3. Environment variables on Vercel

In your Vercel project → **Settings → Environment Variables**, add:

| Variable | Value | Notes |
|---|---|---|
| `POSTGRES_URL` | `postgres://…` | From Neon — include `?sslmode=require` |
| `PAYLOAD_SECRET` | 32-char random string | `openssl rand -hex 32` |
| `NEXT_PUBLIC_SITE_URL` | `https://castroai.com` | No trailing slash |

Leave `BLOB_READ_WRITE_TOKEN` for now — set it after the Blob store is created (step 4).

---

## 4. Vercel Blob store

1. In your Vercel project → **Storage → Create Database → Blob**.
2. Name it `castroai-media`, region closest to your Neon region.
3. Vercel auto-sets `BLOB_READ_WRITE_TOKEN` in your project's environment — verify it appears under **Settings → Environment Variables**.

---

## 5. First deploy

Trigger a deploy (push to `main` or click **Redeploy** in Vercel). Vercel will:
1. Run `next build` (which compiles Payload).
2. On the first request to `/admin`, Payload auto-runs migrations to create the Postgres schema.

> **If you need to run migrations manually:**
> ```bash
> npx pnpm@10 payload migrate
> ```
> Set `POSTGRES_URL` and `PAYLOAD_SECRET` in your local `.env` first.

---

## 6. Create the first admin user

1. Visit `https://castroai.com/admin`.
2. Payload shows a "Create first user" form — fill it in. This is your admin account.

---

## 7. Domain (castroai.com)

1. In Vercel → **Settings → Domains**, click **Add Domain** and enter `castroai.com`.
2. Vercel will show you DNS records to add:
   - **A record** for `castroai.com` → Vercel's IP (shown in the UI)
   - **CNAME** for `www.castroai.com` → `cname.vercel-dns.com`
3. Add these at your domain registrar (Namecheap, Cloudflare, etc.).
4. DNS propagation takes a few minutes to a few hours.

---

## 8. Local development

```bash
# Copy the example env file and fill in your values
cp .env.example .env

# Install dependencies
npx pnpm@10 install

# Start the dev server (Payload + Next.js together)
npx pnpm@10 dev
```

Open [http://localhost:3000](http://localhost:3000) for the site and
[http://localhost:3000/admin](http://localhost:3000/admin) for the Payload admin.

> **Local database:** The `.env` default points to `postgres://postgres:…@127.0.0.1/castroai`.
> Run a local Postgres instance (e.g. via `docker compose up -d`) or point `POSTGRES_URL` at
> your Neon connection string for local dev.

---

## 9. Ongoing deploys

Push to `main` → Vercel builds and deploys automatically.

When you change the Payload schema (add/remove fields or collections), run migrations:
```bash
# Locally, against your Neon DB
npx pnpm@10 payload migrate:create   # generates a new migration file
npx pnpm@10 payload migrate          # applies pending migrations
```
Commit the generated migration file and deploy. Vercel runs `next build`; Payload applies
any pending migrations on first request to `/admin`.
