"use client";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { STUDIES, WORK } from "@/lib/data";
import { Reveal, Words } from "./Motion";

export default function Journey() {
  const [tab, setTab] = useState<"work" | "study">("work");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="journey" className="sec">
      <div className="wrap narrow">
        <Reveal>
          <div className="kicker">Journey</div>
        </Reveal>
        <h2 className="h2">
          <Words>Where I've worked and what I've studied.</Words>
        </h2>

        <div className="seg" role="tablist">
          {(["work", "study"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
              {tab === t && <motion.i layoutId="seg-i" className="seg-i" />}
              <span>{t === "work" ? "Experience" : "Education"}</span>
            </button>
          ))}
        </div>

        <div className="tl" ref={ref} key={tab}>
          <div className="tl-rail">
            <motion.div className="tl-fill" style={{ scaleY: h }} />
          </div>
          {(tab === "work" ? WORK : STUDIES).map((it, i) => {
            const w = "company" in it ? it : null;
            const s = "institution" in it ? it : null;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <div className="tl-item">
                  <span className="tl-dot" />
                  <div className="tl-card">
                    <div className="tl-logo">
                      <Image src={it.image} alt="" width={52} height={52} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                    </div>
                    <div>
                      <div className="tl-date">{it.duration}</div>
                      <h3>{w ? w.company : s?.institution}</h3>
                      <div className="tl-role">{w ? w.role : s?.degree}</div>
                      {s && <p className="tl-p">{s.details}</p>}
                      {w && (
                        <div className="tags">
                          {w.skills.map((k) => (
                            <span key={k}>{k}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
