import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Twitter, Check } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team & Careers — Neumosoft" },
      { name: "description", content: "Meet the engineers, designers, and operators behind Neumosoft — and the roles we're hiring for." },
      { property: "og:title", content: "Team & Careers — Neumosoft" },
      { property: "og:description", content: "The people, hiring, and what we look for." },
    ],
  }),
  component: TeamPage,
});

type Person = {
  name: string;
  title: string;
  bio: string;
  initials: string;
  gradient: string;
  socials: { kind: "linkedin" | "twitter" | "github"; href: string }[];
};

const TEAM: Person[] = [
  { name: "Adaeze Okonkwo", title: "Founder · CEO", bio: "Ledger systems, fintech infra. Previously eng-lead at two scale-ups.",
    initials: "AO", gradient: "linear-gradient(135deg, oklch(0.55 0.18 250), oklch(0.30 0.10 260))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "twitter", href: "#" }] },
  { name: "Tunde Bakare", title: "CTO", bio: "Distributed systems, Postgres internals. Open-source committer.",
    initials: "TB", gradient: "linear-gradient(135deg, oklch(0.62 0.14 220), oklch(0.32 0.08 250))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "github", href: "#" }] },
  { name: "Amara Diop", title: "Head of Design", bio: "Design systems, motion craft, accessibility-first interfaces.",
    initials: "AD", gradient: "linear-gradient(135deg, oklch(0.65 0.10 320), oklch(0.30 0.08 290))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "twitter", href: "#" }] },
  { name: "Ifeanyi Mensah", title: "Principal Engineer", bio: "Durable workflows, event-driven architecture, performance.",
    initials: "IM", gradient: "linear-gradient(135deg, oklch(0.60 0.12 200), oklch(0.30 0.08 230))",
    socials: [{ kind: "github", href: "#" }, { kind: "linkedin", href: "#" }] },
  { name: "Zainab Yusuf", title: "Head of Product", bio: "Discovery, delivery cadence, stakeholder alignment.",
    initials: "ZY", gradient: "linear-gradient(135deg, oklch(0.62 0.16 30), oklch(0.32 0.10 350))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "twitter", href: "#" }] },
  { name: "Kojo Asante", title: "SRE Lead", bio: "Incident response, on-call rotations, observability tooling.",
    initials: "KA", gradient: "linear-gradient(135deg, oklch(0.62 0.14 160), oklch(0.30 0.08 200))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "github", href: "#" }] },
  { name: "Funke Adebayo", title: "Staff Designer", bio: "Brand systems, editorial layout, identity work.",
    initials: "FA", gradient: "linear-gradient(135deg, oklch(0.68 0.12 60), oklch(0.32 0.10 30))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "twitter", href: "#" }] },
  { name: "Oluwaseun Bello", title: "Security Engineer", bio: "Threat modeling, SOC 2, secure-by-default platforms.",
    initials: "OB", gradient: "linear-gradient(135deg, oklch(0.55 0.10 280), oklch(0.28 0.08 250))",
    socials: [{ kind: "linkedin", href: "#" }, { kind: "github", href: "#" }] },
];

const ROLES = [
  { title: "Senior Platform Engineer", type: "Full-time · Remote (GMT±3)", tags: ["Go / TypeScript", "Postgres", "Kubernetes"] },
  { title: "Product Designer", type: "Full-time · Lagos or Remote", tags: ["Design systems", "Motion", "Figma"] },
  { title: "Site Reliability Engineer", type: "Full-time · Remote", tags: ["Observability", "Incident response", "Terraform"] },
  { title: "Founding Engineer (Ventures)", type: "Full-time · Lagos", tags: ["Full-stack", "0→1", "Product mind"] },
];

const REQUIREMENTS = [
  "5+ years shipping production systems, or equivalent depth from open source.",
  "Comfort with ambiguity — you scope before you ship.",
  "Strong written communication; we async by default.",
  "Bias toward boring tech for the core, novelty where it produces leverage.",
  "Care for the operator experience: dashboards, alerts, runbooks.",
];

function TeamPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{
            background: "radial-gradient(60% 50% at 30% 0%, oklch(0.30 0.10 250 / 0.55), transparent 65%), radial-gradient(40% 40% at 90% 20%, oklch(0.40 0.12 220 / 0.35), transparent 70%)",
          }} />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-16 sm:px-8 sm:pt-32">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Team & Careers</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              The people doing the work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Small, senior, and deliberately cross-disciplinary. Every person here ships — not just supervises.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team grid */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <motion.article
                whileHover={{ y: -4 }}
                className="card-surface group relative overflow-hidden p-5"
              >
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-xl"
                  style={{ background: p.gradient }}
                >
                  <div aria-hidden className="absolute inset-0 grid-noise opacity-[0.12]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="text-6xl font-semibold tracking-tight text-white/95 sm:text-7xl">
                      {p.initials}
                    </span>
                  </div>
                  <div aria-hidden className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 55%, oklch(0 0 0 / 0.55))" }} />
                </div>
                <div className="mt-5">
                  <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
                  <div className="mt-4 flex items-center gap-2">
                    {p.socials.map((s) => (
                      <a
                        key={s.kind}
                        href={s.href}
                        aria-label={`${p.name} on ${s.kind}`}
                        className="grid h-8 w-8 place-items-center rounded-full border hairline text-foreground/70 transition-colors hover:text-foreground"
                      >
                        {s.kind === "linkedin" && <Linkedin className="h-3.5 w-3.5" />}
                        {s.kind === "twitter" && <Twitter className="h-3.5 w-3.5" />}
                        {s.kind === "github" && <Github className="h-3.5 w-3.5" />}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hiring */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">We're hiring</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-display sm:text-5xl md:text-6xl">
                Build the systems<br />you'd want to inherit.
              </h2>
              <p className="mt-6 max-w-lg text-muted-foreground">
                We hire seniors who teach, juniors who ship, and operators who care
                about the morning after launch. If the bar excites you, write us a note.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Apply to a role <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-surface p-6 md:p-8">
                <h3 className="text-lg font-semibold">What we're looking for</h3>
                <ul className="mt-5 space-y-3">
                  {REQUIREMENTS.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-foreground/85">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full"
                        style={{ background: "var(--gradient-brand)" }}>
                        <Check className="h-2.5 w-2.5 text-primary-foreground" />
                      </span>
                      <span className="leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {ROLES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.05}>
                <Link
                  to="/contact"
                  className="group flex items-center justify-between gap-6 rounded-2xl border hairline p-6 transition-all hover:-translate-y-0.5"
                >
                  <div className="min-w-0">
                    <h4 className="text-lg font-semibold tracking-tight">{r.title}</h4>
                    <p className="mt-1 text-xs text-muted-foreground">{r.type}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {r.tags.map((t) => (
                        <span key={t} className="rounded-full border hairline px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-foreground/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
