"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import Archive from "./Archive";
import { Reveal, Spotlight, Words } from "./Motion";

export function ProjectCard({ p, onOpen, big = false, index = 0 }: { p: Project; onOpen: (p: Project) => void; big?: boolean; index?: number }) {
  return (
    <Spotlight as="article" className={`pcard ${big ? "pcard-big" : ""}`} color={p.color} tilt={big ? 2 : 6} onClick={() => onOpen(p)}>
      <div className={`cover ${p.wide ? "wide" : ""}`} style={{ ["--c" as string]: p.color } as CSSProperties}>
        <div className="cover-grid" />
        {p.wide ? (
          <Image src={p.imageSrc} alt={p.title} fill sizes="(max-width:900px) 100vw, 1180px" className="cover-wide" style={{ objectFit: "cover" }} />
        ) : (
          <div className={`cover-frame ${p.fit === "contain" ? "is-contain" : ""}`}>
            <div className="cover-bar"><i /><i /><i /></div>
            <div className="cover-shot">
              <Image src={p.imageSrc} alt={p.title} fill sizes="(max-width:900px) 100vw, 560px" style={{ objectFit: p.fit ?? "cover", objectPosition: p.pos ?? "top", padding: p.fit === "contain" ? "14%" : 0 }} />
            </div>
          </div>
        )}
        <span className="cover-no">{String(index + 1).padStart(2, "0")}</span>
        <span className="pcard-year">{p.year}</span>
        {p.status && (
          <span className="pcard-status">
            <i className="live" />
            {p.status}
          </span>
        )}
      </div>
      <div className="pcard-body">
        <div className="pcard-cat" style={{ color: p.color }}>
          {p.category}
        </div>
        <h3>{p.title}</h3>
        <p>{p.subtitle}</p>
        <div className="tags">
          {p.technologies.slice(0, big ? 6 : 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <span className="pcard-open">
          View case <b>↗</b>
        </span>
      </div>
    </Spotlight>
  );
}

export function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [p]);
  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [p, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="pm-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="pm"
            style={{ ["--spot" as string]: p.color } as CSSProperties}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={p.title}
          >
            <button className="pm-x" onClick={onClose} aria-label="Close">
              ✕
            </button>
            <div className={`pm-img ${p.fit === "contain" ? "contain" : ""}`}>
              <Image src={p.gallery?.[shot] ?? p.imageSrc} alt={p.title} fill sizes="760px" style={{ objectFit: p.fit ?? "cover", objectPosition: p.pos ?? "top", padding: p.fit === "contain" ? "6%" : 0 }} />
            </div>
            {p.gallery && p.gallery.length > 1 && (
              <div className="pm-thumbs">
                {p.gallery.map((g, i) => (
                  <button key={g} className={i === shot ? "on" : ""} onClick={() => setShot(i)} aria-label={`Screenshot ${i + 1}`}>
                    <Image src={g} alt="" width={96} height={60} />
                  </button>
                ))}
              </div>
            )}
            <div className="pm-body">
              <div className="pcard-cat" style={{ color: p.color }}>
                {p.category} · {p.year}
              </div>
              <h3>{p.title}</h3>
              <p className="pm-sub">{p.subtitle}</p>
              <p>{p.description}</p>
              <ul className="pm-feats">
                {p.features.map((f) => (
                  <li key={f}>
                    <i style={{ background: p.color }} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="pm-actions">
                {p.liveDemoLink && (
                  <a className="btn btn-main" href={p.liveDemoLink} target="_blank" rel="noopener noreferrer">
                    Live site <b>↗</b>
                  </a>
                )}
                {p.githubLink && (
                  <a className="btn btn-ghost" href={p.githubLink} target="_blank" rel="noopener noreferrer">
                    Source code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const [feat, ...rest] = PROJECTS;
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <Reveal>
          <div className="kicker">Selected work</div>
        </Reveal>
        <h2 className="h2">
          <Words>Things I've shipped, and the ones still cooking.</Words>
        </h2>

        <Reveal>
          <ProjectCard p={feat} onOpen={setOpen} big index={0} />
        </Reveal>

        <div className="pgrid">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.08}>
              <ProjectCard p={p} onOpen={setOpen} index={i + 1} />
            </Reveal>
          ))}
        </div>

        <Archive />
      </div>
      <ProjectModal p={open} onClose={() => setOpen(null)} />
    </section>
  );
}
