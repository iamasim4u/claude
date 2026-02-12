# Architecture & Design Decisions

## Stack Choices

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 15 (App Router) | Server components, API routes, and static optimization in one framework |
| Language | TypeScript | Type safety reduces bugs across full stack |
| CSS | Tailwind CSS + CSS custom properties | Utility-first with theme variables for light/dark mode |
| Database | PostgreSQL (Neon for production) | Reliable, Prisma-supported, free tier on Neon |
| ORM | Prisma | Type-safe database access, migrations, seeding |
| Auth | NextAuth v4 with Google provider | Simple OAuth, Prisma adapter, session management |
| Markdown | react-markdown + rehype-sanitize | Safe rendering, no XSS from user content or admin content |
| Validation | Zod | Runtime schema validation for all API inputs |

## Content Model

- **Every Work has 1+ Sections.** A poem has 1 section. A novel has many sections (chapters).
- Content is stored as Markdown text in the database — NOT as files or PDFs.
- This allows full rendering control, prevents direct download, and enables consistent typography.

## Authentication

- **Google OAuth only** — no email/password. Simplifies security (no password storage, no reset flows).
- Admin access is controlled by `ADMIN_EMAILS` env var — comma-separated list of Google emails.
- No role column in the database; admin check happens at runtime via env var. This means changing admins requires redeployment (env var change), which is appropriate for a personal site.

## Rate Limiting

- **In-memory rate limiter** for MVP. Each serverless instance maintains its own counter.
- **Limitation:** On Vercel (serverless), each function invocation may run in a separate instance. The rate limiter is per-instance, so a determined user could bypass it by hitting different instances.
- **Mitigation for production:** Replace with Upstash Redis rate limiting. Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` env vars, then use `@upstash/ratelimit`.
- Current config: 5 comments per 10 minutes per user, with IP fallback.

## Cover Images

- Cover images are stored as URLs (optional field on Work model).
- No file upload implementation — admin enters a URL (e.g., from Cloudinary, Imgur, or any CDN).
- This avoids needing Vercel Blob or Cloudinary SDK setup for MVP. The UI handles missing images gracefully.

## Anti-Copy Measures

- No "Download", "Export", or "Print" buttons anywhere in the UI.
- Reader content has `user-select: none` CSS (subtle discouragement).
- Print media query hides content and shows a message.
- Bilingual copyright footer on every reader page.
- **Acknowledged limitation:** Websites cannot fully prevent copying, screenshots, or browser devtools. These measures remove the most convenient download mechanisms.

## Internationalization (i18n)

- **Client-side locale switching** via React context + localStorage.
- Not using Next.js middleware-based i18n (path prefixes like `/en/`, `/ar/`) to keep URLs clean.
- All UI strings are in a single `translations` object in `src/lib/i18n.ts`.
- Content language is a property of each Work — readers see the content in whatever language the author wrote it in. The UI language (labels, buttons) switches independently.

## Typography

- **Inter** for English text — clean, highly legible, excellent for both UI and body text.
- **Noto Naskh Arabic** for Arabic text — Google's comprehensive Arabic font with proper glyph rendering.
- Fonts loaded via Google Fonts CDN in globals.css.
- Arabic text gets increased line-height (+0.1) for readability.

## Theme System

- Two themes: "Midnight Library" (dark, default) and "Ivory Paper" (light).
- Implemented via CSS custom properties + Tailwind `dark` class.
- Theme preference stored in localStorage.
- Default is dark mode ("Midnight Library") as the primary experience.

## Database

- Using Prisma's `cuid()` for all IDs — URL-safe, unique, sortable.
- `ReadingProgress` uses a unique constraint on `[userId, workId]` — one progress entry per user per work, updated with the latest section.
- `CommentReport` has a unique constraint on `[commentId, userId]` — one report per user per comment (upserted on repeated reports).
- `AdminActionLog` is append-only — no updates or deletes. Provides audit trail.

## Deployment

- **Vercel** for hosting — zero-config Next.js deployment.
- **Neon** for PostgreSQL — free tier, connection pooling, compatible with Prisma.
- Build command runs `prisma generate && prisma migrate deploy && next build` — migrations run automatically on every deployment.
- `NEXTAUTH_SECRET` must be generated with `openssl rand -base64 32`.
