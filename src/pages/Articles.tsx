import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Archive, Filters } from "@/components/Archive";
import { articles } from "@/lib/content";

export default function Articles() {
  const [query, search] = useState("");
  const [filter, select] = useState("All");
  const list = articles.filter((article) => article.slug !== "disclaimer");
  const choices = ["All", ...new Set(list.flatMap((item) => item.meta.tags ?? []))];
  const results = list.filter(
    ({ meta, body }) =>
      (filter === "All" || meta.tags?.includes(filter)) &&
      [meta.title, meta.summary, body].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Archive type="essays" title="Essays">
      <div className="essay-tools">
        {choices.length === 2 ? (
          <h2>{choices[1]}</h2>
        ) : (
          <Filters choices={choices} value={filter} select={select} />
        )}
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search essays"
            aria-label="Search essays"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      {results.map(({ slug, meta, readingTimeMin }) => {
        const [name, ...rest] = meta.title.split(": ");
        return (
          <a className="essay-entry" href={"/essays/" + slug} key={slug}>
            <div>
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
            Show all essays
          </button>
        </p>
      )}
      <a className="note" href="/essays/disclaimer">
        A note on these interviews
      </a>
    </Archive>
  );
}
