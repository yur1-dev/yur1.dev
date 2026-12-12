"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ME, NAV } from "@/lib/data";
import Logo from "./Logo";

type Cmd = { label: string; hint: string; run: () => void };

export default function Nav({ home = true }: { home?: boolean }) {
  const router = useRouter();
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // command palette
  const [menu, setMenu] = useState(false); // mobile menu
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const go = useCallback(
    (id: string) => {
      setMenu(false);
      setOpen(false);
      if (home) {
        const el = id === "top" ? document.body : document.getElementById(id);
        if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else el?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else router.push(id === "top" ? "/" : `/#${id}`);
    },
    [home, router],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 30);
      document.body.style.overflow = "hidden";
    } else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const cmds: Cmd[] = useMemo(
    () => [
      ...NAV.map((n) => ({ label: `Go to ${n.label}`, hint: "section", run: () => go(n.id) })),
      { label: "All projects", hint: "page", run: () => router.push("/projects") },
      { label: "Open GitHub", hint: "link", run: () => window.open(ME.github, "_blank") },
      { label: "Message on Telegram", hint: "link", run: () => window.open(ME.telegram, "_blank") },
      { label: "Open LinkedIn", hint: "link", run: () => window.open(ME.linkedin, "_blank") },
      { label: "Download CV", hint: "pdf", run: () => window.open(ME.cv, "_blank") },
      {
        label: "Copy email address",
        hint: "clipboard",
        run: () => {
          navigator.clipboard?.writeText(ME.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
    ],
    [go, router],
  );

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <header className={`nav ${scrolled ? "nav-s" : ""}`}>
        <div className="nav-pill">
          <Link
            href="/"
            className="nav-logo"
            aria-label="yur1.xyz home"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                history.replaceState(null, "", "/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <Logo size={34} />
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {NAV.slice(1).map((n) => (
              <button key={n.id} className={active === n.id ? "on" : ""} onClick={() => go(n.id)}>
                {active === n.id && home && <motion.i layoutId="nav-dot" className="nav-ind" />}
                <span>{n.label}</span>
              </button>
            ))}
            <Link href="/projects" className={!home ? "on" : ""}>
              <span>All projects</span>
            </Link>
          </nav>
          <button className="nav-k" onClick={() => setOpen(true)} aria-label="Open command menu">
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button className="nav-burger" aria-label="Menu" onClick={() => setMenu((m) => !m)}>
            <i className={menu ? "x" : ""} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mm-list">
              {NAV.map((n, i) => (
                <motion.button
                  key={n.id}
                  className={active === n.id && home ? "on" : ""}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * i + 0.05, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(n.id)}
                >
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  <span>{n.label}</span>
                </motion.button>
              ))}
              <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.04 * NAV.length + 0.05, ease: [0.22, 1, 0.36, 1] }}>
                <Link href="/projects" className="mm-cta" onClick={() => setMenu(false)}>
                  All projects <b>→</b>
                </Link>
              </motion.div>
            </div>
            <div className="mm-foot">
              <a href={`mailto:${ME.email}`}>{ME.email}</a>
              <div>
                <a href={ME.telegram} target="_blank" rel="noreferrer">Telegram</a>
                <a href={ME.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div className="pal-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              className="pal"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Command menu"
            >
              <input
                ref={input}
                value={q}
                placeholder="Jump to… or type a command"
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSel((s) => Math.min(list.length - 1, s + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSel((s) => Math.max(0, s - 1));
                  } else if (e.key === "Enter" && list[sel]) {
                    list[sel].run();
                    if (!list[sel].label.startsWith("Copy")) setOpen(false);
                  }
                }}
              />
              <ul>
                {list.map((c, i) => (
                  <li
                    key={c.label}
                    className={i === sel ? "on" : ""}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => {
                      c.run();
                      if (!c.label.startsWith("Copy")) setOpen(false);
                    }}
                  >
                    <span>{c.label === "Copy email address" && copied ? "Copied ✓" : c.label}</span>
                    <em>{c.hint}</em>
                  </li>
                ))}
                {!list.length && <li className="none">Nothing matches “{q}”</li>}
              </ul>
              <div className="pal-foot">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
