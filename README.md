### [This is my portfolio, feel free to explore it and reach me out](https://tertiomodo.com)

Personal site built with [Astro](https://astro.build): blog, projects and about page.

```sh
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve dist/
npm test         # unit tests (node --test)
npm run lint
```

## Writing a post

Add `src/content/blog/<slug>.md`; the file name becomes the URL `/blog/<slug>/`.

```md
---
title: Post title
description: One sentence for cards, the lead and meta description.
date: 2026-12-06
tags: [frontend, performance]   # used by the filter on /blog
cover: ./img/cover.png          # optional; without it the card shows coverText
coverText: LCP                  # optional text on the card cover
coverStyle: text                # text | math (serif italic, for formulas)
draft: false                    # drafts show only in `npm run dev`
---

Inline math $E = mc^2$ and display math:

$$
\theta_{t+1} = \theta_t - \eta \nabla L(\theta_t)
$$
```

Formulas are rendered with KaTeX at build time; reading time is counted from the text.

## Adding a project

Add `src/content/projects/<slug>.md` with `title`, `summary`, `description`, `cover`, optional `highlights`, `stack`, `links` (`demo`, `repo`, `trespiral`), `featured` (shown on the home page),
`order` and `relatedPosts` (post slugs). Text below the frontmatter becomes the case study page `/projects/<slug>/`;
without it, or with `caseStudy: false`, the project has no separate page.
