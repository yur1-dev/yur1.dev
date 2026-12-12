"use client";
// Tabbed project showcase: tab bar on top, big screenshot left, project details right.
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type CSSProperties } from "react";
import { PROJECTS as ALL, type Project } from "@/lib/data";

const PROJECTS = ALL.filter((x) => x.title !== "Clashpoint");

export default function Portfolio({ onOpen }: { onOpen: (p: Project) => void }) {
  const [i, setI] = useState(0);
  const [shot, setShot] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const p = PROJECTS[i];
  const imgs = p.gallery ?? [p.imageSrc];
  const shots = p.video ? ["video", ...imgs] : imgs;
  const href = p.liveDemoLink ?? p.githubLink;

  const pick = (n: number) => {
    setI(n);
    setShot(0);
    const el = tabs.current?.children[n] as HTMLElement | undefined;
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };

  return (
    <div className="pf" style={{ ["--pc" as string]: p.color } as CSSProperties}>
      <div className="pf-tabs" ref={tabs} role="tablist">
        {PROJECTS.map((x, n) => (
          <button key={x.id} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => pick(n)} style={{ ["--tc" as string]: x.color } as CSSProperties}>
            <i />
            {x.title}
          </button>
        ))}
      </div>

      <div className="pf-body">
        <div className="pf-shot">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${p.id}-${shot}`} className="pf-img" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              {shots[shot] === "video" ? (
                <video className="pf-video" src={p.video} poster={p.poster} autoPlay muted loop playsInline preload="auto" aria-label={`${p.title} preview`} />
              ) : (
                <>
                  <Image src={shots[shot]} alt="" fill sizes="300px" className="pf-bg" />
                  <Image src={shots[shot]} alt={p.title} fill sizes="(max-width: 900px) 100vw, 780px" style={{ objectFit: "contain" }} priority={i === 0} />
                </>
              )}
            </motion.div>
          </AnimatePresence>
          {shots.length > 1 && (
            <div className="pf-dots">
              {shots.map((s, n) => (
                <button key={s} className={n === shot ? "on" : ""} onClick={() => setShot(n)} aria-label={`Screenshot ${n + 1}`} />
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.id} className="pf-info" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35 }}>
            <h3>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer">{p.title} <span>↗</span></a>
              ) : (
                <>{p.title}</>
              )}
            </h3>
            <div className="pf-cat">
              {p.status && <em><i /> {p.status}</em>}
              <span>{p.category} · {p.year}</span>
            </div>
            <div className="pf-do">{p.features.join(", ")}</div>
            <p>{/[.!?]$/.test(p.subtitle) ? p.subtitle : `${p.subtitle}.`} {p.description}</p>
            <div className="pf-tech">
              {p.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="pf-actions">
              <button onClick={() => onOpen(p)}>Case details</button>
              {p.liveDemoLink && <a href={p.liveDemoLink} target="_blank" rel="noopener noreferrer">Visit site ↗</a>}
              {p.githubLink && <a href={p.githubLink} target="_blank" rel="noopener noreferrer">Code ↗</a>}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pf-foot">
        <span>{String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
        <Link href="/projects">See every project →</Link>
      </div>
    </div>
  );
}
