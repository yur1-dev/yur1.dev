"use client";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { EARLY_REPOS, MAIN_REPOS, OWNERS, REPOS, type Repo } from "@/lib/repos";
import { Reveal } from "./Motion";

export const LANG_COLOR: Record<string, string> = {
  TypeScript: "#22d3ee",
  JavaScript: "#f7df1e",
  Python: "#a3e635",
  CSS: "#a855f7",
  HTML: "#f472b6",
};
const SKIP = new Set(["yur1-dev"]); // the profile README repo
const DAY = 86400000;
const t = (d: string) => new Date(d).getTime();

type GH = Array<{ name: string; language: string | null; created_at: string; pushed_at: string; homepage: string | null; description: string | null; fork: boolean }>;
const load = (owner: string, fallback: Repo[]): Promise<Repo[]> =>
  fetch(`https://api.github.com/users/${owner}/repos?per_page=100&sort=pushed`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((d: GH) =>
      Array.isArray(d) && d.length
        ? d.filter((r) => !r.fork).map((r) => ({ owner, name: r.name, lang: r.language, created: r.created_at.slice(0, 10), pushed: r.pushed_at.slice(0, 10), live: r.homepage || null, desc: r.description }))
        : fallback,
    )
    .catch(() => fallback);

export function useRepos() {
  const [repos, setRepos] = useState<Repo[]>(REPOS);
  useEffect(() => {
    // both accounts: the current one and the first one (Dec 2021). yur1.dev lives on both, keep the current copy.
    Promise.all([load(OWNERS.main, MAIN_REPOS), load(OWNERS.early, EARLY_REPOS)]).then(([m, e]) => {
      const have = new Set(m.map((x) => x.name));
      setRepos([...m, ...e.filter((x) => !have.has(x.name))]);
    });
  }, []);
  return repos;
}

/** Gantt-style wall: one row per repo, bar = first commit to last push. Hover to light a row, click to open it. */
export default function Archive() {
  const all = useRepos().filter((r) => !SKIP.has(r.name));
  const [f, setF] = useState<"all" | "live">("all");
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);

  const { rows, min, span, ticks } = useMemo(() => {
    const rows = [...all].sort((a, b) => (a.created < b.created ? 1 : -1));
    const min = Math.min(...rows.map((r) => t(r.created)));
    const max = Math.max(...rows.map((r) => t(r.pushed)));
    const span = Math.max(max - min, DAY);
    const ticks: string[] = [];
    for (let i = 0; i < 5; i++) ticks.push(new Date(min + (span * i) / 4).toLocaleDateString("en-US", { month: "short", year: "2-digit" }));
    return { rows, min, span, ticks };
  }, [all]);

  const list = rows.filter((r) => (f === "all" || r.live) && r.name.toLowerCase().includes(q.toLowerCase()));
  const shown = more || q ? list : list.slice(0, 14);

  return (
    <>
      <div className="arch-head">
        <Reveal>
          <h3>Every repo on a timeline</h3>
          <p>
            {all.length} public repositories · {all.filter((r) => r.live).length} deployed · each bar runs from first commit to last push, from my first account in 2021 to today. Hover a row, click to open it.
          </p>
        </Reveal>
      </div>
      <Reveal>
        <div className="tl-wrap">
          <div className="tl-tools">
            <input className="tl-search" placeholder="Search repos…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search repos" />
            <div className="fil">
              {(["all", "live"] as const).map((k) => (
                <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}>
                  {k === "all" ? `All ${all.length}` : `Live ${all.filter((r) => r.live).length}`}
                </button>
              ))}
            </div>
            <div className="leg">
              {Object.entries(LANG_COLOR).slice(0, 3).map(([l, c]) => (
                <span key={l}><i style={{ background: c }} />{l}</span>
              ))}
            </div>
          </div>

          <div className="tl-axis">
            <span />
            <div>{ticks.map((x, i) => <span key={i}>{x}</span>)}</div>
          </div>

          {shown.map((r, i) => {
            const left = +(((t(r.created) - min) / span) * 100).toFixed(3);
            const width = +Math.max(((t(r.pushed) - t(r.created)) / span) * 100, 0.8).toFixed(3);
            const color = LANG_COLOR[r.lang ?? ""] ?? "#8d8d94";
            const days = Math.max(1, Math.round((t(r.pushed) - t(r.created)) / DAY) + 1);
            return (
              <a key={r.name} className="gr" href={r.live ?? `https://github.com/${r.owner ?? OWNERS.main}/${r.name}`} target="_blank" rel="noopener noreferrer">
                <span className="gr-n">{r.name}</span>
                <span className="gr-t">
                  <motion.i
                    className="gr-b"
                    style={{ left: `${left}%`, width: `${width}%`, ["--k" as string]: color } as React.CSSProperties}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: Math.min(i, 14) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="gr-tip" style={{ ["--tipx" as string]: `${+Math.min(Math.max(left + width / 2, 18), 82).toFixed(2)}%` } as React.CSSProperties}>
                    <b>{r.name}</b> · {r.lang ?? "n/a"} · {days} day{days > 1 ? "s" : ""} · {r.created.slice(0, 7)} → {r.pushed.slice(0, 7)}
                    {r.live && <span className="gr-live"> · live ↗</span>}
                  </span>
                </span>
              </a>
            );
          })}
          {!shown.length && <p className="bsub" style={{ padding: "20px 10px" }}>No repo matches “{q}”.</p>}

          {!q && list.length > 14 && (
            <div className="tl-more">
              <button className="btn btn-ghost" onClick={() => setMore((m) => !m)}>
                {more ? "Show fewer" : `Show all ${list.length}`} <b>{more ? "↑" : "↓"}</b>
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </>
  );
}
