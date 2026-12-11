"use client";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { ME } from "@/lib/data";
import { Magnetic, Reveal, Words } from "./Motion";

// EmailJS keys (public by design, same as before)
const EMAILJS_SERVICE_ID = "service_klgnlz5";
const EMAILJS_TEMPLATE_ID = "template_syz4b1l";
const EMAILJS_PUBLIC_KEY = "JbSfSkf1T_McKXr3M";

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const LIMITS: Record<string, number> = { from_name: 100, from_email: 254, message: 2000 };

type Status = "idle" | "sending" | "success" | "error" | "rate_limited";

function sanitize(s: string) {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/[<>"'`]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    .trim();
}
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

function rateOk(): boolean {
  try {
    const now = Date.now();
    const raw = localStorage.getItem("contact_submissions");
    const recent = (raw ? (JSON.parse(raw) as number[]) : []).filter((t) => now - t < RATE_LIMIT_WINDOW);
    if (recent.length >= RATE_LIMIT_MAX) return false;
    recent.push(now);
    localStorage.setItem("contact_submissions", JSON.stringify(recent));
    return true;
  } catch {
    return true;
  }
}

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [v, setV] = useState({ from_name: "", from_email: "", message: "", website: "" });
  const [copied, setCopied] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (LIMITS[name] && value.length > LIMITS[name]) return;
    setV((x) => ({ ...x, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: "" }));
  };

  const validate = () => {
    const er: Record<string, string> = {};
    if (v.from_name.trim().length < 2) er.from_name = "Tell me your name (2+ characters)";
    if (!isEmail(v.from_email)) er.from_email = "Enter a valid email";
    if (v.message.trim().length < 10) er.message = "A few more words please (10+ characters)";
    setErrors(er);
    return !Object.keys(er).length;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    if (v.website) {
      setStatus("success");
      return;
    }
    if (!validate()) return;
    if (!rateOk()) {
      setStatus("rate_limited");
      setTimeout(() => setStatus("idle"), 5000);
      return;
    }
    const set = (n: string, val: string) => {
      const el = form.current!.querySelector<HTMLInputElement>(`[name="${n}"]`);
      if (el) el.value = sanitize(val);
    };
    set("from_name", v.from_name);
    set("from_email", v.from_email);
    set("message", v.message);
    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form.current, EMAILJS_PUBLIC_KEY);
      setStatus("success");
      setV({ from_name: "", from_email: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const label =
    status === "sending" ? "Sending…" : status === "success" ? "Sent. Talk soon ✓" : status === "rate_limited" ? "Too many tries, wait a bit" : status === "error" ? "Failed, try Telegram" : "Send message";

  return (
    <section id="contact" className="sec contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <Reveal>
              <div className="kicker">Contact</div>
            </Reveal>
            <h2 className="h2 big">
              <Words>Got a project? Let's build it.</Words>
            </h2>
            <Reveal delay={0.1}>
              <p className="lede">
                I usually reply within a few hours. Tell me what you're making, the rough timeline, and I'll tell you honestly if I'm the right person.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="contact-links">
                <Magnetic>
                  <a className="btn btn-main" href={ME.telegram} target="_blank" rel="noopener noreferrer">
                    Telegram <b>↗</b>
                  </a>
                </Magnetic>
                <Magnetic>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      navigator.clipboard?.writeText(ME.email);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1800);
                    }}
                  >
                    {copied ? "Copied ✓" : ME.email}
                  </button>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form ref={form} onSubmit={submit} className="form" noValidate>
              <label className={errors.from_name ? "bad" : ""}>
                <span>Name</span>
                <input name="from_name" value={v.from_name} onChange={change} autoComplete="name" placeholder="Juan dela Cruz" />
                {errors.from_name && <em>{errors.from_name}</em>}
              </label>
              <label className={errors.from_email ? "bad" : ""}>
                <span>Email</span>
                <input name="from_email" type="email" value={v.from_email} onChange={change} autoComplete="email" placeholder="you@company.com" />
                {errors.from_email && <em>{errors.from_email}</em>}
              </label>
              <label className={errors.message ? "bad" : ""}>
                <span>Project</span>
                <textarea name="message" rows={5} value={v.message} onChange={change} placeholder="What are we building?" />
                <small>
                  {v.message.length}/{LIMITS.message}
                </small>
                {errors.message && <em>{errors.message}</em>}
              </label>
              <input name="website" value={v.website} onChange={change} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
              <button className={`btn btn-main send s-${status}`} disabled={status === "sending"} type="submit">
                {label}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
