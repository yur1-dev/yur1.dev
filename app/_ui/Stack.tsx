"use client";
import { STACK_GROUPS } from "@/lib/data";
import { Reveal, Spotlight, Words } from "./Motion";

export default function Stack() {
  return (
    <section id="stack" className="sec">
      <div className="wrap">
        <Reveal>
          <div className="kicker">Toolbox</div>
        </Reveal>
        <h2 className="h2">
          <Words>The stack I reach for every day.</Words>
        </h2>
        {STACK_GROUPS.map((g) => (
          <div key={g.group} className="sgroup">
            <div className="sgroup-h">
              <span>{g.group}</span>
              <i />
              <em>{String(g.items.length).padStart(2, "0")}</em>
            </div>
            <div className="sgrid">
              {g.items.map((s, i) => (
                <Reveal key={s.name} delay={i * 0.04}>
                  <Spotlight className="scard" tilt={14}>
                    <img src={s.src} alt="" width={40} height={40} />
                    <span>{s.name}</span>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
