# Personal Website

An Astro personal website and blog for a software engineer. The design is
copy-first, minimal, and typography-led: a compact professional homepage,
writing index, post template, work page, and now page.

## Commands

```sh
pnpm dev
pnpm build
pnpm preview
```

## Edit The Site

Personal details, homepage focus areas, work copy, and social links live in:

```text
src/data/site.ts
```

Blog posts live in:

```text
src/content/writing/
```

Each post uses frontmatter:

```md
---
title: "Post title"
description: "Short summary"
publishDate: 2026-05-10
tags: ["engineering"]
---
```

## Logo And Icons

The pixel-grid M lives in `src/components/LogoMark.astro` (header) and `scripts/brand/`
(everything in `public/`). After changing the mark, regenerate the files:

```sh
scripts/brand/build-icons.sh   # favicon.svg, favicon.ico, apple-touch-icon.png, mark.svg
scripts/brand/build-og.sh      # og-image.png from scripts/brand/og.html
```
