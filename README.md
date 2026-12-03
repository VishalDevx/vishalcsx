# vishalcsx.dev

Personal portfolio of **Vishal Singh**, Backend & AI Engineer.
Live: https://vishalcsx.dev · Resume: [/resume](https://vishalcsx.dev/resume) · GitHub: [@VishalDevx](https://github.com/VishalDevx)

## Stack

- **Next.js 15 (App Router)**, React 19, TypeScript
- Tailwind CSS 4, Geist font, light/dark theme via `next-themes`. No animation libraries
- Pages are server components; the only client JS is the theme toggle, mobile menu and contact form
- Content lives in `data/*.json` and is statically rendered (SSG) per project and blog post
- Contact form → Resend API, with server-side validation and HTML escaping
- Vitest + Playwright, ESLint + Prettier, Husky + commitlint

## Architecture notes

| Concern | Approach |
| --- | --- |
| Content | JSON in `data/`, read at build time, so project/blog pages are pre-rendered |
| Admin panel | Off unless env vars are set. Login is checked server-side, then an HMAC-signed, httpOnly, `SameSite=Strict` session cookie is issued. `middleware.ts` guards every `/admin/*` and `/api/admin/*` route |
| Data API | `/api/data` serves only an allow-list of public files; `lib/data.ts` rejects any path that leaves `data/` |
| Security headers | HSTS, `nosniff`, `X-Frame-Options: DENY`, Referrer- and Permissions-Policy (`next.config.ts`) |
| SEO | Metadata API, JSON-LD `Person`, sitemap, RSS, robots |

> Admin edits write to `data/*.json` on disk, so use the admin panel locally and commit the changes. Serverless hosts like Vercel don't keep filesystem writes.

## Editing your content

| What | Where |
| --- | --- |
| Name, headline, highlighted words, bio, story bullets, location, timezone | `data/profile.json` (`headline`, `headlineHighlights`, `story`, `timezone`) |
| Jobs | `data/experience.json`. Set `"end": null` for your current role. The home and About pages, the role under your name and the search-engine data all read from this file |
| Projects | `data/projects.json` (see below) |
| Skills | `data/skills.json` |

Story bullets support links written as `[text](/projects/astra)`.

## Adding a project

Add an object to the array in `data/projects.json`. Only `slug`, `title` and `description` are required. Every other section on the case-study page appears only when its field is filled in.

```json
{
  "slug": "my-project",
  "title": "My Project — One-line tagline",
  "description": "One or two sentences shown on the card.",
  "category": "Backend",
  "techStack": ["Node.js", "PostgreSQL"],
  "imageUrl": "/projects/my-project.png",
  "liveUrl": "https://...",
  "githubUrl": "https://github.com/VishalDevx/my-project",
  "featured": true,

  "fullDescription": "Overview paragraph.",
  "domain": "The problem it solves.",
  "highlights": ["Bullet one", "Bullet two"],
  "architecture": "How it's built.",
  "challenges": "The hardest problem and how you solved it.",
  "architectureDecisions": [{ "decision": "Queue", "chosen": "BullMQ", "rejected": "Cron polling" }],
  "metrics": [{ "val": "40ms", "label": "p95 latency" }]
}
```

- The text before ` — ` in `title` is the project name, and the text after it is the tagline.
- Put screenshots in `public/projects/` (a 16:10 crop of the top of the page works best).
- The home page shows up to 4 projects, `featured` ones first, and `/projects` lists all of them.
- Projects created in the admin panel work too. Its `stack`/`image`/`points` fields are mapped to `techStack`/`imageUrl`/`highlights`.

## Run locally

```bash
cp .env.example .env.local   # fill in what you need
npm install
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E tests (Playwright) |
| `npm run lint` | ESLint |

## Environment

See [`.env.example`](.env.example). With no admin variables set, the admin panel stays disabled.
