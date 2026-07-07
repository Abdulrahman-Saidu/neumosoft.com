import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import companyHero from "@/assets/company-hero.jpg";
import companyTeam from "@/assets/company-team.jpg";

export const Route = createFileRoute("/company")({
  head: () => ({
    meta: [
      { title: "Company — Neumosoft" },
      { name: "description", content: "Neumosoft is a software company based in Nigeria. We build real products for real teams." },
      { property: "og:title", content: "Company — Neumosoft" },
      { property: "og:description", content: "A software company that solves the problem." },
    ],
  }),
  component: CompanyPage,
});

const TIMELINE = [
  { year: "Jul 2025", title: "Founded", body: "Started with one mission: build software that actually works. Two engineers, one standard." },
  { year: "Sep 2025", title: "First clients", body: "Onboarded our first external clients and began shipping production software under the Neumosoft name." },
  { year: "Nov 2025", title: "Platform foundation", body: "Established our core engineering patterns — auth, multi-tenancy, billing, and deployment — reused across every engagement." },
  { year: "Feb 2026", title: "Interface practice", body: "Formalized our front-end and design capability. Design systems, component libraries, and motion built in-house." },
  { year: "May 2026", title: "Venture build", body: "Launched our first internal SaaS product. Engineering and product ownership under one roof." },
];

const TEAM = [
  { name: "Viability", role: "Strategy · Discovery · Scoping", body: "We validate before we build. Market fit, technical feasibility, and product scoping — so every engagement starts with clarity, not assumptions." },
  { name: "Engineering", role: "Backend · Infra · Data", body: "Production systems, API design, database architecture, and infrastructure that ships and holds up under real load." },
  { name: "Interface", role: "Front-end · Design", body: "Clean interfaces, design systems, and user experiences built to last beyond the first release." },
  { name: "Scalability", role: "Performance · Growth · Infrastructure", body: "We build for what comes after launch. Architecture decisions, performance budgets, and infrastructure that grows without breaking." },
];

const PRINCIPLES = [
  { h: "We solve the problem.", b: "Not the symptom. Not the workaround. We stay in it until the root cause is gone and the system is clean." },
  { h: "Ship, then improve.", b: "Perfect software that never launches helps nobody. We bias toward working code in production over endless iteration in staging." },
  { h: "Small team, full ownership.", b: "We don't staff projects with juniors and bill for seniors. The people you meet are the people who build." },
  { h: "Honest over comfortable.", b: "If the architecture is wrong, we say so. If the timeline is unrealistic, we say so. Our clients deserve the truth." },
];

function CompanyPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img
            src={companyHero}
            alt=""
            width={1920}
            height={1280}
            className="h-full w-full object-cover opacity-[0.45]"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, var(--background) 0%, transparent 30%, transparent 55%, var(--background) 100%)" }}
          />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-16 sm:px-8 sm:pt-32">
          <Reveal>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
              A software company<br />that solve the problem.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Based in Nigeria. Building production software for founders, product teams, and businesses that need it done right.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Trajectory</p>
          <h2 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-display sm:text-4xl">
            Less than a year. A lot done.
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div aria-hidden className="absolute left-[7px] top-0 bottom-0 w-px md:left-1/2"
            style={{ background: "linear-gradient(180deg, transparent, var(--hairline) 10%, var(--hairline) 90%, transparent)" }} />
          <ul className="space-y-12">
            {TIMELINE.map((e, i) => (
              <Reveal key={e.year} delay={i * 0.05}>
                <li className={`relative grid gap-4 md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`md:text-${i % 2 ? "left" : "right"}`}>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{e.year}</span>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{e.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{e.body}</p>
                  </div>
                  <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full md:left-1/2 md:-translate-x-1/2"
                    style={{ background: "var(--background)", boxShadow: "0 0 0 1px var(--hairline), 0 0 18px oklch(0.68 0.20 245 / 0.45)" }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--gradient-brand)" }} />
                  </span>
                  <div className="hidden md:block" />
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team grid */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Disciplines</p>
          <h2 className="mt-4 max-w-3xl text-2xl font-bold tracking-tight text-display sm:text45xl">
            Four practices. One standard.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {TEAM.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <motion.div whileHover={{ y: -4 }} className="card-surface group relative h-full overflow-hidden p-6">
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(60% 60% at 50% 0%, oklch(0.45 0.22 250 / 0.25), transparent 70%)" }} />
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{t.role}</div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{t.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Image band */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border hairline">
              <img
                src={companyTeam}
                alt="Neumosoft team at work"
                loading="lazy"
                width={1600}
                height={1200}
                className="h-full w-full object-cover opacity-[0.45]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, var(--background) 0%, transparent 30%, transparent 55%, var(--background) 100%)" }}
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 50%, oklch(0 0 0 / 0.65))" }}
              />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <p className="max-w-xl text-lg font-medium text-white md:text-2xl">
                  "The best software is the kind nobody notices — it just works, every time, without drama."
                </p>
                <p className="mt-3 text-xs font-mono uppercase tracking-[0.2em] text-white/60">
                  Neumosoft · Internal principles
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <div className="card-surface p-8 md:p-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Operating principles</p>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.h}>
                  <h4 className="text-xl font-semibold tracking-tight">{p.h}</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.b}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}