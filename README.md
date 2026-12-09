# Personal website

A static personal site built with [Astro](https://astro.build): profile, projects (work and
personal), work achievements, and notes on what I read. Content lives in plain YAML, Markdown
and HTML files.

## Commands

| Command           | Action                                               |
| :---------------- | :--------------------------------------------------- |
| `npm install`     | Install dependencies                                 |
| `npm run dev`     | Start the dev server at `localhost:4321/my_website/` |
| `npm run build`   | Build the production site to `./dist/`               |
| `npm run preview` | Preview the production build locally                 |

## Where things live

| Section      | URL             | Edit                                                 |
| :----------- | :-------------- | :--------------------------------------------------- |
| Profile      | `/`, `/about`   | `src/data/profile.ts`                                |
| Projects     | `/projects`     | `src/content/projects/*.md` (one file per project)   |
| Notes: books | `/notes`        | `src/content/books/<book>/` (one folder per book)    |
| Notes: other | `/notes`        | `src/content/notes/*.md` (one file per article/post) |
| Achievements | `/achievements` | `src/content/achievements.yaml` (one entry each)     |

Every file currently holds sample entries marked "Placeholder" or "Sample". Replace them with
your own. The allowed fields for each section are defined in `src/content.config.ts`; the build
fails with a clear message if an entry is missing a field or has a wrong value.

### Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: 'Project name'
description: 'One or two sentences shown on the card.'
kind: work # or: personal
year: 2026
role: 'Your role' # optional
status: active # optional: active | completed | archived
tags: ['Tag A']
repo: https://github.com/you/repo # optional
demo: https://example.com # optional
featured: true # optional: show on the home page
---

Optional case study in Markdown.
```

`kind` decides whether the project is listed under **Work** or **Personal**. If the file has a
body, the project gets its own page at `/projects/my-project/`; with frontmatter only it stays
a card.

### Add a book and its chapters

Each book is a folder. The folder name becomes the URL (`/notes/books/my-book/`).

1. Describe the book in `src/content/books/my-book/index.md`:

   ```md
   ---
   title: 'Book title'
   author: 'Author name'
   description: 'One sentence on what the book is about.'
   status: reading # or: finished
   started: 2026-12-09
   url: https://example.com/the-book # optional
   ---

   Optional overview shown above the chapter list.
   ```

2. Add one file per chapter in the same folder. Chapters are ordered by `chapter`, not by file
   name.

   **A chapter written in Markdown** (`src/content/books/my-book/01-intro.md`) is rendered as a
   page with previous / next links:

   ```md
   ---
   title: 'Chapter title'
   chapter: 1
   ---

   Your summary in Markdown.
   ```

   **A chapter that is a standalone HTML file**: copy the file to
   `public/notes/books/my-book/ch02.html`, then add `src/content/books/my-book/02-something.md`
   with frontmatter only. The chapter list links straight to the HTML file, which is served
   exactly as it is.

   ```md
   ---
   title: 'Chapter title'
   chapter: 2
   html: ch02.html
   ---
   ```

### Add an article summary or a post

Create `src/content/notes/my-note.md`. The file name becomes the URL (`/notes/my-note/`).

```md
---
title: 'What I learned from …'
description: 'One sentence shown in lists and search results.'
pubDate: 2026-12-09
type: article # summary of something you read; or: post (your own writing)
source: # optional, for article summaries
  title: 'Article title'
  author: 'Author name'
  url: https://example.com/the-article
tags: ['sample']
---

Your notes in Markdown.
```

### Add an achievement

Append an entry with a unique `id` to `src/content/achievements.yaml`. The comment at the top
of the file lists the fields. The three most recent ones are also shown on the home and About
pages.

## Deployment (GitHub Pages)

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml` to
<https://baoson1110.github.io/my_website/>. One-time setup on GitHub: in the repository's
**Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served from the `/my_website/` sub-path (`base` in `astro.config.mjs`), so:

- the dev server runs at `localhost:4321/my_website/`;
- in components and pages, wrap internal links with `url()` from `src/url.ts`;
- in Markdown, write internal links with the prefix: `[About](/my_website/about)`.

With a custom domain, set `site` to it and remove `base`.
