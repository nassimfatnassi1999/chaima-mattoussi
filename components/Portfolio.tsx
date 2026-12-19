import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowUp, BriefcaseBusiness, Download, GraduationCap, Languages, Mail, MapPin, Phone } from "lucide-react";
import { dict, profile, type Lang } from "@/lib/content";
import { DiagramDefs, HybridDiagram, MicroservicesDiagram } from "./Diagrams";
import { Disclosure, MobileMenu, MotionProvider, Pipeline, ThemeToggle } from "./interactive";
import { Chip } from "./TechIcon";

// Drop a photo at public/portrait.jpg and it appears in the hero; nothing is shown otherwise.
const hasPortrait = existsSync(path.join(process.cwd(), "public", "portrait.jpg"));

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className={wrap}>
        <header className="mb-10 max-w-2xl sm:mb-14">
          <h2 id={`${id}-title`} className="text-[1.95rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.45rem]">
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((n) => (
      <Chip key={n} name={n} />
    ))}
  </ul>
);

export default function Portfolio({ lang }: { lang: Lang }) {
  const d = dict[lang];
  const other = lang === "fr" ? "/en" : "/";
  const links = (["about", "experience", "projects", "skills", "contact"] as const).map((k) => ({ href: `#${k}`, label: d.nav[k] }));
  const featured = d.projects.items.filter((p) => p.diagram);
  const more = d.projects.items.filter((p) => !p.diagram);

  return (
    <MotionProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-page">
        {d.ui.skip}
      </a>
      <DiagramDefs />

      <header className="sticky top-0 z-40 border-b border-line/70 bg-page/85 backdrop-blur-md">
        <div className={`${wrap} relative flex h-16 items-center justify-between gap-4`}>
          <a href="#top" className="font-extrabold tracking-[-0.01em]">
            {profile.name}
          </a>
          <nav aria-label="Navigation" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="rounded-full px-3 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            <a href={other} hrefLang={lang === "fr" ? "en" : "fr"} className="grid h-11 min-w-11 place-items-center rounded-full px-2 text-sm font-bold hover:bg-ink/8">
              <span aria-hidden>{d.ui.switchLangShort}</span>
              <span className="sr-only">{d.ui.switchLang}</span>
            </a>
            <ThemeToggle toLight={d.ui.themeLight} toDark={d.ui.themeDark} />
            <MobileMenu links={links} label={d.ui.menu} close={d.ui.close} />
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className={`${wrap} grid gap-14 pt-14 pb-20 sm:pt-20 md:grid-cols-12 md:gap-10 lg:pb-28`}>
          <div className="md:col-span-7 lg:col-span-7">
            <div className="flex items-center gap-4">
              {hasPortrait && (
                <Image src="/portrait.jpg" alt={profile.name} width={88} height={88} priority className="size-[4.5rem] rounded-full border border-line object-cover sm:size-[5.5rem]" />
              )}
              <p className="flex items-center gap-1.5 text-[0.9375rem] text-muted">
                <MapPin aria-hidden className="size-4" />
                {d.hero.location}
              </p>
            </div>
            <h1 className="mt-6 text-[clamp(3rem,9vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">{profile.name}</h1>
            <p className="mt-4 text-[clamp(1.3rem,2.6vw,1.6rem)] font-medium leading-snug">{d.hero.title}</p>
            <p className="mt-5 max-w-[34rem] text-lg text-muted">{d.hero.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={profile.cv} download className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-page transition-opacity hover:opacity-90">
                <Download aria-hidden className="size-4" />
                {d.hero.cta}
              </a>
              <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/25 px-6 font-semibold transition-colors hover:border-ink">
                {d.hero.explore}
              </a>
              <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full text-muted transition-colors hover:bg-ink/8 hover:text-ink">
                <LinkedInIcon className="size-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={`mailto:${profile.email}`} className="grid size-12 place-items-center rounded-full text-muted transition-colors hover:bg-ink/8 hover:text-ink">
                <Mail aria-hidden className="size-5" />
                <span className="sr-only">{d.contact.labels.email}</span>
              </a>
            </div>

            <dl className="mt-12 grid gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
              {d.hero.facts.map((f) => (
                <div key={f.k}>
                  <dt className="font-bold">{f.k}</dt>
                  <dd className="mt-0.5 text-[0.9375rem] leading-snug text-muted">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5 md:pt-2">
            <p className="mb-4 text-[0.9375rem] font-medium text-muted">{d.ui.pipelineLabel}</p>
            <Pipeline label={d.ui.pipelineLabel} hint={d.ui.pipelineHint} stages={d.stages.map((s) => ({ title: s.title, verb: s.verb, tools: <Chips items={s.tools} /> }))} />
          </div>
        </section>

        {/* About */}
        <Section id="about" title={d.about.title}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xl leading-relaxed sm:text-[1.4rem]">{d.about.lead}</p>
              <p className="max-w-[38rem] text-lg text-muted">{d.about.story}</p>
              <p className="max-w-[38rem] border-l-2 border-signal pl-4 text-lg">{d.about.goal}</p>
            </div>
            <div className="lg:col-span-5">
              <h3 className="sr-only">{d.about.strengthsTitle}</h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {d.about.strengths.map((s) => (
                  <li key={s.title} className="rounded-[14px] border border-line bg-surface p-5">
                    <p className="font-bold">{s.title}</p>
                    <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted">{s.text}</p>
                  </li>
                ))}
                <li className="rounded-[14px] bg-ink p-5 text-page sm:col-span-2">
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-medium">
                    {d.about.soft.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title={d.experience.title} intro={d.experience.intro}>
          <ol className="relative">
            {d.experience.jobs.map((j, i) => (
              <li key={j.company + j.start} className="relative grid gap-2 pb-10 pl-8 md:grid-cols-[10rem_1fr] md:gap-10 md:pl-0">
                <span aria-hidden className="absolute top-2 bottom-0 left-[5px] w-px bg-line md:left-[calc(10rem+1.25rem)]" />
                <span aria-hidden className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 md:left-[calc(10rem+1.25rem-5px)] ${i === 0 ? "border-signal bg-signal" : "border-glass bg-page"}`} />
                <p className="text-[0.9375rem] font-medium tabular-nums text-muted md:pt-0.5 md:text-right">
                  {j.start} – {j.end}
                </p>
                <div className="md:pl-10">
                  <Disclosure
                    defaultOpen={i === 0}
                    openLabel={d.ui.showDetails}
                    closeLabel={d.ui.hideDetails}
                    summary={
                      <>
                        <h3 className="text-xl font-bold leading-snug">
                          {j.role}
                          <span className="font-medium text-muted"> · {j.company}{j.place ? `, ${j.place}` : ""}</span>
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                          <BriefcaseBusiness aria-hidden className="size-3.5" />
                          {j.kind}
                        </p>
                        <div className="mt-3">
                          <Chips items={j.stack} />
                        </div>
                      </>
                    }
                    buttonClassName="mt-2"
                  >
                    <ul className="max-w-[44rem] space-y-1.5 pt-1 pb-2">
                      {j.points.map((p) => (
                        <li key={p} className="relative pl-5 text-[1.0125rem] before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-glass">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </Disclosure>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-[14px] border border-line p-6 md:ml-[calc(10rem+2.5rem)]">
            <h3 className="font-bold">{d.experience.earlierTitle}</h3>
            <ul className="mt-3 divide-y divide-line">
              {d.experience.earlier.map((e) => (
                <li key={e.company} className="flex flex-col justify-between gap-0.5 py-2.5 sm:flex-row sm:gap-6">
                  <span>
                    <span className="font-medium">{e.role}</span>
                    <span className="text-muted"> · {e.company}</span>
                  </span>
                  <span className="shrink-0 text-[0.9375rem] tabular-nums text-muted">{e.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title={d.projects.title} intro={d.projects.intro}>
          <div className="space-y-6">
            {featured.map((p) => (
              <article key={p.slug} aria-labelledby={`${p.slug}-t`} className="grid gap-8 rounded-[18px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
                <div>
                  <p className="text-[0.9375rem] text-muted">
                    {p.org}, {p.period}
                  </p>
                  <h3 id={`${p.slug}-t`} className="mt-1.5 text-2xl font-extrabold leading-tight tracking-[-0.015em] sm:text-[1.75rem]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-lg text-muted">{p.summary}</p>
                  <div className="mt-5">
                    <Chips items={p.stack} />
                  </div>
                  <Disclosure openLabel={d.ui.openCase} closeLabel={d.ui.closeCase} buttonClassName="mt-4">
                    <div className="space-y-5 pt-2">
                      <div>
                        <h4 className="font-bold">{d.ui.context}</h4>
                        <p className="mt-1 text-muted">{p.context}</p>
                      </div>
                      <div>
                        <h4 className="font-bold">{d.ui.approach}</h4>
                        <ul className="mt-1.5 space-y-1">
                          {p.approach?.map((a) => (
                            <li key={a} className="relative pl-5 text-muted before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-glass">
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold">{d.ui.role}</h4>
                        <ul className="mt-1.5 space-y-1">
                          {p.role?.map((a) => (
                            <li key={a} className="relative pl-5 text-muted before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-signal">
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Disclosure>
                </div>
                <div className="self-start rounded-[12px] border border-line bg-page p-3 sm:p-4">
                  {p.diagram === "hybrid" ? <HybridDiagram lang={lang} /> : <MicroservicesDiagram lang={lang} />}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {more.map((p) => (
              <article key={p.slug} className="flex flex-col rounded-[14px] border border-line p-6">
                <p className="text-sm text-muted">
                  {p.org}, {p.period}
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] text-muted">{p.summary}</p>
                <div className="mt-5">
                  <Chips items={p.stack} />
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title={d.skills.title} intro={d.skills.intro}>
          <ul className="grid gap-3 md:grid-cols-6">
            {d.skills.groups.map((g, i) => (
              <li key={g.title} className={`rounded-[14px] border border-line bg-surface p-6 ${["md:col-span-3", "md:col-span-3", "md:col-span-3", "md:col-span-3", "md:col-span-4", "md:col-span-2"][i]}`}>
                <h3 className="mb-4 font-bold">{g.title}</h3>
                <Chips items={g.items} />
              </li>
            ))}
          </ul>
        </Section>

        {/* Education */}
        <Section id="education" title={d.education.title}>
          <div className="grid gap-10 md:grid-cols-12">
            <ol className="space-y-8 md:col-span-8">
              {d.education.items.map((e) => (
                <li key={e.school} className="flex gap-4">
                  <GraduationCap aria-hidden className="mt-1 size-5 shrink-0 text-glass" />
                  <div>
                    <h3 className="text-lg font-bold leading-snug">{e.degree}</h3>
                    <p className="mt-0.5">
                      {e.school}, {e.place}
                    </p>
                    <p className="mt-0.5 text-[0.9375rem] text-muted">
                      {e.period}
                      {e.note ? ` — ${e.note}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="self-start rounded-[14px] border border-line bg-surface p-6 md:col-span-4">
              <h3 className="flex items-center gap-2 font-bold">
                <Languages aria-hidden className="size-5 text-glass" />
                {d.education.languagesTitle}
              </h3>
              <ul className="mt-3 divide-y divide-line">
                {d.education.languages.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4 py-2.5">
                    <span className="font-medium">{l.name}</span>
                    {l.level && <span className="text-muted">{l.level}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title={d.contact.title} intro={d.contact.intro}>
          <div className="grid gap-10 md:grid-cols-12">
            <ul className="space-y-1 md:col-span-5">
              {[
                { icon: <LinkedInIcon className="size-5" />, label: d.contact.labels.linkedin, value: profile.linkedinHandle, href: profile.linkedin, external: true },
                { icon: <MapPin aria-hidden className="size-5" />, label: d.contact.labels.location, value: d.contact.location },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-glass">{c.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted">{c.label}</span>
                      <span className="block truncate font-medium">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-[12px] p-2 -mx-2 transition-colors hover:bg-ink/5">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-2 -mx-2">{inner}</div>
                    )}
                  </li>
                );
              })}
              <li className="pt-5">
                <a href={profile.cv} download className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal underline-offset-4 hover:underline">
                  <Download aria-hidden className="size-4" />
                  {d.hero.cta}
                </a>
              </li>
            </ul>
            <div className="rounded-[18px] border border-line bg-surface p-6 sm:p-8 md:col-span-7">
              <ul className="grid gap-4">
                {[
                  { icon: <Mail aria-hidden className="size-6" />, label: d.contact.labels.email, value: profile.email, href: `mailto:${profile.email}` },
                  { icon: <Phone aria-hidden className="size-6" />, label: d.contact.labels.phone, value: profile.phone, href: profile.phoneHref },
                ].map((c) => (
                  <li key={c.label}>
                    <a href={c.href} className="flex items-center gap-4 rounded-[14px] border border-line bg-page p-4 transition-colors hover:border-ink/40 sm:p-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-glass">{c.icon}</span>
                      <span className="min-w-0">
                        <span className="block text-sm text-muted">{c.label}</span>
                        <span className="block break-words text-base font-semibold sm:text-lg">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-10">
        <div className={`${wrap} flex flex-col items-start justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center`}>
          <p>
            {profile.name} — {d.footer}
          </p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-ink">
            <ArrowUp aria-hidden className="size-4" />
            {lang === "fr" ? "Haut de page" : "Back to top"}
          </a>
        </div>
      </footer>
    </MotionProvider>
  );
}
