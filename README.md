# Bloom Exterior Services — Website

Built with [Astro](https://astro.build). Content lives in `src/content/blog/` as
markdown files. Pages live in `src/pages/`.

## Local development

```
npm install
npm run dev
```

## Build

```
npm run build
```

Output goes to `dist/`.

## Deploying

This project deploys automatically via Cloudflare Pages on every push to `main`.
Pushes to any other branch build a preview deployment on Cloudflare Pages
without touching the live site.

## Adding a blog post

Create a new `.md` file in `src/content/blog/` with frontmatter:

```md
---
title: "Post Title"
description: "One or two sentence summary for SEO."
pubDate: 2026-08-06
tags: ["tag1", "tag2"]
---

Post content here.
```
