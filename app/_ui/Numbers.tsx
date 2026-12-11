"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { PROJECTS } from "@/lib/data";
import { CountUp, Reveal, Spotlight, Words } from "./Motion";
import { LANG_COLOR, useRepos } from "./Archive";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Numbers() {
  const repos = useRepos();
  const d = useMemo(() => {
    const live = repos.filter((r) => r.live).length;
    const langs = new Map<string, number>();
    repos.forEach((r) => langs.set(r.lang ?? "Other", (langs.get(r.lang ?? "Other") ?? 0) + 1));
    const langList = [...langs.entries()].sort((a, b) => b[1] - a[1]);
    // repos created per month, last 24 months up to the newest repo
    const newest = repos.reduce((m, r) => (r.created > m ? r.created : m), "2025-01-01");
    const end = new Date(newest.slice(0, 7) + "-01");
    const buckets: { label: string; n: number; key: string }[] = [];
    for (let i = 23; i >= 0; i--) {
      const dt = new Date(end.getFullYear(), end.getMonth() - i, 1);
      buckets.push({ key: `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`, label: i === 23 || i === 0 || dt.getMonth() === 0 ? `${MONTHS[dt.getMonth()]} ${String(dt.getFullYear()).slice(2)}` : "", n: 0 });
    }
    repos.forEach((r) => {
      const b = buckets.find((x) => x.key === r.created.slice(0, 7));
      if (b) b.n++;
    });
    const recent = [...repos].sort((a, b) => (a.pushed < b.pushed ? 1 : -1)).slice(0, 5);
    return { live, langList, buckets, recent, max: Math.max(...buckets.map((b) => b.n), 1) };
  }, [repos]);

  const featured = PROJECTS.length;

  return (
    <section id="numbers" className="sec">
      <div className="wrap">
        <Reveal>
          <div className="kicker">By the numbers</div>
        </Reveal>
        <h2 className="h2">
          <Words>What shipping every week looks like.</Words>
        </h2>

        <div className="bento">
          <Reveal className="b-4">
            <Spotlight className="bcard" tilt={3} color="#a3e635">
              <div className="blab">Public repositories</div>
              <div className="bnum">
                <CountUp to={repos.length} />
              </div>
              <div>
                <div className="bars">
                  {d.buckets.map((b, i) => (
                    <motion.i
                      key={b.key}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.025, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: `${Math.max(6, (b.n / d.max) * 100)}%`, opacity: b.n ? 1 : 0.25 }}
                      title={`${b.key}: ${b.n}`}
                    />
                  ))}
                </div>
                <div className="bars-x">
                  <span>{d.buckets[0].label}</span>
                  <span>repos created per month</span>
                  <span>{d.buckets[23].label}</span>
                </div>
              </div>
            </Spotlight>
          </Reveal>

          <Reveal className="b-2" delay={0.06}>
            <Spotlight className="bcard" tilt={6} color="#22d3ee">
              <div className="blab">Deployed &amp; live</div>
              <div className="bnum sm">
                <CountUp to={d.live} />
              </div>
              <div className="bsub">sites you can open right now</div>
            </Spotlight>
          </Reveal>

          <Reveal className="b-2" delay={0.1}>
            <Spotlight className="bcard" tilt={6} color="#a855f7">
              <div className="blab">Case studies</div>
              <div className="bnum sm">
                <CountUp to={featured} />
              </div>
              <div className="bsub">with write-ups above, plus games, POS and Web3</div>
            </Spotlight>
          </Reveal>

          <Reveal className="b-4" delay={0.05}>
            <Spotlight className="bcard" tilt={4} color="#22d3ee">
              <div className="blab">Languages</div>
              <div className="langbar">
                {d.langList.map(([l, n]) => (
                  <motion.i key={l} initial={{ flexGrow: 0 }} whileInView={{ flexGrow: n }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} style={{ background: LANG_COLOR[l] ?? "#6e6e74", flexBasis: 0 }} />
                ))}
              </div>
              <div className="leg">
                {d.langList.map(([l, n]) => (
                  <span key={l}>
                    <i style={{ background: LANG_COLOR[l] ?? "#6e6e74" }} />
                    {l} · {n}
                  </span>
                ))}
              </div>
            </Spotlight>
          </Reveal>

          <Reveal className="b-6" delay={0.1}>
            <Spotlight className="bcard" tilt={4} color="#a3e635">
              <div className="blab">Latest pushes</div>
              <div className="bticker">
                {d.recent.map((r) => (
                  <div key={r.name}>
                    <span>{r.name}</span>
                    <em>{r.pushed}</em>
                  </div>
                ))}
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
