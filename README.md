# Teen Research Association — Website

Source for **[danielh325.github.io/teenresearchassociation](https://danielh325.github.io/teenresearchassociation)**. The site helps high-school students find research opportunities, publish in a student journal, and attend a research conference.

## Pages
| Route | What it does |
|---|---|
| `/` | Landing page: vision, programs, global reach, partners, FAQ |
| `/research-opportunities` | Curated research programs for teens |
| `/journal` | Student research journal, with papers loaded live from a Supabase `research_papers` table |
| `/conference` | Conference hub: speakers, workshops, schedule, project submission |
| `/our-team` | Team page |

## How it's built
- A **single-page app** in React and TypeScript with client-side routing.
- UI is made of reusable section components (`HeroSection`, `ProgramsSection`, `conference/*`), styled with Tailwind CSS and shadcn/ui.
- **Supabase** provides Postgres and storage for the journal. The schema is versioned in `supabase/migrations/`.
- **SEO:** a `SEOHead` component sets per-page titles, descriptions and Open Graph tags, and the repo includes `sitemap.xml` and `robots.txt`.

## Tech stack
TypeScript · React · Vite · Tailwind CSS · shadcn/ui · Supabase · Lovable (initial scaffolding)

## Run locally
```bash
npm install
npm run dev
```
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env` to enable the journal.
