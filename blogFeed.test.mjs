import test from "node:test";
import assert from "node:assert/strict";
import { renderFeed } from "./blogFeed.ts";

test("importing archive posts leaves the newsletter feed unchanged", () => {
  const existing = { "today.md": "# Today's post" };
  assert.equal(renderFeed({
    ...existing,
    "archive.md": "---\ntitle: Archived post\nnotify: false\n---\nOlder writing",
  }), renderFeed(existing));
});

test("a draft enters the feed at publication, without the interview disclaimer", () => {
  const files = {
    "disclaimer.md": "# Disclaimer",
    "old.md": "---\ntitle: First\ndate: 2025-01-01\n---\nFirst post",
    "next.md": "---\ntitle: Next\ndate: 2026-01-02\ndraft: true\n---\nA draft",
  };
  const before = renderFeed(files);
  assert.doesNotMatch(before, /disclaimer|Next|A draft/i);
  files["next.md"] = files["next.md"].replace("draft: true", "draft: false");
  const after = renderFeed(files);
  assert.equal(after.match(/<item>/g).length, 2);
  assert.match(after, /<title>Next<\/title>.*<title>First<\/title>/s);
  assert.match(after, /<pubDate>Fri, 02 Jan 2026 00:00:00 GMT<\/pubDate>/);
});

test("edits preserve item identity and XML metacharacters are escaped", () => {
  const post = (title) => renderFeed({ "a post.md": `---\ntitle: ${title}\n---\nA < B & C` });
  const guid = "<guid>https://koza.work/blog/a%20post</guid>";
  assert.ok(post("A & B").includes(guid));
  assert.ok(post("Edited").includes(guid));
  assert.ok(post("A & B").includes("<title>A &amp; B</title>"));
  assert.ok(post("A & B").includes("<description>A &lt; B &amp; C</description>"));
});
