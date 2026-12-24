import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { blogPosts, buildFromFiles } from "./src/lib/parseContent.ts";

const origin = "https://koza.work";

function xml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function renderFeed(files: Record<string, string>) {
  const posts = blogPosts(buildFromFiles(files).list).filter(({ meta }) => meta.notify !== false);
  const items = posts.map(({ slug, meta }) => {
    const link = origin + "/blog/" + encodeURIComponent(slug);
    const date = meta.date && new Date(meta.date);
    if (date && !Number.isFinite(date.getTime())) throw new Error("Invalid post date for " + slug);
    return `    <item>
      <title>${xml(meta.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${xml(meta.summary || "")}</description>
      ${date ? "<pubDate>" + date.toUTCString() + "</pubDate>" : ""}
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Koza Kurumlu — Blog</title>
    <link>${origin}/blog</link>
    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />
    <description>New writing and interviews by Koza Kurumlu.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>\n`;
}

function feed() {
  const dir = join(process.cwd(), "src/content/articles");
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((name) => name.endsWith(".md") && !name.split("/").some((part) => part.startsWith(".")))
    .map((name) => [name, readFileSync(join(dir, name), "utf8")]);
  return renderFeed(Object.fromEntries(files));
}

export function blogFeed(): Plugin {
  return {
    name: "blog-feed",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "feed.xml", source: feed() });
    },
    configureServer(server) {
      server.middlewares.use("/feed.xml", (_req, res) => {
        res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
        res.end(feed());
      });
    },
  };
}
