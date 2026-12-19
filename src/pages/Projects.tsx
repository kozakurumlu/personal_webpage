import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Archive, Filters } from "@/components/Archive";
import { projects } from "@/content/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(projects[0].id);
  const results = projects.filter((item) => filter === "All" || item.tags.includes(filter));
  return (
    <Archive type="projects" title="Projects">
      <Filters choices={["All", "Project", "Publication"]} value={filter} select={setFilter} />
      {results.map(({ id, title, summary, links, date }) => (
        <section className="work" key={id}>
          <h2>
            <button
              aria-expanded={id === open}
              aria-controls={id}
              onClick={() => setOpen(open === id ? "" : id)}
            >
              <span>{date.slice(0, 4)}</span>
              {title}
              <Plus size={22} strokeWidth={1.45} />
            </button>
          </h2>
          <div id={id} hidden={id !== open}>
            <p>{summary}</p>
            {links.map(({ label, url }) => (
              <a key={url} href={url}>
                {label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </section>
      ))}
    </Archive>
  );
}
