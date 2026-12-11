"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ageInfo, ME, STACK, STATS } from "@/lib/data";
import { CountUp, LineMask, Magnetic, Marquee } from "./Motion";

const Waves = dynamic(() => import("./Waves"), { ssr: false });

function useCapable3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setOk(!reduce.matches);
  }, []);
  return ok;
}

export default function Hero() {
  const [info, setInfo] = useState(() => ageInfo());
  const [role, setRole] = useState(0);
  const [time, setTime] = useState("");
  const [flip, setFlip] = useState(false);
  const three = useCapable3D();

  useEffect(() => {
    setInfo(ageInfo());
    const r = setInterval(() => setRole((x) => (x + 1) % ME.roles.length), 2200);
    const t = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", { timeZone: ME.tz, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date()),
      );
    t();
    const c = setInterval(t, 20000);
    return () => {
      clearInterval(r);
      clearInterval(c);
    };
  }, []);

  return (
    <section
      id="top"
      className="hero"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--hx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--hy", `${e.clientY - r.top}px`);
      }}
    >
      {three && <Waves />}
      <div className="hero-bg" aria-hidden="true">
        <div className="grid-bg" />
        <div className="grid-lit" />
      </div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <div className="chip">
            <i className="live" />
            Available for work · {time ? `${time} in PH` : "Philippines"}
          </div>

          <p className="hello" style={{ animationDelay: ".15s" }}>
            <span className="avatar"><Image src="/hero-image.png" alt="Yuri Esber" width={88} height={88} priority /></span>
            <span>Hi, I'm <b>Yuri Esber</b></span>
          </p>

          <h1 className="h1">
            <LineMask i={0}>Full-stack</LineMask>
            <LineMask i={1}>
              <span className="rot-w">Web3 developer.</span>
            </LineMask>
          </h1>

          <p className="lede" style={{ animationDelay: ".55s" }}>
            Based in {ME.location}. I build dApps, AI trading tools, POS systems, games and the web systems around them, from first sketch to deploy.
          </p>

          <div className="hero-cta" style={{ animationDelay: ".7s" }}>
            <Magnetic>
              <a className="btn btn-main" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>
                Hire me <b>→</b>
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#work" onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>
                See my work
              </a>
            </Magnetic>
          </div>

          <button
            className={`bday ${flip ? "flip" : ""}`}
            onClick={() => setFlip((f) => !f)}
            title="Tap to flip"
            style={{ animationDelay: ".85s" }}
            suppressHydrationWarning
          >
            <span className="bday-face">
              <b suppressHydrationWarning>{info.age}</b> years old
            </span>
            <span className="bday-face bday-back" suppressHydrationWarning>
              {info.isBirthday ? (
                <>Happy birthday to me 🎂</>
              ) : (
                <>
                  <b>{info.nextAge}</b> in {info.daysToBirthday} day{info.daysToBirthday === 1 ? "" : "s"} · Jan 5
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      <div className="wrap stats">
        {STATS.map((s) => (
          <div key={s.label}>
            <strong>
              <CountUp to={s.n} suffix={s.suffix} />
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="hero-mq">
        <Marquee speed={36}>
          {STACK.map((s) => (
            <span key={s.name} className="mq-pill">
              <img src={s.src} alt="" width={18} height={18} />
              {s.name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
