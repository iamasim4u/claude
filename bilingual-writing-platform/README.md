# Bilingual Writing Platform

A minimal, production-ready bilingual (English + Arabic) writing platform for publishing poems, stories, and novels with reader comments.

**Note on content protection:** This platform does not provide "Download", "Export", or "Print" buttons. Content is rendered in-browser from the database. However, websites cannot fully prevent copying, screenshots, or browser developer tools. This design removes the most convenient download mechanisms.

## Features

- **Bilingual UI** — Full English + Arabic interface with RTL support
- **Content types** — Poems, short stories, articles, novels (multi-chapter)
- **Premium reader** — Adjustable font size, light/dark theme, responsive typography
- **Comments** — Per-section comments with rate limiting and moderation
- **Google OAuth** — Simple sign-in, no passwords
- **Admin panel** — Create/edit/publish works, manage chapters, moderate comments
- **Reading progress** — "Continue reading" for logged-in users

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma ORM
- NextAuth (Google provider)
- Deployment: Vercel + Neon PostgreSQL

---

## Local Development

### Prerequisites

- Node.js 18+
- Docker (for local PostgreSQL)
- Google OAuth credentials (see below)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env
# Edit .env with your values (see Environment Variables below)

# 3. Start local PostgreSQL
docker compose up -d

# 4. Run database migrations
npx prisma migrate dev

# 5. Seed sample content
npm run db:seed

# 6. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/writing_platform?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
ADMIN_EMAILS="your-email@gmail.com"
NEXT_PUBLIC_SITE_NAME="Your Site Name"
NEXT_PUBLIC_AUTHOR_NAME="Your Name"
```

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

---

## Make It Live (Non-Technical Deployment Guide)

### Step A: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **Select a Project** → **New Project** → name it (e.g., "My Writing Site") → **Create**
3. In the left sidebar, go to **APIs & Services** → **OAuth consent screen**
4. Choose **External** → **Create**
5. Fill in:
   - App name: your site name
   - User support email: your email
   - Developer contact: your email
6. Click **Save and Continue** through the remaining steps (no scopes needed)
7. Go to **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth Client ID**
8. Application type: **Web application**
9. Name: anything (e.g., "Writing Platform")
10. **Authorized JavaScript origins** — add both:
    - `http://localhost:3000`
    - `https://YOUR_VERCEL_DOMAIN.vercel.app` (add this after you know your Vercel URL)
11. **Authorized redirect URIs** — add both:
    - `http://localhost:3000/api/auth/callback/google`
    - `https://YOUR_VERCEL_DOMAIN.vercel.app/api/auth/callback/google`
12. Click **Create** and copy the **Client ID** and **Client Secret**

### Step B: Create PostgreSQL Database (Neon)

1. Go to [neon.tech](https://neon.tech/) and sign up (free)
2. Click **Create Project**
3. Choose a region close to your audience
4. Copy the **connection string** — it looks like:
   ```
   postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
5. This is your `DATABASE_URL`

### Step C: Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com/) and sign up / log in
3. Click **Add New** → **Project** → **Import** your GitHub repo
4. In the **Environment Variables** section, add:

   | Variable | Value |
   |----------|-------|
   | `DATABASE_URL` | Your Neon connection string |
   | `NEXTAUTH_URL` | `https://YOUR_PROJECT.vercel.app` (Vercel will tell you the URL) |
   | `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` and paste the result |
   | `GOOGLE_CLIENT_ID` | From Google Cloud Console |
   | `GOOGLE_CLIENT_SECRET` | From Google Cloud Console |
   | `ADMIN_EMAILS` | Your Google email (comma-separated for multiple) |
   | `NEXT_PUBLIC_SITE_NAME` | Your site name |
   | `NEXT_PUBLIC_AUTHOR_NAME` | Your author name |

5. Click **Deploy**
6. The build will automatically run database migrations

**After first deploy:**
- Go back to Google Cloud Console and add your Vercel URL to the OAuth authorized origins and redirect URIs
- Redeploy if needed (Vercel dashboard → Deployments → Redeploy)

**Seed data (optional):**
After deployment, you can seed sample content by running from your local machine:
```bash
DATABASE_URL="your-neon-connection-string" npx tsx prisma/seed.ts
```

### Step D: Troubleshooting

#### `redirect_uri_mismatch` error on Google sign-in
- Go to Google Cloud Console → Credentials → your OAuth client
- Make sure **Authorized redirect URIs** includes exactly:
  `https://YOUR_VERCEL_DOMAIN.vercel.app/api/auth/callback/google`
- The URL must match exactly — no trailing slash, correct protocol (https)
- Changes can take a few minutes to propagate

#### Wrong `NEXTAUTH_URL`
- `NEXTAUTH_URL` must match your production URL exactly
- For Vercel: `https://your-project.vercel.app`
- For custom domain: `https://yourdomain.com`
- Do NOT include a trailing slash

#### Missing `NEXTAUTH_SECRET`
- Generate with: `openssl rand -base64 32`
- Must be set in Vercel environment variables
- Without it, sessions will not work

#### Prisma migration failures
- Ensure `DATABASE_URL` is correct and the database is accessible
- The build command runs `prisma migrate deploy` automatically
- For fresh databases, migrations create all tables automatically
- If stuck, you can reset: connect to Neon dashboard → SQL Editor → `DROP SCHEMA public CASCADE; CREATE SCHEMA public;`

#### Admin access not working
- Check `ADMIN_EMAILS` env var contains your exact Google email (case-insensitive)
- Multiple admins: separate with commas, no spaces around emails
- Example: `admin@gmail.com,editor@gmail.com`
- You must sign in with Google using one of these email addresses
- After changing env vars, redeploy on Vercel

#### Fonts not loading / Arabic text broken
- Fonts are loaded from Google Fonts CDN — check your network/firewall
- Arabic text requires the `Noto Naskh Arabic` font to render correctly
- If behind a restrictive firewall, consider self-hosting the fonts

---

## Project Structure

```
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Sample content seeder
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   ├── comments/      # Comment CRUD + reporting
│   │   │   ├── reading-progress/ # Reading progress tracking
│   │   │   └── admin/         # Admin CRUD (works, sections, comments)
│   │   ├── admin/             # Admin pages
│   │   ├── works/             # Browse works page
│   │   ├── w/[workSlug]/      # Work detail + reader pages
│   │   ├── me/                # User profile
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles + theme variables
│   ├── components/            # Shared components
│   ├── lib/                   # Utilities (auth, prisma, i18n, etc.)
│   └── types/                 # TypeScript declarations
├── DECISIONS.md               # Architecture decisions
├── DESIGN_NOTES.md            # Design system documentation
├── docker-compose.yml         # Local PostgreSQL
├── .env.example               # Environment variable template
└── package.json
```

## Admin Usage

1. Sign in with a Google account listed in `ADMIN_EMAILS`
2. Navigate to `/admin` (link appears in header for admins)
3. Create a Work (poem, short story, article, or novel)
4. Add Sections (chapters) to the Work
5. Publish when ready — toggle published status on both Work and Sections

### Content Tips

- Write content in **Markdown** format
- For poems: use line breaks for verses, blank lines for stanzas
- For novels: create one Section per chapter, set `orderIndex` for ordering
- Short pieces (poems, articles): typically one Section with the same title as the Work
