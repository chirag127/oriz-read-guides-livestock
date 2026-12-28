---
okf_version: "0.3"
title: Oriz blog livestock knowledge
description: Content layout, frontmatter, site architecture, migration state and decisions for the livestock blog hub (oriz.in/blog/livestock/).
license: "MIT"
---

# Oriz blog livestock knowledge

* [Decisions](decisions.md) - Decisions behind the livestock blog hub content (taxonomy, layout, frontmatter, YMYL rules, migration and corrected facts).
* [Architecture](architecture.md) - How the livestock hub site is built - MDX pipeline, routes, build-time TL;DR, related posts, glossary, TOC, search, SEO, ads and hosting.

## Location

- This checkout is `subs/oriz-read-guides-livestock` in the [guides umbrella](../../../okf/index.md), within the ORIZ site family. Older repository names in the concepts describe migration history.
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules) live in the umbrella.

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs stay flat at `/blog/<slug>/` through the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`).
- `src/`, `scripts/`: the Astro site. See [Architecture](architecture.md).
