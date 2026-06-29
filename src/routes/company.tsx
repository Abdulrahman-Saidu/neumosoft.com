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
      { name: "description", content: "Neumosoft is an engineering studio. Our philosophy: vertical technical depth, measured decisions, long-term ownership." },
      { property: "og:title", content: "Company — Neumosoft" },
      { property: "og:description", content: "Vertical technical depth. Long-term ownership." },
    ],
  }),
  component: CompanyPage,
});

const TIMELINE = [
  { year: "2021", title: "Founded", body: "Started as a two-engineer studio focused on ledger systems for European fintechs." },
  { year: "2022", title: "Platform practice", body: "Codified our SaaS core: tenancy, RBAC, audit, billing. Reused across every new engagement." },
  { year: "2023", title: "Automation practice", body: "Introduced durable workflows as a default execution model for any cross-system process." },
  { year: "2024", title: "Design systems", body: "Front-end runtime and design tokens published as internal libraries shared across clients." },
  { year: "2025", title: "Enterprise tier", body: "SOC 2-aligned operating model. Multi-region deployments. Dedicated reliability engineering." },
];

const TEAM = [
  { name: "Engineering", role: "Backend · Infra · Data", body: "Distributed systems, Postgres internals, event-driven architecture, observability." },
  { name: "Interface", role: "Front-end · Design", body: "Design systems, motion design, accessibility, performance budgets." },
  { name: "Product", role: "Discovery · Delivery", body: "Scoping, roadmap shaping, stakeholder interviews, measured rollout." },
  { name: "Reliability", role: "SRE · Security", body: "Incident response, on-call rotations, threat modeling, audit readiness." },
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
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Company</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tight text-display sm:text-6xl md:text-7xl">
              An engineering studio,<br />not an agency.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              We pick a small number of engagements, staff them with senior people, and stay long enough to see decisions play out in production.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Trajectory</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-display sm:text-5xl">Vertical growth, one discipline at a time.</h2>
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
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{e.title}</h3>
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
          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-display sm:text-5xl">Four practices. One delivery model.</h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <motion.div whileHover={{ y: -4 }} className="card-surface group relative h-full overflow-hidden p-6">
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(60% 60% at 50% 0%, oklch(0.45 0.22 250 / 0.25), transparent 70%)" }} />
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{t.role}</div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{t.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio image band */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border hairline">
              <img
                src={companyTeam}
                alt="Neumosoft team reviewing wireframes on a lightboard"
                loading="lazy"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 50%, oklch(0 0 0 / 0.65))" }}
              />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <p className="max-w-xl text-lg font-medium text-white md:text-2xl">
                  "We measure success by what the system does the morning after launch, not the night of it."
                </p>
                <p className="mt-3 text-xs font-mono uppercase tracking-[0.2em] text-white/60">
                  Internal handbook · v3
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <div className="card-surface p-10 md:p-16">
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

const PRINCIPLES = [
  { h: "Decisions are measured.", b: "We profile, benchmark, and instrument before we argue. Numbers settle disagreements faster than opinions." },
  { h: "Boring tech, sharp edges.", b: "We choose the dullest dependable tool for the core, and concentrate novelty where it produces leverage." },
  { h: "Own the long tail.", b: "Engagements include the migration, the incident, and the deprecation — not just the green-field build." },
  { h: "Senior by default.", b: "Every project is staffed with engineers who have shipped systems at the scale we're targeting, not above it." },
];
