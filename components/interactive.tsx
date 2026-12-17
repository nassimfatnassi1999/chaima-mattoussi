"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Moon, Send, Sun, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/8">
      <Moon aria-hidden className="size-[1.15rem] dark:hidden" />
      <Sun aria-hidden className="hidden size-[1.15rem] dark:block" />
      <span className="sr-only dark:hidden">{toDark}</span>
      <span className="sr-only hidden dark:inline">{toLight}</span>
    </button>
  );
}

export function MobileMenu({ links, label, close }: { links: { href: string; label: string }[]; label: string; close: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full hover:bg-ink/8">
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        <span className="sr-only">{open ? close : label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id={id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-[14px] border border-line bg-surface p-2 shadow-lg shadow-ink/5"
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3 text-lg font-medium hover:bg-ink/5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

type PipeStage = { title: string; verb: string; tools: React.ReactNode };

// The one orchestrated moment: a packet runs down the pipeline once and every stage turns green.
export function Pipeline({ stages, label, hint }: { stages: PipeStage[]; label: string; hint: string }) {
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const done = reduce || lit >= stages.length;

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setLit((n) => (n >= stages.length ? n : n + 1)), 520);
    return () => clearInterval(t);
  }, [reduce, stages.length]);

  return (
    <figure aria-label={label} className="relative">
      <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-glass/10 blur-3xl" />
      <div className="relative">
        <span aria-hidden className="absolute top-6 bottom-6 left-[1.4rem] w-px bg-line" />
        {!done && (
          <motion.span
            aria-hidden
            className="absolute z-20 left-[calc(1.4rem-4px)] size-[9px] rounded-full bg-signal shadow-[0_0_0_4px_color-mix(in_oklab,var(--signal)_25%,transparent)]"
            initial={{ top: "1.5rem" }}
            animate={{ top: "calc(100% - 1.5rem)" }}
            transition={{ duration: 0.52 * stages.length, ease: "linear" }}
          />
        )}
        <ol className="relative space-y-3">
        {stages.map((s, i) => {
          const state = done || lit > i ? "ok" : lit === i ? "run" : "idle";
          const focused = hover === i;
          return (
            <li
              key={s.title}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className={`relative flex gap-4 rounded-[14px] border bg-surface p-3.5 pr-4 transition-[border-color,transform] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-signal ${focused ? "border-ink/40 md:-translate-x-1" : "border-line"}`}
            >
              <span
                className={`relative z-10 grid size-[1.9rem] shrink-0 place-items-center rounded-md border text-sm font-bold tabular-nums transition-colors duration-300 ${
                  state === "ok" ? "border-glass bg-glass text-page" : state === "run" ? "border-signal bg-signal text-page" : "border-line bg-page text-muted"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-bold leading-tight">{s.title}</p>
                <p className="mt-0.5 text-sm text-muted">{s.verb}</p>
                <div className="mt-2.5">{s.tools}</div>
              </div>
            </li>
          );
        })}
        </ol>
      </div>
      <figcaption className="sr-only">{hint}</figcaption>
    </figure>
  );
}

export function Disclosure({
  summary,
  children,
  openLabel,
  closeLabel,
  defaultOpen = false,
  buttonClassName = "",
}: {
  summary?: React.ReactNode;
  children: React.ReactNode;
  openLabel: string;
  closeLabel: string;
  defaultOpen?: boolean;
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div>
      {summary}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-signal hover:underline underline-offset-4 ${buttonClassName}`}
      >
        {open ? closeLabel : openLabel}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactForm({
  email,
  t,
}: {
  email: string;
  t: { name: string; company: string; message: string; submit: string; note: string; subject: string; required: string };
}) {
  const [error, setError] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const field =
    "mt-1.5 block w-full rounded-[10px] border border-line bg-page px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData(form.current!);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) return setError(true);
    setError(false);
    const body = `${message}\n\n— ${name}${company ? `, ${company}` : ""}`;
    window.open(`mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`, "_self");
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t.name}
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {t.company}
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        {t.message}
        <textarea name="message" required rows={5} className={`${field} resize-y`} />
      </label>
      {error && (
        <p role="alert" className="text-sm font-medium text-signal">
          {t.required}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-semibold text-page transition-opacity hover:opacity-90">
          <Send aria-hidden className="size-4" />
          {t.submit}
        </button>
        <p className="text-sm text-muted">{t.note}</p>
      </div>
    </form>
  );
}
