# Personal website

A static personal site built with [Astro](https://astro.build): profile, personal projects,
portfolio, work achievements and reading notes. Content lives in plain YAML and Markdown files.

## Commands

| Command           | Action                                               |
| :---------------- | :--------------------------------------------------- |
| `npm install`     | Install dependencies                                 |
| `npm run dev`     | Start the dev server at `localhost:4321/my_website/` |
| `npm run build`   | Build the production site to `./dist/`               |
| `npm run preview` | Preview the production build locally                 |

## Where things live

| Section      | URL             | Edit                                                   |
| :----------- | :-------------- | :----------------------------------------------------- |
| Profile      | `/`, `/about`   | `src/data/profile.ts`                                  |
| Projects     | `/projects`     | `src/content/projects.yaml` (one entry per project)    |
| Portfolio    | `/portfolio`    | `src/content/portfolio/*.md` (one file per case study) |
| Achievements | `/achievements` | `src/content/achievements.yaml` (one entry each)       |
| Reading      | `/reading`      | `src/content/reading/*.md` (one file per post)         |

Every file currently holds sample entries marked "Placeholder" or "Sample". Replace them with
your own. The allowed fields for each section are defined in `src/content.config.ts`; the build
fails with a clear message if an entry is missing a field or has a wrong value.

### Add a reading post

Create `src/content/reading/my-post.md`. The file name becomes the URL (`/reading/my-post/`).

```md
---
title: 'What I learned from …'
description: 'One sentence shown in lists and search results.'
pubDate: 2026-12-09
type: summary # or: blog
source: # optional, for summaries
  title: 'Book title'
  author: 'Author name'
tags: ['books']
---

Your notes in Markdown.
```

### Add a portfolio case study

Create `src/content/portfolio/my-work.md` with `title`, `summary` and `date` in the frontmatter
(`period`, `role`, `tags` and `link` are optional), then write the case study in Markdown.

### Add a project or an achievement

Append an entry with a unique `id` to `src/content/projects.yaml` or
`src/content/achievements.yaml`. The comment at the top of each file lists the fields.
Projects with `featured: true` are shown on the home page.

## Deployment (GitHub Pages)

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml` to
<https://baoson1110.github.io/my_website/>. One-time setup on GitHub: in the repository's
**Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served from the `/my_website/` sub-path (`base` in `astro.config.mjs`), so:

- the dev server runs at `localhost:4321/my_website/`;
- in components and pages, wrap internal links with `url()` from `src/url.ts`;
- in Markdown, write internal links with the prefix: `[About](/my_website/about)`.

With a custom domain, set `site` to it and remove `base`.
