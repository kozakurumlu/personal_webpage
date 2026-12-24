# Personal webpage

## Development

```sh
npm install
npm run dev
```

## Tech Stack

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Content

- Articles: add files to `src/content/articles/*.md`
- Sidequests: add files to `src/content/sidequests/*.md`

Frontmatter example:

```
---
title: My Great Post
date: 2025-02-01
tags: [Technology, Thoughts]
summary: One‑line summary for list views.
draft: false
---

# Heading

Your content here...
```

## Publishing a blog post

Add a Markdown file in `src/content/articles/` with a unique filename, title,
publication date and summary. Use `draft: true` to keep it off the Blog and
out of the feed. The date controls ordering. It does not schedule publication.

When ready, set `draft: false` and deploy to production. The build updates
`/blog` and [the RSS feed](https://koza.work/feed.xml) together. Keep filenames
stable because each post URL is its feed ID. The interview disclaimer is excluded.

The signup form posts directly to [follow.it](https://blog.follow.it/new-technology-out-of-the-box-newsletter-for-websites/).
It uses the referring site and the RSS link in `index.html` to discover the feed.
Test subscriptions from koza.work. No mailing list or keys are stored here.

Run `node --test blogFeed.test.mjs` with Node 22.18+ to test the feed.
