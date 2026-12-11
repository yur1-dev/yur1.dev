"use client";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that rises word by word out of a mask. */
export function Words({ children, className }: { children: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={`words ${className ?? ""}`}
      initial="off"
      whileInView="on"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.07 }}
    >
      {children.split(" ").map((w, i) => (
        <span key={i}>
          <span className="word">
            <motion.span
              variants={{ off: { y: "108%" }, on: { y: 0 } }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </motion.span>
  );
}

/** One hero line that slides up from a mask on load (pure CSS). */
export function LineMask({ children, i = 0 }: { children: ReactNode; i?: number }) {
  return (
    <span className="lm">
      <span className="lm-in" style={{ ["--i" as string]: i } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/** Leans toward the pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [p, setP] = useState({ x: 0, y: 0 });
  return (
    <span
      style={{
        display: "inline-block",
        transform: `translate(${p.x}px, ${p.y}px)`,
        transition: "transform .25s cubic-bezier(.22,1,.36,1)",
      }}
      onMouseMove={(e) => {
        if (reduce || window.matchMedia("(hover: none)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        setP({
          x: (e.clientX - r.left - r.width / 2) * 0.22,
          y: (e.clientY - r.top - r.height / 2) * 0.32,
        });
      }}
      onMouseLeave={() => setP({ x: 0, y: 0 })}
    >
      {children}
    </span>
  );
}

/** Endless strip, pure CSS transform. Pauses on hover. */
export function Marquee({
  children,
  speed = 40,
  gap = 12,
  reverse = false,
}: {
  children: ReactNode;
  speed?: number;
  gap?: number;
  reverse?: boolean;
}) {
  return (
    <div
      className={`mq ${reverse ? "mq-rev" : ""}`}
      style={{ ["--mq-speed" as string]: `${speed}s`, ["--mq-gap" as string]: `${gap}px` } as CSSProperties}
    >
      <div className="mq-track">
        <div className="mq-set">{children}</div>
        <div className="mq-set" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Soft glow that trails the cursor (fine pointers only) + thin scroll progress bar. */
export function Ambient() {
  const glow = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glow.current) glow.current.style.transform = `translate(${cx - 280}px, ${cy - 280}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
    </>
  );
}

/** Card wrapper: 3D tilt + a spotlight that follows the pointer. */
export function Spotlight({
  children,
  className = "",
  tilt = 6,
  color,
  onClick,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
  color?: string;
  onClick?: () => void;
  as?: "div" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      className={`spot ${className}`}
      onClick={onClick}
      style={color ? ({ ["--spot" as string]: color } as CSSProperties) : undefined}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || window.matchMedia("(hover: none)").matches) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        if (!reduce) el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${(px - 0.5) * tilt}deg) translateZ(0)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </Tag>
  );
}
