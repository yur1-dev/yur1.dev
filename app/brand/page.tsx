import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "../_ui/Logo";
import { ME } from "@/lib/data";

export const metadata: Metadata = { title: "Brand · y1", robots: { index: false } };

const FILES = [
  ["y1-icon-dark", "App icon · dark", "#060608"],
  ["y1-icon-lime", "App icon · lime", "#a3e635"],
  ["y1-icon-white", "App icon · white", "#ffffff"],
  ["y1-mark-gradient", "Mark · gradient", "#0d0d11"],
  ["y1-mark-white", "Mark · white", "#16161b"],
  ["y1-mark-black", "Mark · black", "#e9ffb0"],
] as const;

export default function Brand() {
  return (
    <main className="brand">
      <Link href="/" className="brand-back">← yur1.xyz</Link>
      <header>
        <LogoMark size={88} id="b0" />
        <h1>y1 — brand kit</h1>
        <p>The mark is a “y” whose stem doubles as the stroke of a short “1”: one continuous line with round caps, lime to cyan.</p>
      </header>

      <section>
        <h2>Logo files</h2>
        <div className="brand-grid">
          {FILES.map(([f, label, bg]) => (
            <div key={f} className="brand-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="brand-img" style={{ background: bg }}><img src={`/brand/${f}.svg`} alt={label} /></div>
              <b>{label}</b>
              <span><a href={`/brand/${f}.svg`} download>SVG</a> · <a href={`/brand/${f}.png`} download>PNG 1024</a></span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Business card <small>3.5 × 2 in · front with info, back with logo</small></h2>
        <div className="cards">
          {[["card-front", "Front"], ["card-back", "Back"]].map(([f, l]) => (
            <div key={f} className="card-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brand/${f}.svg`} alt={`Business card ${l}`} />
              <span>{l} · <a href={`/brand/${f}.svg`} download>SVG</a> · <a href={`/brand/${f}.png`} download>PNG 1050×600</a></span>
            </div>
          ))}
        </div>
        <p className="brand-note">Print tip: the PNGs are 3.5 × 2 in at 300 dpi. Ask your printer for a 0.125 in bleed (3.75 × 2.25 in); the SVGs have all text converted to outlines, so no fonts are needed.</p>
      </section>

      <section>
        <h2>Colors &amp; type</h2>
        <div className="swatches">
          {[["Lime", "#a3e635"], ["Cyan", "#22d3ee"], ["Ink", "#060608"], ["Paper", "#f4f4f5"]].map(([n, c]) => (
            <div key={n} style={{ background: c, color: n === "Ink" ? "#fff" : "#060608" }}><b>{n}</b><span>{c}</span></div>
          ))}
        </div>
        <p className="brand-note">Typeface: Syne ExtraBold (logo and headings) · Space Mono (labels). Keep clear space around the mark equal to the width of its stroke × 2.</p>
      </section>
    </main>
  );
}
