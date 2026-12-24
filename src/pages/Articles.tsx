import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Archive, Filters } from "@/components/Archive";
import Subscribe from "@/components/Subscribe";
import { posts } from "@/lib/content";

export default function Articles() {
  const [query, search] = useState("");
  const [filter, select] = useState("All");
  const choices = ["All", ...new Set(posts.flatMap((item) => item.meta.tags ?? []))];
  const singleCategory = choices.length === 2 && posts.every(({ meta }) => meta.tags?.includes(choices[1]));
  const results = posts.filter(
    ({ meta, body }) =>
      (filter === "All" || meta.tags?.includes(filter)) &&
      [meta.title, meta.summary, body].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Archive type="blog" title="Blog">
      <Subscribe />
      <div className="blog-tools">
        {singleCategory ? (
          <h2>{choices[1]}</h2>
        ) : (
          <Filters choices={choices} value={filter} select={select} />
        )}
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search posts"
            aria-label="Search posts"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      {results.map(({ slug, meta, readingTimeMin }) => {
        const [name, ...rest] = meta.title.split(": ");
        return (
          <a className="blog-entry" href={"/blog/" + encodeURIComponent(slug)} key={slug}>
            <div>
              {meta.date && (
                <time dateTime={meta.date}>
                  {new Date(meta.date).toLocaleDateString("en-GB", {
                    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
                  })}
                </time>
              )}
              <h2>{name}</h2>
              {rest.length > 0 && <i>{rest.join(": ")}</i>}
              <p>{meta.summary}</p>
            </div>
            <span>
              {readingTimeMin} min <ArrowUpRight strokeWidth={1.35} />
            </span>
          </a>
        );
      })}
      {!results.length && (
        <p>
          No matches.{" "}
          <button
            onClick={() => {
              search("");
              select("All");
            }}
          >
            Show all posts
          </button>
        </p>
      )}
      <a className="note" href="/blog/disclaimer">
        A note on these interviews
      </a>
    </Archive>
  );
}
