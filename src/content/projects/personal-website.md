---
title: 'This website'
description: 'The site you are reading, built with Astro: my projects, a blog, and summaries of the books I read. The chapter summaries are imported from my reading notes, and every push to main deploys the site to GitHub Pages.'
kind: personal
year: 2026
status: active
tags: ['Knowledge Management']
repo: https://github.com/baoson1110/baoson1110.github.io
---

## Context

Placeholder: why you wanted a personal site, who it is for, and what you want a visitor to take away.

## What is on it

- **Projects:** my work and personal projects. A project with more to say gets its own case-study page, like this one.
- **Blog:** my own posts and summaries of articles I read. Posts on one subject are grouped into a topic with a hub page, and every tag has its own page.
- **Books:** section-by-section summaries of book chapters. Each chapter also has a big-picture map, a diagram of how its ideas connect, on its own wide page.
- **Achievements and About:** awards, certifications, experience and education. The home page shows one of my favourite quotes at random.

Placeholder: which section matters most to you, and why.

## How it works

- **Content as plain files.** Every section is a folder of Markdown or YAML files. A schema checks each file, so the build fails with a clear message when a field is missing or wrong.
- **One source for the book notes.** I write the chapter summaries in my reading notes, outside this repository. A script (`scripts/import-chapters.mjs`) copies them into the site. It makes only a few listed edits, and it stops if undoing those edits does not give back the source exactly.
- **Diagrams and formulas.** The big-picture maps are Mermaid diagrams, drawn in the browser, and a wide one opens in a viewer where you can drag and zoom. Formulas are written in LaTeX and turned into KaTeX HTML when the site is built. A formula that KaTeX cannot read fails the build, so no raw LaTeX reaches the page.
- **Deploy.** Every push to the `main` branch runs a GitHub Actions workflow, which builds the site and publishes it on GitHub Pages.

Placeholder: why you chose Astro and a static site over a blogging platform.

## Milestones

- **2026-12-09:** the first version, built with Astro, with chapter summaries of three books and a separate page for each map.
- **2026-12-11:** the notes split into Blog and Books, with topics and tag pages. The site moved to the domain root, and the About page got my experience, education, certifications and skills.
- **2026-12-12:** a random favourite quote on the home page.

## How I built it

- Every commit in the repository so far was made with Claude Code, an AI coding assistant. The git history marks each one as co-authored with Claude.

Placeholder: how you split the work with the AI, and what you checked yourself.

## What I learned

Placeholder: one or two things you would do differently next time.

## Next

Placeholder: what you plan to add next.
