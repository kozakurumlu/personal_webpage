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
When importing older writing, set `notify: false` to publish it on the Blog
without adding it to the email feed. Keep that flag in place after publication.

The form in `src/components/Subscribe.tsx` posts directly to follow.it’s
[Koza Kurumlu Blog form](https://follow.it/follow-form/koza-kurumlu-blog).
The action URL is public. Follow.it handles confirmation and delivery.
Test subscriptions from koza.work. No mailing list or keys are stored here.

Run `node --test blogFeed.test.mjs` with Node 22.18+ to test the feed.
