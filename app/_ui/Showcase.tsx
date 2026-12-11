"use client";
// Fanned deck of real project screenshots that shuffles by itself (hero, right side).
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data";

const ORDER = ["Wraith", "Break & Barrel", "Clashpoint", "KŌKA", "Vyns"];
const SLIDES = ORDER.map((t) => PROJECTS.find((p) => p.title === t)!).filter(Boolean);
const POS = [
  { x: 0, y: 0, s: 1, o: 1, r: 0 },
  { x: 46, y: -42, s: 0.92, o: 0.8, r: 2 },
  { x: 92, y: -80, s: 0.84, o: 0.5, r: 4 },
];

export default function Showcase() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);
  const front = SLIDES[i];

  return (
    <div className="deck" style={{ ["--pc" as string]: front.color }}>
      <div className="deck-glow" />
      <div className="deck-stage">
        {SLIDES.map((p, n) => {
          const rank = (n - i + SLIDES.length) % SLIDES.length;
          const pos = POS[rank] ?? { x: 130, y: -110, s: 0.76, o: 0, r: 6 };
          return (
            <motion.div
              key={p.title}
              className="deck-card"
              initial={false}
              animate={{ x: pos.x, y: pos.y, scale: pos.s, opacity: pos.o, rotateZ: pos.r }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: 10 - rank }}
            >
              <div className="show-bar"><i /><i /><i /><span>{p.liveDemoLink?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? p.title}</span></div>
              <div className="deck-shot">
                <Image src={p.imageSrc} alt="" fill sizes="120px" className="deck-bg" />
                <Image src={p.imageSrc} alt={p.title} fill sizes="480px" style={{ objectFit: "contain" }} />
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="deck-cap" key={front.title}>
        <small>{front.category} · {front.year}</small>
        <b>{front.title}</b>
        <span>{front.subtitle}</span>
        <div className="deck-dots">{SLIDES.map((s, n) => <button key={s.title} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={s.title} />)}</div>
      </div>
    </div>
  );
}
