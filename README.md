# anishshirodkar.me

Personal site. Next.js App Router, TypeScript, Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run lint                 # eslint
npm run typecheck            # tsc --noEmit
```

## Routes

| Route | What |
| --- | --- |
| `/` | Hero, four featured projects, skills, experience preview |
| `/about` | Bio and avatar, education, skills, certifications |
| `/projects` | All thirteen projects, category filters, hackathons, GitHub contribution calendar |
| `/projects/[slug]` | Individual project detail |
| `/experience` | Roles, copyright registration, teaching and leadership |
| `/resume` | PDF view / download / desktop preview |
| `/misc` | Bookshelf, art wall |
| `/api/readme/[slug]` | Sanitized README HTML for the dialog |

Permanent redirects preserve older deep links:

```
/writing        -> /misc
/publications   -> /experience#publications
/leadership     -> /experience#leadership
/certifications -> /about#certifications
```

## Where things live

| Path | What |
| --- | --- |
| `data/profile.ts` | Name, headline, links, resume and avatar flags |
| `data/projects.ts` | Thirteen projects, covers, stacks, hackathons, verified demo links |
| `data/experience.ts` | Roles, copyright, teaching, leadership |
| `data/skills.ts` | Tool groups, education, certifications |
| `data/books.ts`, `art.ts` | Misc content |
| `data/documents.ts` | Supporting proof documents for certifications and leadership |
| `data/readme-snapshots/` | Committed README fallback snapshots |
| `lib/readme.ts` | Fetch + snapshot fallback |
| `lib/markdown.ts` | Sanitized markdown to HTML pipeline |
| `lib/github.ts` | Server-side GitHub stats (cached 6h) |
| `lib/github-contributions.ts` | Contribution calendar data, GraphQL first, public mirror fallback |
| `components/GitHubActivity.tsx` | Contribution calendar with year / 90-day ranges and 2D / 3D views |
