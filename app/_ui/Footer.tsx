"use client";
import Link from "next/link";
import { ME } from "@/lib/data";
import { Marquee } from "./Motion";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="foot">
      <Marquee speed={50} gap={48}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="foot-mq">
            Let's build something <i>✦</i> yur1.xyz <i>✦</i>
          </span>
        ))}
      </Marquee>
      <div className="wrap foot-in">
        <div>
          <div className="nav-logo">
            <Logo size={26} />
          </div>
          <p>© {new Date().getFullYear()} {ME.name}. Built in {ME.location}.</p>
        </div>
        <div className="foot-links">
          <Link href="/projects">Projects</Link>
          <a href={ME.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={ME.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
          <a href={ME.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={ME.cv} target="_blank" rel="noopener noreferrer">CV</a>
        </div>
        <button className="top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
