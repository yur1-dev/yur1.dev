"use client";
import { STACK } from "@/lib/data";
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
        <div className="sgrid">
          {STACK.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.04}>
              <Spotlight className="scard" tilt={14}>
                <img src={s.src} alt="" width={40} height={40} />
                <span>{s.name}</span>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
