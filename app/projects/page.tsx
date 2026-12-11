"use client";
import { LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import Nav from "../_ui/Nav";
import Footer from "../_ui/Footer";
import { Ambient, Reveal, Words } from "../_ui/Motion";
import { ProjectCard, ProjectModal } from "../_ui/Work";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const cats = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category.split(" / ")[0])))], []);
  const shown = PROJECTS.filter((p) => filter === "All" || p.category.startsWith(filter));

  return (
    <main className="site">
      <Ambient />
      <Nav home={false} />
      <section className="sec page-top">
        <div className="wrap">
          <Reveal>
            <div className="kicker">All projects</div>
          </Reveal>
          <h2 className="h2 big">
            <Words>Everything I've built.</Words>
          </h2>
          <LayoutGroup>
            <div className="seg" role="tablist">
              {cats.map((c) => (
                <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
                  {filter === c && <motion.i layoutId="flt" className="seg-i" />}
                  <span>{c}</span>
                </button>
              ))}
            </div>
            <motion.div layout className="pgrid pgrid-3">
              {shown.map((p, i) => (
                <motion.div layout key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                  <ProjectCard p={p} onOpen={setOpen} index={i} />
                </motion.div>
              ))}
            </motion.div>
          </LayoutGroup>
        </div>
      </section>
      <Footer />
      <ProjectModal p={open} onClose={() => setOpen(null)} />
    </main>
  );
}
