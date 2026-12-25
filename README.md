<div align="center">

# Teen Research Association

**Helping high-school students find, publish and present research**

<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
<img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white">
<img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white">
<img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
<img alt="Supabase" src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white">

[Live site](https://danielh325.github.io/tra/) · [Portfolio](https://danielh325.github.io/eunchan/)

<img src="docs/preview.png" alt="Teen Research Association home page" width="100%">

</div>

## Overview

The website of the Teen Research Association. Students can look for research programs, read a student journal and learn about the conference.

## Highlights

- **Research opportunities** chosen for high-school students.
- **Student journal** with papers loaded from a database.
- **Conference hub** with speakers, workshops, a schedule and project submission.

## How it works

| Route | What it shows |
|---|---|
| `/` | Vision, programs, global reach, partners and FAQ |
| `/research-opportunities` | Research programs for teens |
| `/journal` | Papers from the Supabase `research_papers` table |
| `/conference` | Speakers, workshops, schedule and submissions |
| `/our-team` | The team |

It is a single-page app with client-side routing, built from reusable section components. The database schema is versioned in `supabase/migrations/`. A `SEOHead` component sets each page's title, description and Open Graph tags.

## Tech stack

TypeScript · React · Vite · Tailwind CSS · shadcn/ui · Supabase · Lovable (initial scaffolding)

## Getting started

```bash
git clone https://github.com/danielh325/teenresearchassociation.git
cd teenresearchassociation
npm install
npm run dev
```

The journal needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`. Every push to `main` deploys to GitHub Pages.

## Project structure

```
src/pages/             one file per route
src/components/        page sections and interface components
src/integrations/      Supabase client
supabase/migrations/   database schema
```

## Limitations

The journal shows no papers while its Supabase project is offline.

---

<div align="center">

**Eunchan (Daniel) Hwang** · BME + CS at Duke

[Portfolio](https://danielh325.github.io/eunchan/) · [GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
