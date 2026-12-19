import { ReactNode, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./archive.css";

type Props = {
  title: string;
  type: "projects" | "essays" | "letter" | "contact" | "cv";
  children: ReactNode;
};

export function Archive({ title, type, children }: Props) {
  useEffect(() => {
    document.title = title + " — Koza Kurumlu";
  }, [title]);
  return (
    <div className={"archive " + type}>
      <header className="archive-head">
        <a href="/" aria-label="Back to Koza’s trail">
          <span>Koza<span className="surname"> Kurumlu</span></span>
        </a>
        <nav>
          <NavLink reloadDocument to="/projects">
            Projects
          </NavLink>
          <NavLink reloadDocument to="/essays">
            Essays
          </NavLink>
          <NavLink reloadDocument to="/cv">
            CV
          </NavLink>
          <NavLink reloadDocument to="/contact">
            Contact
          </NavLink>
        </nav>
      </header>
      <main>
        <div className="archive-art">
          <h1>{title}</h1>
        </div>
        <div className="pages">
          {children}
          <footer className="archive-foot">
            <a href="/">
              <ArrowLeft size={17} />
              Back to the trail
            </a>
            <a href="mailto:kozakurumlu@gmail.com">
              Email Koza <ArrowUpRight size={17} />
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}

export function Filters({
  choices,
  value,
  select,
}: {
  choices: string[];
  value: string;
  select: (s: string) => void;
}) {
  return (
    <div className="choices">
      {choices.map((label) => (
        <button key={label} aria-pressed={value === label} onClick={() => select(label)}>
          {label}
        </button>
      ))}
    </div>
  );
}
