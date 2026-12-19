# Admin dashboard

`/admin` is the studio dashboard for Hasib Venture. It is not linked from the public site. `/admin/login` is the only public admin page. Everything else redirects there until the session cookie is valid.

## Environment variables

Set these in the Vercel project for Production (and Preview, if you want the dashboard on preview deployments).

| Variable | Required for | Notes |
| --- | --- | --- |
| `POSTGRES_URL` | Blog, content, analytics | PostgreSQL connection string (`postgresql://...`). `DATABASE_URL` is accepted as a fallback. Use `sslmode=require` for a remote TLS server. |
| `DATABASE_URL` | Same as `POSTGRES_URL` | Used only when `POSTGRES_URL` is empty. |
| `BLOB_READ_WRITE_TOKEN` | Cover and image uploads | Vercel Blob read/write token. |
| `BLOG_API_TOKEN` | `POST/PUT/DELETE /api/blog/posts` and `POST /api/blog/upload` | Send as `Authorization: Bearer <token>`. See `docs/BLOG_API.md`. |
| `INDEXNOW_KEY` | Publish pings | Any long random string. The site serves it at `https://hasibventure.com/<INDEXNOW_KEY>.txt`. |
| `ADMIN_EMAIL` | Dashboard login | The only email that can sign in. |
| `ADMIN_PASSWORD_HASH` | Dashboard login | A bcrypt hash, not the raw password. |
| `ADMIN_SESSION_SECRET` | Session cookie | Long random string used to sign the httpOnly cookie. |

Generate a password hash locally (do not commit the password):

```bash
node -e "console.log(require('bcryptjs').hashSync('choose-a-long-password', 12))"
```

Generate a session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Create the tables:

```bash
psql "$POSTGRES_URL" -f db/migrations/001_posts.sql
psql "$POSTGRES_URL" -f db/migrations/002_admin.sql
```

The app also runs `CREATE TABLE IF NOT EXISTS` the first time a route needs a table.

## What the dashboard edits

- **Posts.** Draft and published blog posts. Publishing revalidates `/blog`, the post, `/rss.xml`, and `/sitemap.xml`, and pings IndexNow. The bearer-token API in `docs/BLOG_API.md` writes the same table.
- **Projects, services, testimonials.** Stored in `site_content`. Public pages read these rows and fall back to `data/case-studies.ts`, `data/services.ts`, and the Fiverr reviews when the database is empty or unreachable. Use an existing project or service id to override that item. A new id adds one. Hiding a row removes that id from the public list.
- **Analytics.** A first-party tracker records path, referrer host, country, city, and an anonymous visitor id. Country and city come from the `x-vercel-ip-country` and `x-vercel-ip-city` headers. Do Not Track (`DNT` / `Sec-GPC`, and `navigator.doNotTrack`) skips the write. The board shows live visitors from the last 5 minutes, today (Asia/Dhaka), 7 days, and 30 days, plus top pages, countries, cities, and referrers. It refreshes every 15 seconds.

The session cookie is named `hv_session`, is httpOnly, and is signed with `ADMIN_SESSION_SECRET`. Middleware rejects `/admin` except `/admin/login` when the cookie is missing or expired.
