<div align="center">

# Teen Research Association

**Helping high-school students find, publish and present research**

[Eunchan Hwang](https://eunchan.dev)

<a href="https://danielh325.github.io/tra/"><img alt="Live site: danielh325.github.io/tra" src="https://img.shields.io/badge/Live%20site-danielh325.github.io%2Ftra-0B4F8A?style=flat-square"></a>

<img src="docs/preview.png" alt="Teen Research Association home page" width="100%">

</div>

**In short:** the website of the Teen Research Association, where students can look for research programs, read a student journal and learn about the conference.

**Built with** TypeScript · React · Vite · Tailwind CSS · Supabase · Lovable

## Highlights

- **Research opportunities** chosen for high-school students.
- **Student journal** with papers loaded from a database.
- **Conference hub** with speakers, workshops, a schedule and project submission.

## How it works

| Page | What it shows |
|---|---|
| `/` | Vision, programs, global reach, partners and FAQ |
| `/research-opportunities` | Research programs for teens |
| `/journal` | Papers from the Supabase `research_papers` table |
| `/conference` | Speakers, workshops, schedule and submissions |
| `/our-team` | The team |

The database schema is versioned in `supabase/migrations/`. Each page sets its own title, description and social preview.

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
src/pages/             one file per page
src/components/        page sections and interface components
src/integrations/      Supabase client
supabase/migrations/   database schema
```

## Limitations

The journal shows no papers while its Supabase project is offline.

---

<div align="center">

Questions or bugs? [Open an issue](https://github.com/danielh325/teenresearchassociation/issues). If this helped you, a star helps others find it.

**[Eunchan Hwang](https://eunchan.dev)** · BME + CS at Duke<br>
[GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
