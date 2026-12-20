import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, RotateCcw, X } from "lucide-react";
import TrailSound from "@/components/TrailSound";
import Landscape from "@/trail/Landscape";
import { stops } from "@/content/trail";
import "./trail.css";

const last = stops.length - 1;
const distance = (km: number) => Math.round(km) + "K";

export default function Index() {
  const route = useRef<HTMLElement>(null);
  const guide = useRef<HTMLDialogElement>(null);
  const atFinish = useRef(false);
  const [position, setPosition] = useState(0);
  const leg = Math.floor(position);
  const index = Math.round(position);
  const stop = stops[index];
  const next = stops[index + 1];
  const km = stops[leg].km + (position - leg) * ((stops[leg + 1]?.km ?? stop.km) - stops[leg].km);
  function length() {
    return Math.max(1, route.current!.offsetHeight - window.innerHeight);
  }

  function goTo(target: number, smooth = false) {
    guide.current?.close();
    atFinish.current = false;
    if (target === 0) {
      // Bypass intermediate snap stops and cancel any in-flight finish scroll.
      const trail = route.current!;
      trail.dataset.restarting = "";
      window.scrollTo({ top: 0, behavior: "instant" });
      setPosition(0);
      requestAnimationFrame(() => {
        if (trail.isConnected && window.scrollY !== 0) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        delete trail.dataset.restarting;
      });
      return;
    }
    const animate = smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: Math.ceil((length() * target) / last),
      behavior: animate ? "smooth" : "instant",
    });
  }

  useEffect(() => {
    let frame = 0;
    let previousLength = length();
    const measure = () => {
      frame = 0;
      if (route.current?.hasAttribute("data-restarting")) return;
      const routeLength = length();
      if (routeLength !== previousLength && atFinish.current) {
        window.scrollTo({ top: routeLength, behavior: "instant" });
      }
      previousLength = routeLength;
      atFinish.current = window.scrollY >= routeLength - 1;
      setPosition(atFinish.current ? last : Math.max(0, (window.scrollY / routeLength) * last));
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const advance = () => goTo(next ? index + 1 : 0, Boolean(next));
  return (
    <main className="trail" ref={route}>
      {stops.map((s) => (
        <div className="waypoint" key={s.km} aria-hidden="true" />
      ))}
      <div
        className={`trail-view ${position >= 6.6 ? "night" : position >= 1.6 && position < 4.5 ? "noon" : ""}`}
      >
        <Landscape position={position} />
        <header className="trail-head">
          <button className="odometer" onClick={() => goTo(0)} title="Back to the start">
            <span>
              {distance(km)} <span className="total">/ 100K</span>
            </span>
          </button>
          <nav aria-label="Quick links">
            <a className="extras" href="/projects">
              Projects
            </a>
            <a className="extras" href="/essays">
              Essays
            </a>
            <a href="/cv">
              CV <ArrowUpRight size={16} />
            </a>
            <button
              className="guide-open"
              onClick={() => guide.current.showModal()}
              aria-haspopup="dialog"
            >
              Trail guide <span className="hamburger" />
            </button>
          </nav>
        </header>

        <section
          key={index}
          className={index ? "story" : "story intro"}
          aria-live="polite"
          style={{
            translate: `0 calc(${index - position} * var(--story-travel, 9svh))`,
            opacity: 1 - Math.pow(2 * Math.abs(index - position), 4) * 0.9,
          }}
        >
          {index ? (
            <>
              <div className="km-label">{distance(stop.km)}</div>
              {stop.title && <h2>{stop.title}</h2>}
            </>
          ) : (
            <h1>{stop.title}</h1>
          )}
          {stop.text && <p>{stop.text}</p>}
          {stop.nextRace && (
            <p>
              <strong>Next race · {stop.nextRace.name}</strong>
              <br />
              {stop.nextRace.route} · {stop.nextRace.date}
            </p>
          )}
          {stop.links && (
            <div className="story-links">
              {stop.links.map(([label, href]) => (
                <a key={href} href={href}>
                  {label} <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          )}
          {index === 0 && (
            <button onClick={advance}>
              Run 100K with me <ArrowDown size={16} />
            </button>
          )}
        </section>

        <div className="distance-scale" data-finish={index === last}>
          {Array.from({ length: 5 * last + 1 }, (_, i) => (
            <span key={i} className={i % 5 === 0 ? "major" : ""}>
              {i % 5 === 0 && distance(stops[i / 5].km)}
            </span>
          ))}
          <i style={{ top: (100 * position) / last + "%" }} />
          <input
            type="range"
            aria-label="Trail distance in kilometres"
            min="0"
            max={last}
            step="1"
            aria-valuetext={stop.km + " km"}
            value={index}
            onChange={(event) => goTo(Number(event.target.value), true)}
          />
        </div>

        <footer className="trail-foot">
          <button onClick={advance}>
            <span className="circle-arrow">
              {next ? <ArrowDown size={20} /> : <RotateCcw size={17} />}
            </span>
            {!index ? "Scroll to run" : next ? "Next stop" : "Run again"}
          </button>
          <TrailSound />
        </footer>
      </div>
      <dialog
        ref={guide}
        className="trail-guide"
        aria-labelledby="guide-title"
        onClick={(event) => {
          if (event.target === guide.current) guide.current.close();
        }}
      >
        <div>
          <header>
            <h2 id="guide-title">Trail guide</h2>
            <button aria-label="Close guide" onClick={() => guide.current.close()}>
              <X />
            </button>
          </header>
          <nav aria-label="Trail stops">
            {stops.map((item, i) => (
              <button
                key={item.km}
                onClick={() => goTo(i)}
                aria-current={i === index ? "step" : undefined}
              >
                <span>{distance(item.km)}</span>
                {i === 0 ? "The starting line" : item.title}
              </button>
            ))}
          </nav>
          <footer>
            <a href="/cv">CV</a>
            <a href="/projects">Projects</a>
            <a href="/essays">Essays</a>
            <a href="/contact">Contact</a>
          </footer>
        </div>
      </dialog>
    </main>
  );
}
